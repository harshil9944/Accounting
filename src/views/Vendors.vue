<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <p class="text-sm text-muted">Purchases</p>
        <h1 class="text-2xl font-semibold text-ink">Vendors</h1>
        <p class="text-sm text-muted">Maintain vendor records and balances.</p>
      </div>
      <div class="flex items-center gap-3">
        <button class="btn btn-secondary" @click="statusFilter = 'all'">Reset</button>
        <button class="btn btn-primary" @click="openModal">Add Vendor</button>
      </div>
    </div>

    <DataTable :columns="columns" :rows="filteredVendors" empty-message="No vendors found.">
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
      <template #cell-outstanding="{ row }">
        <span class="font-semibold text-ink">{{ formatCurrency(row.outstanding) }}</span>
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
          <button class="btn btn-secondary text-xs" @click="notifications.notify('Bill sent', 'success')">Send Bill</button>
        </div>
      </template>
    </DataTable>

    <Modal :open="modalOpen" title="Add Vendor" @close="modalOpen = false">
      <div class="space-y-3">
        <FormInput label="Name" v-model="form.name" required />
        <FormInput label="Email" v-model="form.email" />
        <FormInput label="Phone" v-model="form.phone" />
        <FormInput label="Outstanding" type="number" v-model="form.outstanding" />
      </div>
      <template #footer>
        <button class="btn btn-secondary" @click="modalOpen = false">Cancel</button>
        <button class="btn btn-primary" @click="saveVendor">Save</button>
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
  outstanding: 0,
  status: 'active' as 'active' | 'inactive',
})

const filteredVendors = computed(() =>
  ops.vendors.filter((vendor) => statusFilter.value === 'all' || vendor.status === statusFilter.value),
)

const columns = [
  { key: 'name', label: 'Vendor' },
  { key: 'contact', label: 'Contact' },
  { key: 'outstanding', label: 'Outstanding', align: 'right' as const },
  { key: 'status', label: 'Status', align: 'center' as const },
  { key: 'actions', label: 'Actions', align: 'right' as const },
]

const openModal = () => {
  modalOpen.value = true
  Object.assign(form, { name: '', email: '', phone: '', outstanding: 0, status: 'active' })
}

const saveVendor = () => {
  if (!form.name) {
    notifications.notify('Name is required', 'warning')
    return
  }
  ops.addVendor({
    id: `VEND-${Math.floor(Math.random() * 900 + 100)}`,
    name: form.name,
    email: form.email,
    phone: form.phone,
    outstanding: Number(form.outstanding) || 0,
    status: form.status,
  })
  notifications.notify('Vendor added', 'success')
  modalOpen.value = false
}
</script>
