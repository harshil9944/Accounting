<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <p class="text-sm text-muted">Purchases</p>
        <h1 class="text-2xl font-semibold text-ink">Bills</h1>
        <p class="text-sm text-muted">Track vendor bills, due dates, and payment status.</p>
      </div>
      <div class="flex items-center gap-3">
        <button class="btn btn-secondary" @click="statusFilter = 'all'">Reset</button>
        <button class="btn btn-primary" @click="openModal">Create Bill</button>
      </div>
    </div>

    <div class="card p-4 flex flex-wrap items-center gap-3">
      <label class="text-sm text-muted">Status</label>
      <div class="flex gap-2">
        <button
          v-for="option in statusOptions"
          :key="option"
          class="btn btn-secondary text-xs"
          :class="statusFilter === option ? 'ring-2 ring-primary/20 border-primary' : ''"
          @click="statusFilter = option"
        >
          {{ option }}
        </button>
      </div>
      <div class="ml-auto text-sm text-muted">
        Total outstanding: <span class="font-semibold text-ink">{{ formatCurrency(outstandingTotal) }}</span>
      </div>
    </div>

    <DataTable :columns="columns" :rows="filteredBills" empty-message="No bills found.">
      <template #cell-id="{ row }">
        <div class="flex flex-col">
          <span class="font-semibold text-ink">{{ row.id }}</span>
          <span class="text-xs text-muted">{{ row.vendor }}</span>
        </div>
      </template>
      <template #cell-dates="{ row }">
        <div class="flex flex-col text-sm">
          <span class="text-ink">Issued {{ formatDate(row.date) }}</span>
          <span :class="['text-xs', isOverdue(row) ? 'text-danger font-semibold' : 'text-muted']">
            Due {{ formatDate(row.dueDate) }}
          </span>
        </div>
      </template>
      <template #cell-amount="{ row }">
        <span class="font-semibold text-ink">{{ formatCurrency(row.amount) }}</span>
      </template>
      <template #cell-status="{ row }">
        <StatusBadge :status="row.statusLabel" />
      </template>
      <template #cell-actions="{ row }">
        <div class="flex items-center gap-2 justify-end">
          <button class="btn btn-ghost text-xs" @click="notifications.notify(`Viewing ${row.id}`)">View</button>
          <button class="btn btn-secondary text-xs" @click="notifications.notify('Payment scheduled', 'success')">
            Schedule
          </button>
        </div>
      </template>
    </DataTable>

    <Modal :open="modalOpen" title="Create Bill" @close="modalOpen = false">
      <div class="space-y-3">
        <Dropdown
          label="Vendor"
          :options="vendorsStore.vendors.map((v) => ({ label: v.name, value: v.name }))"
          v-model="form.vendor"
          placeholder="Select vendor"
        />
        <div class="grid grid-cols-2 gap-3">
          <FormInput label="Bill Date" type="date" v-model="form.date" />
          <FormInput label="Due Date" type="date" v-model="form.dueDate" />
        </div>
        <FormInput label="Amount" type="number" v-model="form.amount" />
        <Dropdown
          label="Status"
          v-model="form.status"
          :options="['Draft', 'Open', 'Paid', 'Overdue'].map((s) => ({ label: s, value: s }))"
        />
      </div>
      <template #footer>
        <button class="btn btn-secondary" @click="modalOpen = false">Cancel</button>
        <button class="btn btn-primary" @click="saveBill">Save</button>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import DataTable from '../components/common/DataTable.vue'
import Modal from '../components/common/Modal.vue'
import Dropdown from '../components/common/Dropdown.vue'
import FormInput from '../components/common/FormInput.vue'
import StatusBadge from '../components/common/StatusBadge.vue'
import { useNotificationsStore } from '../stores/notifications'
import { useBillsStore } from '../stores/bills'
import { useVendorsStore } from '../stores/vendors'
import { formatCurrency, formatDate } from '../utils/format'

const billsStore = useBillsStore()
const vendorsStore = useVendorsStore()
const notifications = useNotificationsStore()

const statusOptions = ['all', 'Draft', 'Open', 'Paid', 'Overdue'] as const
const statusFilter = ref<(typeof statusOptions)[number]>('all')
const modalOpen = ref(false)
const form = reactive({
  vendor: '',
  date: new Date().toISOString().slice(0, 10),
  dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString().slice(0, 10),
  amount: 0,
  status: 'Open' as 'Draft' | 'Open' | 'Paid' | 'Overdue',
})

const filteredBills = computed(() =>
  billsStore.bills.map((bill) => ({ ...bill, statusLabel: statusLabel(bill.status) })).filter((bill) => {
    if (statusFilter.value === 'all') return true
    return bill.status === statusFilter.value
  }),
)

const outstandingTotal = computed(() =>
  billsStore.bills
    .filter((bill) => bill.status === 'Open' || bill.status === 'Overdue')
    .reduce((sum, bill) => sum + bill.amount, 0),
)

const statusLabel = (status: string) => {
  if (status === 'Open') return 'Sent'
  return status
}

const columns = [
  { key: 'id', label: 'Bill #' },
  { key: 'dates', label: 'Dates' },
  { key: 'amount', label: 'Amount', align: 'right' as const },
  { key: 'status', label: 'Status', align: 'center' as const },
  { key: 'actions', label: 'Actions', align: 'right' as const },
]

const isOverdue = (bill: { dueDate: string; status: string }) =>
  bill.status === 'Overdue' || new Date(bill.dueDate) < new Date()

const openModal = () => {
  modalOpen.value = true
  Object.assign(form, {
    vendor: vendorsStore.vendors[0]?.name ?? '',
    date: new Date().toISOString().slice(0, 10),
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString().slice(0, 10),
    amount: 0,
    status: 'Open',
  })
}

const saveBill = () => {
  if (!form.vendor) {
    notifications.notify('Select a vendor', 'warning')
    return
  }
  billsStore.addBill({
    id: `BILL-${Math.floor(Math.random() * 9000 + 1000)}`,
    vendor: form.vendor,
    date: form.date,
    dueDate: form.dueDate,
    amount: Number(form.amount) || 0,
    status: form.status,
  })
  notifications.notify('Bill created', 'success')
  modalOpen.value = false
}
</script>
