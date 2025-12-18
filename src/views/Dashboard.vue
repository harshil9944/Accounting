<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-sm text-muted">Dashboard</p>
        <h1 class="text-2xl font-semibold text-ink">Executive Summary</h1>
      </div>
      <div class="flex items-center gap-3">
        <button class="btn btn-secondary" @click="router.push({ name: 'invoices' })">View Invoices</button>
        <button class="btn btn-primary" @click="router.push({ name: 'invoice-new' })">Create Invoice</button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      <KpiCard
        v-for="metric in metrics"
        :key="metric.label"
        :label="metric.label"
        :value="metric.value"
        :subtext="metric.subtext"
      >
        <template #icon>
          <div class="h-10 w-10 rounded-full bg-primary/10 text-primary grid place-items-center">
            <component :is="metric.icon" class="h-5 w-5" />
          </div>
        </template>
      </KpiCard>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div class="xl:col-span-2">
        <LineChart :data="accountStore.performance" />
      </div>
      <div class="card p-5 space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-muted">Receivables</p>
            <p class="text-lg font-semibold text-ink">Status Overview</p>
          </div>
          <span class="text-xs text-muted">{{ invoiceStore.filteredInvoices.length }} records</span>
        </div>
        <div class="space-y-3">
          <div
            v-for="item in statusBreakdown"
            :key="item.label"
            class="flex items-center justify-between px-3 py-2 bg-surface rounded-lg"
          >
            <div class="flex items-center gap-3">
              <span :class="['h-2.5 w-2.5 rounded-full', item.color]"></span>
              <p class="text-sm text-ink">{{ item.label }}</p>
            </div>
            <div class="text-right">
              <p class="text-sm font-semibold text-ink">{{ item.value }}</p>
              <p class="text-xs text-muted">{{ item.count }} invoices</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card p-5">
      <div class="flex items-center justify-between mb-4">
        <div>
          <p class="text-sm text-muted">Latest activity</p>
          <p class="text-lg font-semibold text-ink">Recent Transactions</p>
        </div>
        <button class="btn btn-secondary" @click="exportTransactions">Export CSV</button>
      </div>
      <DataTable
        :columns="transactionColumns"
        :rows="accountStore.recentTransactions"
        :loading="invoiceStore.loading"
        empty-message="No transactions recorded for this period."
      >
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
      </DataTable>
    </div>
  </div>
</template>

<script setup lang="ts">
import { BanknotesIcon, ChartBarIcon, DocumentCheckIcon, ShieldCheckIcon } from '@heroicons/vue/24/outline'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import KpiCard from '../components/dashboard/KpiCard.vue'
import DataTable from '../components/common/DataTable.vue'
import LineChart from '../components/charts/LineChart.vue'
import { useAccountsStore } from '../stores/accounts'
import { useInvoiceStore } from '../stores/invoices'
import { useNotificationsStore } from '../stores/notifications'
import { exportToCsv } from '../utils/export'
import { formatCurrency, formatDate } from '../utils/format'

const router = useRouter()
const invoiceStore = useInvoiceStore()
const accountStore = useAccountsStore()
const notifications = useNotificationsStore()

const sumByStatus = (status: string) =>
  invoiceStore.filteredInvoices
    .filter((invoice) => invoice.status === status)
    .reduce((sum, invoice) => sum + invoice.amount, 0)

const metrics = computed(() => [
  {
    label: 'Total Revenue',
    value: formatCurrency(accountStore.revenueTotal),
    subtext: 'Includes paid invoices & inflows',
    icon: BanknotesIcon,
  },
  {
    label: 'Outstanding Receivables',
    value: formatCurrency(invoiceStore.outstandingReceivables),
    subtext: 'Open and overdue invoices',
    icon: DocumentCheckIcon,
  },
  {
    label: 'Total Expenses',
    value: formatCurrency(accountStore.expenseTotal),
    subtext: 'Bank & card outflows',
    icon: ChartBarIcon,
  },
  {
    label: 'Net Profit',
    value: formatCurrency(accountStore.netProfit),
    subtext: 'YTD based on P&L',
    icon: ShieldCheckIcon,
  },
])

const statusBreakdown = computed(() => {
  const totals = invoiceStore.filteredInvoices.reduce(
    (acc, invoice) => {
      acc[invoice.status] = (acc[invoice.status] ?? 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )
  return [
    { label: 'Draft', count: totals['Draft'] ?? 0, value: formatCurrency(sumByStatus('Draft')), color: 'bg-slate-400' },
    { label: 'Sent', count: totals['Sent'] ?? 0, value: formatCurrency(sumByStatus('Sent')), color: 'bg-blue-500' },
    { label: 'Paid', count: totals['Paid'] ?? 0, value: formatCurrency(sumByStatus('Paid')), color: 'bg-green-500' },
    {
      label: 'Overdue',
      count: totals['Overdue'] ?? 0,
      value: formatCurrency(sumByStatus('Overdue')),
      color: 'bg-red-500',
    },
  ]
})

const transactionColumns = [
  { key: 'date', label: 'Date' },
  { key: 'entity', label: 'Entity' },
  { key: 'account', label: 'Account' },
  { key: 'memo', label: 'Memo' },
  { key: 'amount', label: 'Amount', align: 'right' },
  { key: 'type', label: 'Type', align: 'center' },
]

const exportTransactions = () => {
  exportToCsv(
    'recent-transactions',
    accountStore.recentTransactions.map((txn) => ({
      Date: formatDate(txn.date),
      Entity: txn.entity,
      Account: txn.account,
      Memo: txn.memo,
      Amount: txn.amount,
      Type: txn.type,
    })),
    ['Date', 'Entity', 'Account', 'Memo', 'Amount', 'Type'],
  )
  notifications.notify('Recent transactions exported', 'success')
}
</script>
