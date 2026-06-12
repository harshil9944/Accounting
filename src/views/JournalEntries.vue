<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <p class="text-sm text-muted">Accounting</p>
        <h1 class="text-2xl font-semibold text-ink">Journal Entries</h1>
        <p class="text-sm text-muted">Adjustments, accruals, and deferrals.</p>
      </div>
      <div class="flex items-center gap-3">
        <button class="btn btn-secondary" @click="importEntries">Import</button>
        <button class="btn btn-primary" @click="newEntry">New Entry</button>
      </div>
    </div>

    <DataTable :columns="columns" :rows="rows" empty-message="No journal entries recorded.">
      <template #cell-id="{ row }">
        <div class="flex flex-col">
          <span class="font-semibold text-ink">{{ row.id }}</span>
          <span class="text-xs text-muted">{{ row.preparedBy }}</span>
        </div>
      </template>
      <template #cell-date="{ row }">
        <span class="text-muted">{{ formatDate(row.date) }}</span>
      </template>
      <template #cell-memo="{ row }">
        <div class="space-y-1">
          <p class="text-sm text-ink">{{ row.memo }}</p>
          <div class="flex gap-2 flex-wrap">
            <span
              v-for="line in row.lines.slice(0, 3)"
              :key="line.account"
              class="px-2 py-1 text-xs rounded-full bg-surface text-muted border border-border"
            >
              {{ line.account }}
            </span>
          </div>
        </div>
      </template>
      <template #cell-debit="{ row }">
        <span class="font-semibold text-ink">{{ formatCurrency(row.lines.reduce((s, l) => s + l.debit, 0)) }}</span>
      </template>
      <template #cell-credit="{ row }">
        <span class="font-semibold text-ink">{{ formatCurrency(row.lines.reduce((s, l) => s + l.credit, 0)) }}</span>
      </template>
      <template #cell-actions="{ row }">
        <div class="flex items-center justify-end gap-2">
          <button class="btn btn-ghost text-xs" @click="viewEntry(row.id)">View</button>
          <button class="btn btn-secondary text-xs" @click="exportEntry(row.id)">Export</button>
        </div>
      </template>
    </DataTable>
  </div>
</template>

<script setup lang="ts">
import DataTable from '../components/common/DataTable.vue'
import { useJournalStore } from '../stores/journal'
import { useNotificationsStore } from '../stores/notifications'
import { formatCurrency, formatDate } from '../utils/format'

const journalStore = useJournalStore()
const notifications = useNotificationsStore()
const rows = journalStore.journalEntries

const columns = [
  { key: 'id', label: 'Entry #' },
  { key: 'date', label: 'Date' },
  { key: 'memo', label: 'Memo' },
  { key: 'debit', label: 'Debit', align: 'right' as const },
  { key: 'credit', label: 'Credit', align: 'right' as const },
  { key: 'actions', label: 'Actions', align: 'right' as const },
]

const importEntries = () => notifications.notify('Import started', 'info')

const newEntry = () => {
  const entryId = `JE-${Math.floor(Math.random() * 9000 + 1000)}`
  try {
    journalStore.addJournalEntry({
      id: entryId,
      date: new Date().toISOString().slice(0, 10),
      memo: 'Manual adjustment',
      preparedBy: 'Avery Park',
      lines: [
        { account: 'Accounts Receivable', debit: 1200, credit: 0 },
        { account: 'Subscription Revenue', debit: 0, credit: 1200 },
      ],
    })
    notifications.notify(`Entry ${entryId} created`, 'success')
  } catch (e) {
    notifications.notify((e as Error).message, 'danger')
  }
}

const viewEntry = (id: string) => notifications.notify(`Viewing ${id}`)
const exportEntry = (id: string) => notifications.notify(`Exported ${id}`, 'success')
</script>
