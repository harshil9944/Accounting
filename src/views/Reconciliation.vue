<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <p class="text-sm text-muted">Banking</p>
        <h1 class="text-2xl font-semibold text-ink">Reconciliation</h1>
        <p class="text-sm text-muted">Compare bank and ledger balances and resolve variances.</p>
      </div>
      <div class="flex items-center gap-3">
        <button class="btn btn-secondary" @click="importStatement">Import Statement</button>
        <button class="btn btn-primary" @click="startMatch">Start Match</button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="card p-4">
        <p class="text-xs uppercase text-muted">Bank balance</p>
        <p class="text-2xl font-semibold text-ink">{{ formatCurrency(summary.bankBalance) }}</p>
        <p class="text-sm text-muted">Statement as of {{ formatDate(summary.statementDate) }}</p>
      </div>
      <div class="card p-4">
        <p class="text-xs uppercase text-muted">Ledger balance</p>
        <p class="text-2xl font-semibold text-ink">{{ formatCurrency(summary.ledgerBalance) }}</p>
        <p class="text-sm text-muted">Includes unreconciled activity</p>
      </div>
      <div class="card p-4">
        <p class="text-xs uppercase text-muted">Difference</p>
        <p :class="['text-2xl font-semibold', diff >= 0 ? 'text-success' : 'text-danger']">
          {{ formatCurrency(diff) }}
        </p>
        <p class="text-sm text-muted">{{ summary.lastMatched }} items matched this period</p>
      </div>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <div class="card p-5">
        <div class="flex items-center justify-between mb-3">
          <p class="font-semibold text-ink">Unmatched Deposits</p>
          <span class="text-sm text-muted">{{ formatCurrency(summary.unmatchedDeposits) }}</span>
        </div>
        <DataTable
          :columns="columns"
          :rows="deposits"
          empty-message="No unmatched deposits."
        >
          <template #cell-date="{ row }">
            <span class="text-muted">{{ formatDate(row.date) }}</span>
          </template>
          <template #cell-amount="{ row }">
            <span class="font-semibold text-success">{{ formatCurrency(row.amount) }}</span>
          </template>
          <template #cell-actions="{ row }">
            <button class="btn btn-secondary text-xs" @click="matchItem(row.id)">Match</button>
          </template>
        </DataTable>
      </div>
      <div class="card p-5">
        <div class="flex items-center justify-between mb-3">
          <p class="font-semibold text-ink">Unmatched Withdrawals</p>
          <span class="text-sm text-muted">{{ formatCurrency(summary.unmatchedWithdrawals) }}</span>
        </div>
        <DataTable
          :columns="columns"
          :rows="withdrawals"
          empty-message="No unmatched withdrawals."
        >
          <template #cell-date="{ row }">
            <span class="text-muted">{{ formatDate(row.date) }}</span>
          </template>
          <template #cell-amount="{ row }">
            <span class="font-semibold text-danger">{{ formatCurrency(row.amount) }}</span>
          </template>
          <template #cell-actions="{ row }">
            <button class="btn btn-secondary text-xs" @click="matchItem(row.id)">Match</button>
          </template>
        </DataTable>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import DataTable from '../components/common/DataTable.vue'
import { useReconciliationStore } from '../stores/reconciliation'
import { useAccountsStore } from '../stores/accounts'
import { useNotificationsStore } from '../stores/notifications'
import { formatCurrency, formatDate } from '../utils/format'

const reconciliationStore = useReconciliationStore()
const accountStore = useAccountsStore()
const notifications = useNotificationsStore()
const summary = reconciliationStore.summary

const diff = computed(() => summary.bankBalance - summary.ledgerBalance)

const deposits = computed(() => accountStore.transactions.filter((txn) => txn.amount > 0).slice(0, 5))
const withdrawals = computed(() => accountStore.transactions.filter((txn) => txn.amount < 0).slice(0, 5))

const columns = [
  { key: 'date', label: 'Date' },
  { key: 'entity', label: 'Entity' },
  { key: 'amount', label: 'Amount', align: 'right' as const },
  { key: 'actions', label: 'Actions', align: 'right' as const },
]

const importStatement = () => notifications.notify('Statement imported', 'success')
const startMatch = () => notifications.notify('Reconciliation started', 'info')
const matchItem = (id: string) => notifications.notify(`Item ${id} matched`, 'success')
</script>
