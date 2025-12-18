<template>
  <div class="min-h-screen bg-surface text-ink flex">
    <AppSidebar />
    <div class="flex-1 flex flex-col min-h-screen">
      <TopBar />
      <main class="flex-1 px-6 py-6">
        <slot />
      </main>
      <ToastStack />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import AppSidebar from '../components/navigation/AppSidebar.vue'
import TopBar from '../components/navigation/TopBar.vue'
import ToastStack from '../components/common/ToastStack.vue'
import { useAccountsStore } from '../stores/accounts'
import { useInvoiceStore } from '../stores/invoices'

const invoiceStore = useInvoiceStore()
const accountStore = useAccountsStore()

onMounted(() => {
  if (!invoiceStore.invoices.length) {
    invoiceStore.fetchInvoices()
  }
  if (!accountStore.accounts.length) {
    accountStore.load()
  }
})
</script>
