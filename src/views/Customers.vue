<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <p class="text-sm text-muted">Sales</p>
        <h1 class="text-2xl font-semibold text-ink">Customers</h1>
        <p class="text-sm text-muted">Manage customer balances, contact info, and statements.</p>
      </div>
      <div class="flex items-center gap-3">
        <button class="btn btn-secondary" @click="statusFilter = 'all'">Reset</button>
        <button class="btn btn-primary" @click="openModal">New Customer</button>
      </div>
    </div>

    <div class="card p-4">
      <div class="flex flex-wrap gap-3 items-center">
        <label class="text-sm text-muted">Status</label>
        <div class="flex gap-2">
          <button
            v-for="option in ['all', 'active', 'inactive']"
            :key="option"
            class="btn btn-secondary text-xs"
            :class="statusFilter === option ? 'ring-2 ring-primary/20 border-primary' : ''"
            @click="statusFilter = option as any"
          >
            {{ option.charAt(0).toUpperCase() + option.slice(1) }}
          </button>
        </div>
        <div class="ml-auto text-sm text-muted">
          Total receivables: <span class="text-ink font-semibold">{{ formatCurrency(ops.totalReceivables) }}</span>
        </div>
      </div>
    </div>

    <DataTable
      :columns="columns"
      :rows="filteredCustomers"
      empty-message="No customers found."
    >
      <template #cell-name="{ row }">
        <div class="flex flex-col">
          <span class="font-semibold text-ink">{{ row.name }}</span>
          <span class="text-xs text-muted">{{ row.id }}</span>
        </div>
      </template>
      <template #cell-contact="{ row }">
        <div class="flex flex-col">
          <span class="text-sm text-ink">{{ row.email }}</span>
          <span class="text-xs text-muted">{{ row.phone }}</span>
        </div>
      </template>
      <template #cell-balance="{ row }">
        <span class="font-semibold text-ink">{{ formatCurrency(row.balance) }}</span>
      </template>
      <template #cell-status="{ row }">
        <span
          :class="[
            'px-2 py-1 rounded-full text-xs font-semibold',
            row.status === 'active' ? 'bg-green-50 text-success' : 'bg-slate-100 text-muted',
          ]"
        >
          {{ row.status }}
        </span>
      </template>
      <template #cell-actions="{ row }">
        <div class="flex items-center gap-2 justify-end">
          <button class="btn btn-ghost text-xs" @click="notifications.notify(`Viewing ${row.name}`)">View</button>
          <button class="btn btn-secondary text-xs" @click="notifications.notify('Statement sent', 'success')">
            Send Statement
          </button>
        </div>
      </template>
    </DataTable>

    <Modal :open="modalOpen" title="New Customer" @close="modalOpen = false">
      <div class="space-y-3">
        <FormInput label="Name" v-model="form.name" required />
        <FormInput label="Email" v-model="form.email" />
        <FormInput label="Phone" v-model="form.phone" />
        <FormInput label="Opening Balance" type="number" v-model="form.balance" />
      </div>
      <template #footer>
        <button class="btn btn-secondary" @click="modalOpen = false">Cancel</button>
        <button class="btn btn-primary" @click="saveCustomer">Save</button>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import DataTable from '../components/common/DataTable.vue'
import FormInput from '../components/common/FormInput.vue'
import Modal from '../components/common/Modal.vue'
import { useOperationsStore } from '../stores/operations'
import { useNotificationsStore } from '../stores/notifications'
import { formatCurrency } from '../utils/format'

const ops = useOperationsStore()
const notifications = useNotificationsStore()
const statusFilter = ref<'all' | 'active' | 'inactive'>('all')
const modalOpen = ref(false)
const form = reactive({
  name: '',
  email: '',
  phone: '',
  balance: 0,
  status: 'active' as 'active' | 'inactive',
})

const filteredCustomers = computed(() =>
  ops.customers.filter((customer) => statusFilter.value === 'all' || customer.status === statusFilter.value),
)

const columns = [
  { key: 'name', label: 'Customer' },
  { key: 'contact', label: 'Contact' },
  { key: 'balance', label: 'Balance', align: 'right' as const },
  { key: 'status', label: 'Status', align: 'center' as const },
  { key: 'actions', label: 'Actions', align: 'right' as const },
]

const openModal = () => {
  modalOpen.value = true
  Object.assign(form, { name: '', email: '', phone: '', balance: 0, status: 'active' })
}

const saveCustomer = () => {
  if (!form.name) {
    notifications.notify('Name is required', 'warning')
    return
  }
  ops.addCustomer({
    id: `CUST-${Math.floor(Math.random() * 900 + 100)}`,
    name: form.name,
    email: form.email,
    phone: form.phone,
    balance: Number(form.balance) || 0,
    status: form.status,
  })
  notifications.notify('Customer added', 'success')
  modalOpen.value = false
}
</script>
