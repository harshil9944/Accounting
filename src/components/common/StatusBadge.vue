<template>
  <span
    :class="[
      'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
      variantClass,
    ]"
  >
    {{ status }}
  </span>
</template>

<script setup lang="ts">
import type { InvoiceStatus } from '../../types/invoice'
import { computed } from 'vue'

const props = defineProps<{
  status: InvoiceStatus | string
}>()

const variantClass = computed(() => {
  switch (props.status) {
    case 'Paid':
      return 'bg-green-50 text-success'
    case 'Sent':
      return 'bg-blue-50 text-primary'
    case 'Overdue':
      return 'bg-red-50 text-danger'
    case 'Draft':
    default:
      return 'bg-slate-100 text-muted'
  }
})
</script>
