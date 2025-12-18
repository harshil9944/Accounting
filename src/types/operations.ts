export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  balance: number
  status: 'active' | 'inactive'
}

export interface Vendor {
  id: string
  name: string
  email: string
  phone: string
  outstanding: number
  status: 'active' | 'inactive'
}

export type BillStatus = 'Draft' | 'Open' | 'Paid' | 'Overdue'

export interface Bill {
  id: string
  vendor: string
  date: string
  dueDate: string
  amount: number
  status: BillStatus
}

export interface JournalEntryLine {
  account: string
  debit: number
  credit: number
}

export interface JournalEntry {
  id: string
  date: string
  memo: string
  preparedBy: string
  lines: JournalEntryLine[]
}

export interface LedgerLine {
  id: string
  date: string
  account: string
  memo: string
  debit: number
  credit: number
  balance: number
}

export interface ReconciliationSummary {
  bankBalance: number
  ledgerBalance: number
  statementDate: string
  unmatchedDeposits: number
  unmatchedWithdrawals: number
  lastMatched: number
}
