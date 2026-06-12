<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <p class="text-sm text-muted">Banking</p>
        <h1 class="text-2xl font-semibold text-ink">Transactions</h1>
        <p class="text-sm text-muted">Review inflows and outflows for connected accounts.</p>
      </div>
      <div class="flex items-center gap-3">
        <button class="btn btn-secondary" @click="resetFilters">Reset</button>
        <button class="btn btn-primary" @click="importCsv">Import CSV</button>
      </div>
    </div>

    <div class="card p-4 grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
      <Dropdown
        label="Type"
        :options="[
          { label: 'All', value: 'All' },
          { label: 'Inflow', value: 'Inflow' },
          { label: 'Outflow', value: 'Outflow' },
        ]"
        v-model="typeFilter"
      />
      <DatePicker label="Start date" v-model="startDate" />
      <DatePicker label="End date" v-model="endDate" />
      <button class="btn btn-secondary h-11 mt-1" @click="applyFilters">Apply</button>
    </div>

    <DataTable :columns="columns" :rows="rows" empty-message="No transactions found.">
      <template #cell-date="{ row }">
        <span class="text-muted">{{ formatDate(row.date) }}</span>
      </template>
      <template #cell-amount="{ row }">
        <span :class="row.amount >= 0 ? 'text-success font-semibold' : 'text-danger font-semibold'">
          {{ formatCurrency(row.amount) }}
        </span>
      </template>
      <template #cell-type="{ row }">
        <span
          :class="[
            'px-2 py-1 rounded-full text-xs font-semibold',
            row.type === 'Inflow' ? 'bg-green-50 text-success' : 'bg-red-50 text-danger',
          ]"
        >
          {{ row.type }}
        </span>
      </template>
      <template #cell-actions="{ row }">
        <div class="flex items-center justify-end gap-2">
          <button class="btn btn-ghost text-xs" @click="matchTxn(row.id)">Match</button>
          <button class="btn btn-secondary text-xs" @click="viewDetails(row.id)">Details</button>
        </div>
      </template>
    </DataTable>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import DataTable from '../components/common/DataTable.vue'
import DatePicker from '../components/common/DatePicker.vue'
import Dropdown from '../components/common/Dropdown.vue'
import { useAccountsStore } from '../stores/accounts'
import { useNotificationsStore } from '../stores/notifications'
import { formatCurrency, formatDate } from '../utils/format'

const accountStore = useAccountsStore()
const notifications = useNotificationsStore()
const typeFilter = ref<'All' | 'Inflow' | 'Outflow'>('All')
const startDate = ref('')
const endDate = ref('')
const rows = ref(accountStore.transactions)

const columns = [
  { key: 'date', label: 'Date' },
  { key: 'entity', label: 'Entity' },
  { key: 'account', label: 'Account' },
  { key: 'memo', label: 'Memo' },
  { key: 'amount', label: 'Amount', align: 'right' as const },
  { key: 'type', label: 'Type', align: 'center' as const },
  { key: 'actions', label: 'Actions', align: 'right' as const },
]

const applyFilters = () => {
  rows.value = accountStore.filterTransactions({
    type: typeFilter.value,
    start: startDate.value,
    end: endDate.value,
  })
}

const resetFilters = () => {
  typeFilter.value = 'All'
  startDate.value = ''
  endDate.value = ''
  rows.value = accountStore.transactions
}

const importCsv = () => {
  notifications.notify('CSV import queued', 'success')
}

const matchTxn = (id: string) => {
  notifications.notify(`Transaction ${id} matched`, 'success')
}

const viewDetails = (id: string) => {
  notifications.notify(`Opening details for ${id}`)
}
</script>
