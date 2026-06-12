import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { accountSeed, monthlyPerformanceSeed, transactionSeed } from '../mocks/data'
import type { Account, LedgerTransaction } from '../types/account'

const parseLocalDate = (str: string) => {
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d).getTime()
}

const filterByRange = (items: LedgerTransaction[], start?: string, end?: string) =>
  items.filter((item) => {
    const value = parseLocalDate(item.date)
    if (start && value < parseLocalDate(start)) return false
    if (end && value > parseLocalDate(end)) return false
    return true
  })

export const useAccountsStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>([])
  const transactions = ref<LedgerTransaction[]>([])
  const performance = ref(monthlyPerformanceSeed)
  const loading = ref(false)

  const load = () => {
    loading.value = true
    accounts.value = accountSeed.map((account) => ({ ...account }))
    transactions.value = [...transactionSeed]
    loading.value = false
  }

  const filterTransactions = (opts: { type?: 'Inflow' | 'Outflow' | 'All'; start?: string; end?: string }) =>
    transactions.value.filter((txn) => {
      const matchesType = opts.type && opts.type !== 'All' ? txn.type === opts.type : true
      const asDate = parseLocalDate(txn.date)
      const afterStart = opts.start ? asDate >= parseLocalDate(opts.start) : true
      const beforeEnd = opts.end ? asDate <= parseLocalDate(opts.end) : true
      return matchesType && afterStart && beforeEnd
    })

  const assets = computed(() => accounts.value.filter((account) => account.type === 'Asset'))
  const liabilities = computed(() => accounts.value.filter((account) => account.type === 'Liability'))
  const equity = computed(() => accounts.value.filter((account) => account.type === 'Equity'))
  const income = computed(() => accounts.value.filter((account) => account.type === 'Income'))
  const expenses = computed(() => accounts.value.filter((account) => account.type === 'Expense'))

  const totalIncome = computed(() => income.value.reduce((sum, account) => sum + account.balance, 0))
  const totalExpenses = computed(() => expenses.value.reduce((sum, account) => sum + account.balance, 0))
  const netProfit = computed(() => totalIncome.value - totalExpenses.value)

  const recentTransactions = computed(() =>
    [...transactions.value].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 10),
  )

  const revenueTotal = computed(() =>
    transactions.value.filter((item) => item.type === 'Inflow').reduce((sum, item) => sum + item.amount, 0),
  )
  const expenseTotal = computed(() =>
    transactions.value.filter((item) => item.type === 'Outflow').reduce((sum, item) => sum + Math.abs(item.amount), 0),
  )

  const balanceSheet = computed(() => ({
    assets: assets.value,
    liabilities: liabilities.value,
    equity: equity.value,
    totals: {
      assets: assets.value.reduce((sum, account) => sum + account.balance, 0),
      liabilities: liabilities.value.reduce((sum, account) => sum + account.balance, 0),
      equity: equity.value.reduce((sum, account) => sum + account.balance, 0),
    },
  }))

  const profitLoss = computed(() => ({
    income: income.value,
    expenses: expenses.value,
    totalIncome: totalIncome.value,
    totalExpenses: totalExpenses.value,
    netProfit: netProfit.value,
  }))

  const profitLossByRange = (start?: string, end?: string) => {
    const filtered = filterByRange(transactions.value, start, end)
    const incomeTotal = filtered.filter((item) => item.amount > 0).reduce((sum, item) => sum + item.amount, 0)
    const expenseTotalRange = filtered.filter((item) => item.amount < 0).reduce((sum, item) => sum + Math.abs(item.amount), 0)
    return {
      incomeTotal,
      expenseTotal: expenseTotalRange,
      netProfit: incomeTotal - expenseTotalRange,
    }
  }

  const addAccount = (payload: Omit<Account, 'id'>) => {
    const maxId = accounts.value.reduce((m, a) => {
      const n = parseInt(a.id)
      return isNaN(n) ? m : Math.max(m, n)
    }, 5030)
    const account: Account = { ...payload, id: `${maxId + 10}` }
    accounts.value.unshift(account)
    return account
  }

  const updateAccount = (id: string, updates: Partial<Account>) => {
    const index = accounts.value.findIndex((account) => account.id === id)
    if (index !== -1) {
      accounts.value[index] = { ...accounts.value[index], ...updates }
    }
    return accounts.value[index]
  }

  const toggleAccountStatus = (id: string) => {
    const account = accounts.value.find((item) => item.id === id)
    if (account) {
      account.status = account.status === 'active' ? 'disabled' : 'active'
    }
  }

  const postJournalEntry = (lines: Array<{ account: string; debit: number; credit: number }>) => {
    lines.forEach((line) => {
      const account = accounts.value.find((a) => a.name === line.account)
      if (!account) return
      const isDebitNormal = account.type === 'Asset' || account.type === 'Expense'
      account.balance += isDebitNormal ? line.debit - line.credit : line.credit - line.debit
    })
  }

  return {
    accounts,
    transactions,
    performance,
    loading,
    load,
    filterTransactions,
    assets,
    liabilities,
    equity,
    income,
    expenses,
    totalIncome,
    totalExpenses,
    revenueTotal,
    expenseTotal,
    netProfit,
    recentTransactions,
    balanceSheet,
    profitLoss,
    profitLossByRange,
    addAccount,
    updateAccount,
    toggleAccountStatus,
    postJournalEntry,
  }
})
