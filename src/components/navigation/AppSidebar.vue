<template>
  <aside
    :class="[
      'bg-white border-r border-border min-h-screen sticky top-0 flex flex-col shadow-sm transition-all duration-200',
      collapsed ? 'w-20' : 'w-64',
    ]"
  >
    <div class="flex items-center justify-between h-16 px-4 border-b border-border/80">
      <div class="flex items-center gap-2">
        <div class="h-10 w-10 rounded-lg bg-primary text-white font-semibold grid place-items-center">AL</div>
        <div v-if="!collapsed" class="leading-tight">
          <p class="text-xs text-muted">Accounting</p>
          <p class="font-semibold text-ink">Ledger UI</p>
        </div>
      </div>
      <button class="btn btn-ghost p-2" @click="collapsed = !collapsed">
        <component :is="collapsed ? Bars3Icon : ChevronLeftIcon" class="h-5 w-5" />
      </button>
    </div>

    <nav class="flex-1 overflow-y-auto px-2 py-4">
      <div v-for="section in sections" :key="section.label" class="mb-4">
        <p v-if="!collapsed" class="px-2 text-[11px] uppercase tracking-wide text-muted/80 mb-2">
          {{ section.label }}
        </p>
        <ul class="space-y-1">
          <li v-for="link in section.links" :key="link.label">
            <RouterLink
              :to="link.to"
              :class="[
                'flex items-center gap-3 px-2 py-2 rounded-lg text-sm transition-colors',
                isActive(link.to) ? 'bg-primary/10 text-primary font-semibold' : 'text-ink hover:bg-surface',
                collapsed ? 'justify-center' : '',
              ]"
            >
              <component :is="link.icon" class="h-5 w-5 shrink-0" />
              <span v-if="!collapsed">{{ link.label }}</span>
            </RouterLink>
          </li>
        </ul>
      </div>
    </nav>

    <div class="px-4 py-3 border-t border-border/80">
      <RouterLink
        to="/settings"
        class="flex items-center gap-3 rounded-lg px-3 py-2 bg-surface text-sm text-muted hover:text-ink"
        :class="[collapsed ? 'justify-center' : '']"
      >
        <Cog6ToothIcon class="h-5 w-5" />
        <span v-if="!collapsed">Settings</span>
      </RouterLink>
    </div>
  </aside>
</template>

<script setup lang="ts">
import {
  ArrowTrendingUpIcon,
  BanknotesIcon,
  Bars3Icon,
  BookOpenIcon,
  ChartPieIcon,
  ChatBubbleLeftRightIcon,
  ChevronLeftIcon,
  Cog6ToothIcon,
  DocumentTextIcon,
  HomeIcon,
  RectangleStackIcon,
  UsersIcon,
} from '@heroicons/vue/24/outline'
import { RouterLink, useRoute } from 'vue-router'
import { ref } from 'vue'

const collapsed = ref(false)
const route = useRoute()

const sections = [
  {
    label: 'Overview',
    links: [{ label: 'Dashboard', to: '/', icon: HomeIcon }],
  },
  {
    label: 'Sales',
    links: [
      { label: 'Invoices', to: '/invoices', icon: DocumentTextIcon },
      { label: 'Customers', to: '/customers', icon: UsersIcon },
    ],
  },
  {
    label: 'Purchases',
    links: [
      { label: 'Bills', to: '/bills', icon: RectangleStackIcon },
      { label: 'Vendors', to: '/vendors', icon: ChatBubbleLeftRightIcon },
    ],
  },
  {
    label: 'Banking',
    links: [
      { label: 'Transactions', to: '/transactions', icon: BanknotesIcon },
      { label: 'Reconciliation', to: '/reconciliation', icon: ChartPieIcon },
    ],
  },
  {
    label: 'Accounting',
    links: [
      { label: 'Chart of Accounts', to: '/accounts', icon: BookOpenIcon },
      { label: 'Journal Entries', to: '/journal', icon: ArrowTrendingUpIcon },
      { label: 'General Ledger', to: '/ledger', icon: RectangleStackIcon },
    ],
  },
  {
    label: 'Reports',
    links: [
      { label: 'Profit & Loss', to: '/reports', icon: ChartPieIcon },
      { label: 'Balance Sheet', to: '/reports', icon: ArrowTrendingUpIcon },
    ],
  },
]

const isActive = (path: string) => route.path === path || route.path.startsWith(`${path}/`)
</script>
