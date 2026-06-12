import type { InvoiceStatus } from '../types/invoice'
import type { Account, LedgerTransaction } from '../types/account'
import type { Bill, Customer, JournalEntry, LedgerLine, Vendor, ReconciliationSummary } from '../types/operations'

export const invoiceSeed = [
  {
    id: 'INV-1045',
    customer: 'Acme Retail Co.',
    date: '2024-11-04',
    dueDate: '2024-12-04',
    status: 'Sent' as InvoiceStatus,
    currency: 'USD',
    lineItems: [
      { id: '1', description: 'Retail consulting', quantity: 12, rate: 240, tax: 0.07 },
      { id: '2', description: 'Implementation workshop', quantity: 3, rate: 600, tax: 0.07 },
    ],
    amount: 5007.60,
  },
  {
    id: 'INV-1046',
    customer: 'Lumen Hardware',
    date: '2024-11-12',
    dueDate: '2024-12-12',
    status: 'Paid' as InvoiceStatus,
    currency: 'USD',
    lineItems: [
      { id: '1', description: 'Inventory audit', quantity: 8, rate: 320, tax: 0.06 },
      { id: '2', description: 'Reporting setup', quantity: 2, rate: 520, tax: 0.06 },
    ],
    amount: 3816.00,
  },
  {
    id: 'INV-1047',
    customer: 'Evergreen Agency',
    date: '2024-11-18',
    dueDate: '2024-12-18',
    status: 'Draft' as InvoiceStatus,
    currency: 'USD',
    lineItems: [
      { id: '1', description: 'Monthly retainer', quantity: 1, rate: 5400, tax: 0.05 },
    ],
    amount: 5670,
  },
  {
    id: 'INV-1048',
    customer: 'Sierra Medical',
    date: '2024-10-28',
    dueDate: '2024-11-27',
    status: 'Overdue' as InvoiceStatus,
    currency: 'USD',
    lineItems: [
      { id: '1', description: 'Training & onboarding', quantity: 4, rate: 450, tax: 0.07 },
      { id: '2', description: 'Extended support', quantity: 2, rate: 300, tax: 0.07 },
    ],
    amount: 2568.00,
  },
  {
    id: 'INV-1049',
    customer: 'Brightlight Energy',
    date: '2024-12-02',
    dueDate: '2025-01-01',
    status: 'Sent' as InvoiceStatus,
    currency: 'USD',
    lineItems: [
      { id: '1', description: 'Energy usage analysis', quantity: 10, rate: 260, tax: 0.07 },
    ],
    amount: 2782.00,
  },
  {
    id: 'INV-1050',
    customer: 'Harvest Foods',
    date: '2024-11-30',
    dueDate: '2024-12-30',
    status: 'Paid' as InvoiceStatus,
    currency: 'USD',
    lineItems: [
      { id: '1', description: 'ERP integration', quantity: 6, rate: 520, tax: 0.06 },
      { id: '2', description: 'Support hours', quantity: 10, rate: 160, tax: 0.06 },
    ],
    amount: 5003.20,
  },
  {
    id: 'INV-1051',
    customer: 'Northwind Publishing',
    date: '2024-12-05',
    dueDate: '2025-01-04',
    status: 'Draft' as InvoiceStatus,
    currency: 'USD',
    lineItems: [
      { id: '1', description: 'Bookkeeping monthly', quantity: 1, rate: 2400, tax: 0.05 },
      { id: '2', description: 'Payroll setup', quantity: 1, rate: 950, tax: 0.05 },
    ],
    amount: 3517.50,
  },
  {
    id: 'INV-1052',
    customer: 'Orion Labs',
    date: '2024-11-15',
    dueDate: '2024-12-15',
    status: 'Overdue' as InvoiceStatus,
    currency: 'USD',
    lineItems: [
      { id: '1', description: 'FP&A modeling', quantity: 5, rate: 360, tax: 0.07 },
      { id: '2', description: 'Reporting automation', quantity: 4, rate: 240, tax: 0.07 },
    ],
    amount: 2953.20,
  },
]

export const accountSeed: Account[] = [
  { id: '1000', name: 'Cash & Cash Equivalents', type: 'Asset', balance: 45800, status: 'active' },
  { id: '1010', name: 'Accounts Receivable', type: 'Asset', balance: 13311, status: 'active' },
  { id: '1200', name: 'Prepaid Expenses', type: 'Asset', balance: 3600, status: 'active' },
  { id: '1500', name: 'Fixed Assets, Net', type: 'Asset', balance: 24000, status: 'active' },
  { id: '2000', name: 'Accounts Payable', type: 'Liability', balance: 3000, status: 'active' },
  { id: '2100', name: 'Deferred Revenue', type: 'Liability', balance: 2400, status: 'active' },
  { id: '2200', name: 'Sales Tax Payable', type: 'Liability', balance: 871, status: 'active' },
  { id: '3000', name: 'Owner Equity', type: 'Equity', balance: 50000, status: 'active' },
  { id: '3100', name: 'Retained Earnings', type: 'Equity', balance: 440, status: 'active' },
  { id: '4000', name: 'Professional Services Revenue', type: 'Income', balance: 72400, status: 'active' },
  { id: '4010', name: 'Subscription Revenue', type: 'Income', balance: 28200, status: 'active' },
  { id: '5000', name: 'Payroll Expense', type: 'Expense', balance: 58400, status: 'active' },
  { id: '5010', name: 'Software Expense', type: 'Expense', balance: 8800, status: 'active' },
  { id: '5020', name: 'Travel & Meals', type: 'Expense', balance: 1000, status: 'disabled' },
  { id: '5030', name: 'Depreciation Expense', type: 'Expense', balance: 2400, status: 'active' },
]

export const transactionSeed: LedgerTransaction[] = [
  { id: 'TRX-2401', date: '2024-12-01', account: 'Accounts Receivable', entity: 'Acme Retail Co.', memo: 'Payment received', amount: 5008, type: 'Inflow' },
  { id: 'TRX-2402', date: '2024-12-02', account: 'Cash & Cash Equivalents', entity: 'Stripe Payout', memo: 'Online sales', amount: 2400, type: 'Inflow' },
  { id: 'TRX-2403', date: '2024-12-03', account: 'Payroll Expense', entity: 'Payroll Run', memo: 'Monthly payroll', amount: -4867, type: 'Outflow' },
  { id: 'TRX-2404', date: '2024-12-04', account: 'Accounts Payable', entity: 'Bluehost', memo: 'Hosting', amount: -980, type: 'Outflow' },
  { id: 'TRX-2405', date: '2024-12-05', account: 'Subscription Revenue', entity: 'Evergreen Agency', memo: 'Subscription', amount: 2350, type: 'Inflow' },
  { id: 'TRX-2406', date: '2024-12-06', account: 'Travel & Meals', entity: 'Team Offsite', memo: 'Meals', amount: -820, type: 'Outflow' },
  { id: 'TRX-2407', date: '2024-12-07', account: 'Professional Services Revenue', entity: 'Orion Labs', memo: 'Consulting', amount: 3200, type: 'Inflow' },
  { id: 'TRX-2408', date: '2024-12-08', account: 'Software Expense', entity: 'Figma', memo: 'Licenses', amount: -1200, type: 'Outflow' },
  { id: 'TRX-2409', date: '2024-12-09', account: 'Cash & Cash Equivalents', entity: 'Interest', memo: 'Bank interest', amount: 520, type: 'Inflow' },
  { id: 'TRX-2410', date: '2024-12-10', account: 'Accounts Receivable', entity: 'Brightlight Energy', memo: 'Partial payment', amount: 2782, type: 'Inflow' },
  { id: 'TRX-2411', date: '2024-12-11', account: 'Payroll Expense', entity: 'Contractor Payout', memo: 'Engineering', amount: -1800, type: 'Outflow' },
  { id: 'TRX-2412', date: '2024-12-12', account: 'Cash & Cash Equivalents', entity: 'ACH Transfer', memo: 'Savings', amount: -2000, type: 'Outflow' },
]

export const monthlyPerformanceSeed = [
  { month: 'Jan', revenue: 6500, expenses: 4800 },
  { month: 'Feb', revenue: 6800, expenses: 5000 },
  { month: 'Mar', revenue: 7200, expenses: 5200 },
  { month: 'Apr', revenue: 7800, expenses: 5400 },
  { month: 'May', revenue: 8200, expenses: 5600 },
  { month: 'Jun', revenue: 8600, expenses: 5800 },
  { month: 'Jul', revenue: 8900, expenses: 6000 },
  { month: 'Aug', revenue: 9100, expenses: 6100 },
  { month: 'Sep', revenue: 9400, expenses: 6200 },
  { month: 'Oct', revenue: 9600, expenses: 6300 },
  { month: 'Nov', revenue: 9800, expenses: 6400 },
  { month: 'Dec', revenue: 8700, expenses: 7800 },
]

export const customersSeed: Customer[] = [
  { id: 'CUST-001', name: 'Acme Retail Co.', email: 'ar@acmeretail.com', phone: '415-555-1033', balance: 5007.60, status: 'active' },
  { id: 'CUST-002', name: 'Lumen Hardware', email: 'billing@lumenhardware.com', phone: '503-555-2221', balance: 0, status: 'active' },
  { id: 'CUST-003', name: 'Evergreen Agency', email: 'ops@evergreen.agency', phone: '917-555-3390', balance: 5670.00, status: 'active' },
  { id: 'CUST-004', name: 'Sierra Medical', email: 'ap@sierra-med.com', phone: '303-555-1180', balance: 2568.00, status: 'active' },
  { id: 'CUST-005', name: 'Brightlight Energy', email: 'finance@brightlight.io', phone: '713-555-8040', balance: 2782.00, status: 'active' },
  { id: 'CUST-006', name: 'Northwind Publishing', email: 'payables@northwind.pub', phone: '206-555-7654', balance: 3517.50, status: 'active' },
]

export const vendorsSeed: Vendor[] = [
  { id: 'VEND-100', name: 'Bluehost', email: 'billing@bluehost.com', phone: '888-555-0192', outstanding: 980, status: 'active' },
  { id: 'VEND-101', name: 'Stripe', email: 'support@stripe.com', phone: '877-555-3030', outstanding: 0, status: 'active' },
  { id: 'VEND-102', name: 'Figma', email: 'billing@figma.com', phone: '877-555-2100', outstanding: 1200, status: 'active' },
  { id: 'VEND-103', name: 'Travel Desk', email: 'ap@traveldesk.com', phone: '800-555-5110', outstanding: 820, status: 'active' },
  { id: 'VEND-104', name: 'Office Supply Co.', email: 'orders@officesupply.co', phone: '617-555-4380', outstanding: 620, status: 'inactive' },
]

export const billsSeed: Bill[] = [
  { id: 'BILL-9001', vendor: 'Bluehost', date: '2024-11-28', dueDate: '2024-12-05', amount: 980, status: 'Open' },
  { id: 'BILL-9002', vendor: 'Figma', date: '2024-12-01', dueDate: '2024-12-08', amount: 1200, status: 'Overdue' },
  { id: 'BILL-9003', vendor: 'Travel Desk', date: '2024-12-02', dueDate: '2024-12-12', amount: 820, status: 'Open' },
  { id: 'BILL-9004', vendor: 'Office Supply Co.', date: '2024-11-15', dueDate: '2024-12-15', amount: 620, status: 'Draft' },
  { id: 'BILL-9005', vendor: 'Contractor Team', date: '2024-12-07', dueDate: '2024-12-14', amount: 6400, status: 'Paid' },
]

export const journalEntriesSeed: JournalEntry[] = [
  {
    id: 'JE-1201',
    date: '2024-12-05',
    memo: 'Accrue payroll',
    preparedBy: 'Avery Park',
    lines: [
      { account: 'Payroll Expense', debit: 4867, credit: 0 },
      { account: 'Cash & Cash Equivalents', debit: 0, credit: 4867 },
    ],
  },
  {
    id: 'JE-1202',
    date: '2024-12-07',
    memo: 'Monthly depreciation',
    preparedBy: 'Avery Park',
    lines: [
      { account: 'Depreciation Expense', debit: 2400, credit: 0 },
      { account: 'Fixed Assets, Net', debit: 0, credit: 2400 },
    ],
  },
  {
    id: 'JE-1203',
    date: '2024-12-10',
    memo: 'Adjust deferred revenue',
    preparedBy: 'Jordan Li',
    lines: [
      { account: 'Deferred Revenue', debit: 2350, credit: 0 },
      { account: 'Subscription Revenue', debit: 0, credit: 2350 },
    ],
  },
]

export const ledgerSeed: LedgerLine[] = [
  { id: 'LG-001', date: '2024-12-01', account: 'Cash & Cash Equivalents', memo: 'Stripe payout', debit: 2400, credit: 0, balance: 43200 },
  { id: 'LG-002', date: '2024-12-02', account: 'Accounts Receivable', memo: 'Invoice INV-1045 collected', debit: 0, credit: 5008, balance: 13311 },
  { id: 'LG-003', date: '2024-12-03', account: 'Payroll Expense', memo: 'Monthly payroll', debit: 4867, credit: 0, balance: 58400 },
  { id: 'LG-004', date: '2024-12-04', account: 'Accounts Payable', memo: 'Bluehost hosting', debit: 980, credit: 0, balance: 3000 },
  { id: 'LG-005', date: '2024-12-05', account: 'Deferred Revenue', memo: 'Subscription recognition', debit: 2350, credit: 0, balance: 2400 },
  { id: 'LG-006', date: '2024-12-06', account: 'Travel & Meals', memo: 'Offsite meals', debit: 820, credit: 0, balance: 1000 },
  { id: 'LG-007', date: '2024-12-07', account: 'Subscription Revenue', memo: 'Monthly billing', debit: 0, credit: 2350, balance: 28200 },
  { id: 'LG-008', date: '2024-12-08', account: 'Professional Services Revenue', memo: 'Consulting', debit: 0, credit: 3200, balance: 72400 },
  { id: 'LG-009', date: '2024-12-09', account: 'Cash & Cash Equivalents', memo: 'Bank interest', debit: 520, credit: 0, balance: 45800 },
]

export const reconciliationSeed: ReconciliationSummary = {
  bankBalance: 46820,
  ledgerBalance: 45800,
  statementDate: '2024-12-10',
  unmatchedDeposits: 1540,
  unmatchedWithdrawals: 520,
  lastMatched: 42,
}
