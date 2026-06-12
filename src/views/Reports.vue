<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <p class="text-sm text-muted">Reports</p>
        <h1 class="text-2xl font-semibold text-ink">Financial Statements</h1>
      </div>
      <div class="flex items-center gap-2">
        <DatePicker label="Cash from" v-model="range.start" />
        <DatePicker label="Cash to" v-model="range.end" />
        <button class="btn btn-secondary" @click="resetRange">Reset</button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- P&L: always accrual basis from account balances -->
      <div class="card p-5 space-y-3">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-muted">Accrual basis · YTD</p>
            <p class="text-lg font-semibold text-ink">Profit &amp; Loss</p>
          </div>
          <button class="btn btn-secondary" @click="exportReport('profit')">Export CSV</button>
        </div>
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-muted">Income</span>
            <span class="font-semibold text-ink">{{ formatCurrency(accountStore.totalIncome) }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-muted">Expenses</span>
            <span class="font-semibold text-ink">{{ formatCurrency(accountStore.totalExpenses) }}</span>
          </div>
          <div class="flex items-center justify-between border-t border-border pt-3">
            <span class="text-muted">Net Profit</span>
            <span :class="['text-xl font-bold', accountStore.netProfit >= 0 ? 'text-success' : 'text-danger']">
              {{ formatCurrency(accountStore.netProfit) }}
            </span>
          </div>
        </div>
        <div>
          <p class="text-xs uppercase text-muted mb-2">Breakdown</p>
          <div class="space-y-1 max-h-64 overflow-y-auto pr-2">
            <div
              v-for="account in accountStore.income"
              :key="account.id"
              :class="['flex items-center justify-between text-sm', account.status === 'disabled' ? 'opacity-40' : '']"
            >
              <span>{{ account.name }}{{ account.status === 'disabled' ? ' (inactive)' : '' }}</span>
              <span class="font-semibold text-ink">{{ formatCurrency(account.balance) }}</span>
            </div>
            <div
              v-for="account in accountStore.expenses"
              :key="account.id"
              :class="['flex items-center justify-between text-sm', account.status === 'disabled' ? 'opacity-40' : '']"
            >
              <span>{{ account.name }}{{ account.status === 'disabled' ? ' (inactive)' : '' }}</span>
              <span class="font-semibold text-ink">-{{ formatCurrency(account.balance) }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Balance Sheet -->
      <div class="card p-5 space-y-3">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-muted">Position</p>
            <p class="text-lg font-semibold text-ink">Balance Sheet</p>
          </div>
          <button class="btn btn-secondary" @click="exportReport('balance')">Export CSV</button>
        </div>
        <div class="grid grid-cols-1 gap-3">
          <div>
            <p class="text-xs uppercase text-muted mb-2">Assets</p>
            <div class="space-y-1">
              <div
                v-for="account in accountStore.balanceSheet.assets"
                :key="account.id"
                class="flex items-center justify-between text-sm"
              >
                <span>{{ account.name }}</span>
                <span class="font-semibold">{{ formatCurrency(account.balance) }}</span>
              </div>
            </div>
            <div class="flex items-center justify-between font-semibold mt-2 pt-1 border-t border-border">
              <span>Total Assets</span>
              <span>{{ formatCurrency(accountStore.balanceSheet.totals.assets) }}</span>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <p class="text-xs uppercase text-muted mb-1">Liabilities</p>
              <div class="space-y-1">
                <div
                  v-for="account in accountStore.balanceSheet.liabilities"
                  :key="account.id"
                  class="flex items-center justify-between text-sm"
                >
                  <span>{{ account.name }}</span>
                  <span class="font-semibold">{{ formatCurrency(account.balance) }}</span>
                </div>
              </div>
              <div class="flex items-center justify-between font-semibold mt-2 pt-1 border-t border-border">
                <span>Total Liabilities</span>
                <span>{{ formatCurrency(accountStore.balanceSheet.totals.liabilities) }}</span>
              </div>
            </div>
            <div>
              <p class="text-xs uppercase text-muted mb-1">Equity</p>
              <div class="space-y-1">
                <div
                  v-for="account in accountStore.balanceSheet.equity"
                  :key="account.id"
                  class="flex items-center justify-between text-sm"
                >
                  <span>{{ account.name }}</span>
                  <span class="font-semibold">{{ formatCurrency(account.balance) }}</span>
                </div>
                <div class="flex items-center justify-between text-sm font-medium text-success">
                  <span>Current Period Net Income</span>
                  <span>{{ formatCurrency(accountStore.netProfit) }}</span>
                </div>
              </div>
              <div class="flex items-center justify-between font-semibold mt-2 pt-1 border-t border-border">
                <span>Total Equity</span>
                <span>{{ formatCurrency(accountStore.balanceSheet.totals.equity + accountStore.netProfit) }}</span>
              </div>
            </div>
          </div>
        </div>
        <div
          :class="[
            'border-t border-border pt-3 flex items-center justify-between text-sm font-semibold',
            isBalanced ? 'text-success' : 'text-danger',
          ]"
        >
          <span>{{ isBalanced ? 'Balanced ✓' : 'Out of balance ✗' }} Assets = L + E</span>
          <span>{{ formatCurrency(accountStore.balanceSheet.totals.liabilities + accountStore.balanceSheet.totals.equity + accountStore.netProfit) }}</span>
        </div>
      </div>
    </div>

    <!-- Cash-basis section shown only when a date range is set -->
    <div v-if="cashPL" class="card p-5 space-y-3">
      <div>
        <p class="text-sm text-muted">Cash basis · {{ range.start || '—' }} to {{ range.end || '—' }}</p>
        <p class="text-lg font-semibold text-ink">Cash Flow for Period</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="bg-surface rounded-xl p-4">
          <p class="text-xs text-muted uppercase">Inflows</p>
          <p class="text-xl font-bold text-success">{{ formatCurrency(cashPL.incomeTotal) }}</p>
        </div>
        <div class="bg-surface rounded-xl p-4">
          <p class="text-xs text-muted uppercase">Outflows</p>
          <p class="text-xl font-bold text-danger">{{ formatCurrency(cashPL.expenseTotal) }}</p>
        </div>
        <div class="bg-surface rounded-xl p-4">
          <p class="text-xs text-muted uppercase">Net Cash</p>
          <p :class="['text-xl font-bold', cashPL.netProfit >= 0 ? 'text-success' : 'text-danger']">
            {{ formatCurrency(cashPL.netProfit) }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed } from 'vue'
import DatePicker from '../components/common/DatePicker.vue'
import { useAccountsStore } from '../stores/accounts'
import { useNotificationsStore } from '../stores/notifications'
import { exportToCsv } from '../utils/export'
import { formatCurrency } from '../utils/format'

const accountStore = useAccountsStore()
const notifications = useNotificationsStore()

const range = reactive({ start: '', end: '' })
const resetRange = () => { range.start = ''; range.end = '' }

const cashPL = computed(() =>
  range.start || range.end
    ? accountStore.profitLossByRange(range.start, range.end)
    : null,
)

const isBalanced = computed(() => {
  const lePlusNI =
    accountStore.balanceSheet.totals.liabilities +
    accountStore.balanceSheet.totals.equity +
    accountStore.netProfit
  return Math.abs(accountStore.balanceSheet.totals.assets - lePlusNI) < 1
})

const exportReport = (type: 'profit' | 'balance') => {
  if (type === 'profit') {
    exportToCsv(
      'profit-and-loss',
      [
        ...accountStore.income.map((a) => ({ Section: 'Income', Account: a.name, Amount: a.balance })),
        ...accountStore.expenses.map((a) => ({ Section: 'Expense', Account: a.name, Amount: -a.balance })),
        { Section: 'Net Profit', Account: '', Amount: accountStore.netProfit },
      ],
    )
  } else {
    exportToCsv('balance-sheet', [
      ...accountStore.balanceSheet.assets.map((a) => ({ Section: 'Asset', Account: a.name, Amount: a.balance })),
      ...accountStore.balanceSheet.liabilities.map((a) => ({ Section: 'Liability', Account: a.name, Amount: a.balance })),
      ...accountStore.balanceSheet.equity.map((a) => ({ Section: 'Equity', Account: a.name, Amount: a.balance })),
      { Section: 'Equity', Account: 'Current Period Net Income', Amount: accountStore.netProfit },
    ])
  }
  notifications.notify('Report exported', 'success')
}
</script>
