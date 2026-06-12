import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { accountSeed, monthlyPerformanceSeed, transactionSeed } from '../mocks/data'
import type { Account, LedgerTransaction } from '../types/account'

const filterByRange = (items: LedgerTransaction[], start?: string, end?: string) =>
  items.filter((item) => {
    const value = new Date(item.date).getTime()
    if (start && value < new Date(start).getTime()) return false
    if (end && value > new Date(end).getTime()) return false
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
      const asDate = new Date(txn.date).getTime()
      const afterStart = opts.start ? asDate >= new Date(opts.start).getTime() : true
      const beforeEnd = opts.end ? asDate <= new Date(opts.end).getTime() : true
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
    const account: Account = {
      ...payload,
      id: `${Math.floor(1000 + Math.random() * 9000)}`,
    }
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
  }
})
