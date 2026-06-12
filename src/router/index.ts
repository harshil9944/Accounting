import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('../views/Dashboard.vue'),
  },
  {
    path: '/invoices',
    name: 'invoices',
    component: () => import('../views/Invoices.vue'),
  },
  {
    path: '/invoices/new',
    name: 'invoice-new',
    component: () => import('../views/InvoiceForm.vue'),
    props: { mode: 'create' },
  },
  {
    path: '/invoices/:id/edit',
    name: 'invoice-edit',
    component: () => import('../views/InvoiceForm.vue'),
    props: (route) => ({ id: route.params.id, mode: 'edit' }),
  },
  {
    path: '/accounts',
    name: 'accounts',
    component: () => import('../views/ChartOfAccounts.vue'),
  },
  {
    path: '/reports',
    name: 'reports',
    component: () => import('../views/Reports.vue'),
  },
  {
    path: '/customers',
    name: 'customers',
    component: () => import('../views/Customers.vue'),
  },
  {
    path: '/bills',
    name: 'bills',
    component: () => import('../views/Bills.vue'),
  },
  {
    path: '/vendors',
    name: 'vendors',
    component: () => import('../views/Vendors.vue'),
  },
  {
    path: '/transactions',
    name: 'transactions',
    component: () => import('../views/Transactions.vue'),
  },
  {
    path: '/reconciliation',
    name: 'reconciliation',
    component: () => import('../views/Reconciliation.vue'),
  },
  {
    path: '/journal',
    name: 'journal',
    component: () => import('../views/JournalEntries.vue'),
  },
  {
    path: '/ledger',
    name: 'ledger',
    component: () => import('../views/Ledger.vue'),
  },
  {
    path: '/settings',
    name: 'settings',
    component: () => import('../views/Settings.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
