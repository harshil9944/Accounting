<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <p class="text-sm text-muted">Accounting</p>
        <h1 class="text-2xl font-semibold text-ink">General Ledger</h1>
        <p class="text-sm text-muted">Account-level postings with running balances.</p>
      </div>
      <div class="flex items-center gap-3">
        <Dropdown
          label="Account"
          :options="accountOptions"
          v-model="accountFilter"
          class="w-64"
        />
        <button class="btn btn-secondary" @click="accountFilter = 'all'">Clear</button>
      </div>
    </div>

    <DataTable :columns="columns" :rows="rows" empty-message="No ledger entries.">
      <template #cell-date="{ row }">
        <span class="text-muted">{{ formatDate(row.date) }}</span>
      </template>
      <template #cell-account="{ row }">
        <div class="flex flex-col">
          <span class="font-semibold text-ink">{{ row.account }}</span>
          <span class="text-xs text-muted">{{ row.memo }}</span>
        </div>
      </template>
      <template #cell-debit="{ row }">
        <span class="font-semibold text-ink">{{ row.debit ? formatCurrency(row.debit) : '-' }}</span>
      </template>
      <template #cell-credit="{ row }">
        <span class="font-semibold text-ink">{{ row.credit ? formatCurrency(row.credit) : '-' }}</span>
      </template>
      <template #cell-balance="{ row }">
        <span class="font-semibold text-ink">{{ formatCurrency(row.balance) }}</span>
      </template>
      <template #cell-actions="{ row }">
        <div class="flex items-center justify-end gap-2">
          <button class="btn btn-ghost text-xs" @click="showDetails(row.id)">Details</button>
          <button class="btn btn-secondary text-xs" @click="exportLine(row.id)">Export</button>
        </div>
      </template>
    </DataTable>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import DataTable from '../components/common/DataTable.vue'
import Dropdown from '../components/common/Dropdown.vue'
import { useOperationsStore } from '../stores/operations'
import { useNotificationsStore } from '../stores/notifications'
import { formatCurrency, formatDate } from '../utils/format'

const ops = useOperationsStore()
const notifications = useNotificationsStore()

const accountOptions = [
  { label: 'All Accounts', value: 'all' },
  ...Array.from(new Set(ops.ledgerLines.map((l) => l.account))).map((account) => ({ label: account, value: account })),
]

const accountFilter = ref('all')

const rows = computed(() => {
  const filtered = ops.filterLedgerByAccount(accountFilter.value === 'all' ? undefined : accountFilter.value)
  return filtered
})

const columns = [
  { key: 'date', label: 'Date' },
  { key: 'account', label: 'Account' },
  { key: 'debit', label: 'Debit', align: 'right' as const },
  { key: 'credit', label: 'Credit', align: 'right' as const },
  { key: 'balance', label: 'Balance', align: 'right' as const },
  { key: 'actions', label: 'Actions', align: 'right' as const },
]

const showDetails = (id: string) => notifications.notify(`Viewing ${id}`)
const exportLine = (id: string) => notifications.notify(`Exported ${id}`, 'success')
</script>
