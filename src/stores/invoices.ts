import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { invoiceSeed } from '../mocks/data'
import type { Invoice, InvoiceLineItem, InvoiceStatus } from '../types/invoice'

interface InvoiceFilters {
  status: InvoiceStatus | 'all'
  customer: string | 'all'
  startDate: string
  endDate: string
}

const computeLineTotal = (lineItems: InvoiceLineItem[]) =>
  lineItems.reduce((sum, item) => sum + item.quantity * item.rate * (1 + item.tax), 0)

const withinRange = (date: string, start?: string, end?: string) => {
  const asDate = new Date(date).getTime()
  if (start && asDate < new Date(start).getTime()) return false
  if (end && asDate > new Date(end).getTime()) return false
  return true
}

export const useInvoiceStore = defineStore('invoices', () => {
  const invoices = ref<Invoice[]>([])
  const loading = ref(false)
  const filters = ref<InvoiceFilters>({
    status: 'all',
    customer: 'all',
    startDate: '',
    endDate: '',
  })

  const fetchInvoices = () => {
    loading.value = true
    return new Promise<Invoice[]>((resolve) => {
      setTimeout(() => {
        invoices.value = invoiceSeed.map((invoice) => ({ ...invoice }))
        loading.value = false
        resolve(invoices.value)
      }, 450)
    })
  }

  const customers = computed(() => [...new Set(invoices.value.map((invoice) => invoice.customer))])

  const outstandingReceivables = computed(() =>
    invoices.value
      .filter((invoice) => invoice.status === 'Sent' || invoice.status === 'Overdue')
      .reduce((sum, invoice) => sum + invoice.amount, 0),
  )

  const paidTotal = computed(() =>
    invoices.value.filter((invoice) => invoice.status === 'Paid').reduce((sum, invoice) => sum + invoice.amount, 0),
  )

  const filteredInvoices = computed(() =>
    invoices.value.filter((invoice) => {
      const matchesStatus = filters.value.status === 'all' || invoice.status === filters.value.status
      const matchesCustomer = filters.value.customer === 'all' || invoice.customer === filters.value.customer
      const matchesDates = withinRange(invoice.date, filters.value.startDate, filters.value.endDate)
      return matchesStatus && matchesCustomer && matchesDates
    }),
  )

  const getInvoice = (id: string) => invoices.value.find((invoice) => invoice.id === id)

  const nextId = () => {
    const max = invoices.value.reduce((m, inv) => {
      const n = parseInt(inv.id.replace('INV-', ''))
      return isNaN(n) ? m : Math.max(m, n)
    }, 1052)
    return `INV-${max + 1}`
  }

  const saveInvoice = (payload: {
    id?: string
    customer: string
    date: string
    dueDate: string
    status?: InvoiceStatus
    currency?: string
    lineItems: InvoiceLineItem[]
  }) => {
    const amount = parseFloat(computeLineTotal(payload.lineItems).toFixed(2))
    const invoice: Invoice = {
      id: payload.id || nextId(),
      customer: payload.customer,
      date: payload.date,
      dueDate: payload.dueDate,
      status: payload.status ?? 'Draft',
      currency: payload.currency ?? 'USD',
      lineItems: payload.lineItems,
      amount,
    }

    const existingIndex = invoices.value.findIndex((item) => item.id === invoice.id)
    if (existingIndex !== -1) {
      invoices.value[existingIndex] = invoice
    } else {
      invoices.value.unshift(invoice)
    }
    return invoice
  }

  const setFilters = (updates: Partial<InvoiceFilters>) => {
    filters.value = { ...filters.value, ...updates }
  }

  const clearFilters = () => {
    filters.value = { status: 'all', customer: 'all', startDate: '', endDate: '' }
  }

  return {
    invoices,
    loading,
    filters,
    fetchInvoices,
    customers,
    filteredInvoices,
    outstandingReceivables,
    paidTotal,
    getInvoice,
    saveInvoice,
    setFilters,
    clearFilters,
  }
})

export type { Invoice, InvoiceLineItem, InvoiceStatus }
