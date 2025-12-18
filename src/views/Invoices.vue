<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <p class="text-sm text-muted">Sales</p>
        <h1 class="text-2xl font-semibold text-ink">Invoices</h1>
      </div>
      <div class="flex items-center gap-3">
        <button class="btn btn-secondary" @click="invoiceStore.fetchInvoices()">Refresh</button>
        <button class="btn btn-primary" @click="router.push({ name: 'invoice-new' })">Create Invoice</button>
      </div>
    </div>

    <div class="card p-4">
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
          <Dropdown
            label="Status"
            :options="statusOptions"
            :model-value="invoiceStore.filters.status"
            @update:model-value="updateFilter('status', $event as string)"
          />
          <Dropdown
            label="Customer"
            :options="customerOptions"
            :model-value="invoiceStore.filters.customer"
            @update:model-value="updateFilter('customer', $event as string)"
          />
          <DatePicker
            label="Start date"
            :model-value="invoiceStore.filters.startDate"
            @update:model-value="updateFilter('startDate', $event)"
          />
          <DatePicker
            label="End date"
            :model-value="invoiceStore.filters.endDate"
            @update:model-value="updateFilter('endDate', $event)"
          />
        </div>
        <button class="btn btn-ghost" @click="invoiceStore.clearFilters">Clear filters</button>
      </div>
    </div>

    <DataTable
      :columns="columns"
      :rows="invoiceStore.filteredInvoices"
      :loading="invoiceStore.loading"
      empty-message="No invoices match your filters."
    >
      <template #cell-id="{ row }">
        <div>
          <p class="font-semibold text-ink">{{ row.id }}</p>
          <p class="text-xs text-muted">Due {{ formatDate(row.dueDate) }}</p>
        </div>
      </template>
      <template #cell-customer="{ row }">
        <div class="flex flex-col">
          <span class="font-semibold text-ink">{{ row.customer }}</span>
          <span class="text-xs text-muted">Issued {{ formatDate(row.date) }}</span>
        </div>
      </template>
      <template #cell-date="{ row }">
        <span class="text-sm text-muted">{{ formatDate(row.date) }}</span>
      </template>
      <template #cell-dueDate="{ row }">
        <span :class="['text-sm', isOverdue(row) ? 'text-danger font-semibold' : 'text-muted']">
          {{ formatDate(row.dueDate) }}
        </span>
      </template>
      <template #cell-amount="{ row }">
        <span class="font-semibold text-ink">{{ formatCurrency(row.amount) }}</span>
      </template>
      <template #cell-status="{ row }">
        <StatusBadge :status="row.status" />
      </template>
      <template #cell-actions="{ row }">
        <div class="flex items-center gap-2 justify-end">
          <button class="btn btn-ghost text-xs" @click="router.push({ name: 'invoice-edit', params: { id: row.id } })">
            Edit
          </button>
          <button class="btn btn-secondary text-xs" @click="download(row.id)">PDF</button>
        </div>
      </template>
      <template #footer>
        <div class="flex items-center justify-between">
          <div class="text-sm text-muted">Showing {{ invoiceStore.filteredInvoices.length }} of {{ invoiceStore.invoices.length }} invoices</div>
          <div class="flex items-center gap-2 text-sm">
            <span class="text-muted">Total selected</span>
            <span class="font-semibold text-ink">{{ formatCurrency(totalFilteredAmount) }}</span>
          </div>
        </div>
      </template>
    </DataTable>

    <div
      v-if="!invoiceStore.filteredInvoices.length && !invoiceStore.loading"
      class="card p-6 text-center text-muted"
    >
      <p class="text-lg font-semibold text-ink mb-2">No invoices yet</p>
      <p class="text-sm text-muted">Create your first invoice to get started.</p>
      <button class="btn btn-primary mt-4" @click="router.push({ name: 'invoice-new' })">Create Invoice</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import DataTable from '../components/common/DataTable.vue'
import DatePicker from '../components/common/DatePicker.vue'
import Dropdown from '../components/common/Dropdown.vue'
import StatusBadge from '../components/common/StatusBadge.vue'
import { useInvoiceStore } from '../stores/invoices'
import { useNotificationsStore } from '../stores/notifications'
import { downloadTextFile } from '../utils/export'
import { formatCurrency, formatDate } from '../utils/format'

const router = useRouter()
const invoiceStore = useInvoiceStore()
const notifications = useNotificationsStore()

onMounted(() => {
  if (!invoiceStore.invoices.length) {
    invoiceStore.fetchInvoices()
  }
})

const statusOptions = [
  { label: 'All', value: 'all' },
  { label: 'Draft', value: 'Draft' },
  { label: 'Sent', value: 'Sent' },
  { label: 'Paid', value: 'Paid' },
  { label: 'Overdue', value: 'Overdue' },
]

const customerOptions = computed(() => [
  { label: 'All Customers', value: 'all' },
  ...invoiceStore.customers.map((customer) => ({ label: customer, value: customer })),
])

const columns = [
  { key: 'id', label: 'Invoice #' },
  { key: 'customer', label: 'Customer' },
  { key: 'date', label: 'Date' },
  { key: 'dueDate', label: 'Due Date' },
  { key: 'amount', label: 'Amount', align: 'right' as const },
  { key: 'status', label: 'Status', align: 'center' as const },
  { key: 'actions', label: 'Actions', align: 'right' as const },
]

const updateFilter = (key: string, value: string) => {
  invoiceStore.setFilters({ [key]: value } as any)
}

const download = (id: string) => {
  const invoice = invoiceStore.getInvoice(id)
  if (!invoice) return
  const content = `Invoice ${invoice.id}\nCustomer: ${invoice.customer}\nAmount: ${formatCurrency(invoice.amount)}\nStatus: ${invoice.status}`
  downloadTextFile(`${invoice.id}.txt`, content)
  notifications.notify(`Invoice ${invoice.id} downloaded`, 'success')
}

const totalFilteredAmount = computed(() =>
  invoiceStore.filteredInvoices.reduce((sum, invoice) => sum + invoice.amount, 0),
)

const isOverdue = (invoice: { dueDate: string; status: string }) =>
  invoice.status === 'Overdue' || new Date(invoice.dueDate) < new Date()
</script>
