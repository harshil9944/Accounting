import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  billsSeed,
  customersSeed,
  journalEntriesSeed,
  ledgerSeed,
  reconciliationSeed,
  transactionSeed,
  vendorsSeed,
} from '../mocks/data'
import type { Bill, Customer, JournalEntry, LedgerLine, Vendor } from '../types/operations'
import type { LedgerTransaction } from '../types/account'

export const useOperationsStore = defineStore('operations', () => {
  const customers = ref<Customer[]>([...customersSeed])
  const vendors = ref<Vendor[]>([...vendorsSeed])
  const bills = ref<Bill[]>([...billsSeed])
  const journalEntries = ref<JournalEntry[]>([...journalEntriesSeed])
  const ledgerLines = ref<LedgerLine[]>([...ledgerSeed])
  const reconciliation = ref(reconciliationSeed)
  const transactions = ref<LedgerTransaction[]>([...transactionSeed])

  const addCustomer = (payload: Customer) => customers.value.unshift(payload)
  const addVendor = (payload: Vendor) => vendors.value.unshift(payload)
  const addBill = (payload: Bill) => bills.value.unshift(payload)
  const addJournalEntry = (payload: JournalEntry) => journalEntries.value.unshift(payload)

  const totalReceivables = computed(() =>
    customers.value.reduce((sum, customer) => sum + customer.balance, 0),
  )
  const totalPayables = computed(() =>
    vendors.value.reduce((sum, vendor) => sum + vendor.outstanding, 0),
  )

  const filterTransactions = (opts: { type?: 'Inflow' | 'Outflow' | 'All'; start?: string; end?: string }) => {
    return transactions.value.filter((txn) => {
      const matchesType = opts.type && opts.type !== 'All' ? txn.type === opts.type : true
      const asDate = new Date(txn.date).getTime()
      const afterStart = opts.start ? asDate >= new Date(opts.start).getTime() : true
      const beforeEnd = opts.end ? asDate <= new Date(opts.end).getTime() : true
      return matchesType && afterStart && beforeEnd
    })
  }

  const filterLedgerByAccount = (account?: string) =>
    account ? ledgerLines.value.filter((line) => line.account === account) : ledgerLines.value

  return {
    customers,
    vendors,
    bills,
    journalEntries,
    ledgerLines,
    reconciliation,
    transactions,
    addCustomer,
    addVendor,
    addBill,
    addJournalEntry,
    totalReceivables,
    totalPayables,
    filterTransactions,
    filterLedgerByAccount,
  }
})
