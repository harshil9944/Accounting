<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <p class="text-sm text-muted">Reports</p>
        <h1 class="text-2xl font-semibold text-ink">Financial Statements</h1>
      </div>
      <div class="flex items-center gap-2">
        <DatePicker label="From" v-model="range.start" />
        <DatePicker label="To" v-model="range.end" />
        <button class="btn btn-secondary" @click="resetRange">Reset</button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="card p-5 space-y-3">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-muted">P&L</p>
            <p class="text-lg font-semibold text-ink">Profit &amp; Loss</p>
          </div>
          <button class="btn btn-secondary" @click="exportReport('profit')">Export CSV</button>
        </div>
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-muted">Income</span>
            <span class="font-semibold text-ink">{{ formatCurrency(profitLoss.incomeTotal) }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-muted">Expenses</span>
            <span class="font-semibold text-ink">{{ formatCurrency(profitLoss.expenseTotal) }}</span>
          </div>
          <div class="flex items-center justify-between border-t border-border pt-3">
            <span class="text-muted">Net Profit</span>
            <span class="text-xl font-bold text-ink">{{ formatCurrency(profitLoss.netProfit) }}</span>
          </div>
        </div>
        <div>
          <p class="text-xs uppercase text-muted mb-2">Breakdown</p>
          <div class="space-y-2 max-h-64 overflow-y-auto pr-2">
            <div v-for="account in accountStore.income" :key="account.id" class="flex items-center justify-between text-sm">
              <span>{{ account.name }}</span>
              <span class="text-ink font-semibold">{{ formatCurrency(account.balance) }}</span>
            </div>
            <div v-for="account in accountStore.expenses" :key="account.id" class="flex items-center justify-between text-sm">
              <span>{{ account.name }}</span>
              <span class="text-ink font-semibold">-{{ formatCurrency(account.balance) }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="card p-5 space-y-3">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-muted">Position</p>
            <p class="text-lg font-semibold text-ink">Balance Sheet</p>
          </div>
          <button class="btn btn-secondary" @click="exportReport('balance')">Export PDF</button>
        </div>
        <div class="grid grid-cols-1 gap-3">
          <div>
            <p class="text-xs uppercase text-muted mb-2">Assets</p>
            <div class="space-y-1">
              <div v-for="account in accountStore.balanceSheet.assets" :key="account.id" class="flex items-center justify-between text-sm">
                <span>{{ account.name }}</span>
                <span class="font-semibold">{{ formatCurrency(account.balance) }}</span>
              </div>
            </div>
            <div class="flex items-center justify-between font-semibold mt-2">
              <span>Total Assets</span>
              <span>{{ formatCurrency(accountStore.balanceSheet.totals.assets) }}</span>
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <p class="text-xs uppercase text-muted mb-1">Liabilities</p>
              <div class="space-y-1">
                <div v-for="account in accountStore.balanceSheet.liabilities" :key="account.id" class="flex items-center justify-between text-sm">
                  <span>{{ account.name }}</span>
                  <span class="font-semibold">{{ formatCurrency(account.balance) }}</span>
                </div>
              </div>
              <div class="flex items-center justify-between font-semibold mt-2">
                <span>Total Liabilities</span>
                <span>{{ formatCurrency(accountStore.balanceSheet.totals.liabilities) }}</span>
              </div>
            </div>
            <div>
              <p class="text-xs uppercase text-muted mb-1">Equity</p>
              <div class="space-y-1">
                <div v-for="account in accountStore.balanceSheet.equity" :key="account.id" class="flex items-center justify-between text-sm">
                  <span>{{ account.name }}</span>
                  <span class="font-semibold">{{ formatCurrency(account.balance) }}</span>
                </div>
              </div>
              <div class="flex items-center justify-between font-semibold mt-2">
                <span>Total Equity</span>
                <span>{{ formatCurrency(accountStore.balanceSheet.totals.equity) }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="border-t border-border pt-3 flex items-center justify-between text-sm font-semibold">
          <span>Assets = Liabilities + Equity</span>
          <span>{{ formatCurrency(accountStore.balanceSheet.totals.liabilities + accountStore.balanceSheet.totals.equity) }}</span>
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

const range = reactive({
  start: '',
  end: '',
})

const resetRange = () => {
  range.start = ''
  range.end = ''
}

const profitLoss = computed(() => accountStore.profitLossByRange(range.start, range.end))

const exportReport = (type: 'profit' | 'balance') => {
  if (type === 'profit') {
    exportToCsv('profit-and-loss', [
      { Section: 'Income', Amount: profitLoss.value.incomeTotal },
      { Section: 'Expenses', Amount: profitLoss.value.expenseTotal },
      { Section: 'Net Profit', Amount: profitLoss.value.netProfit },
    ])
  } else {
    exportToCsv('balance-sheet', [
      { Section: 'Assets', Amount: accountStore.balanceSheet.totals.assets },
      { Section: 'Liabilities', Amount: accountStore.balanceSheet.totals.liabilities },
      { Section: 'Equity', Amount: accountStore.balanceSheet.totals.equity },
    ])
  }
  notifications.notify('Report exported', 'success')
}
</script>
