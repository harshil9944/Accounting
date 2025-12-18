export type InvoiceStatus = 'Draft' | 'Sent' | 'Paid' | 'Overdue'

export interface InvoiceLineItem {
  id: string
  description: string
  quantity: number
  rate: number
  tax: number
}

export interface Invoice {
  id: string
  customer: string
  date: string
  dueDate: string
  status: InvoiceStatus
  currency: string
  lineItems: InvoiceLineItem[]
  amount: number
}
