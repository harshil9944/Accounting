export type AccountType = 'Asset' | 'Liability' | 'Equity' | 'Income' | 'Expense'

export interface Account {
  id: string
  name: string
  type: AccountType
  balance: number
  status: 'active' | 'disabled'
}

export interface LedgerTransaction {
  id: string
  date: string
  account: string
  entity: string
  memo: string
  amount: number
  type: 'Inflow' | 'Outflow'
}
