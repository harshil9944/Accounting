<template>
  <div class="fixed top-4 right-4 z-40 space-y-2 w-80">
    <div
      v-for="toast in notifications.toasts"
      :key="toast.id"
      :class="[
        'rounded-xl shadow-soft border px-4 py-3 text-sm flex items-start gap-3 backdrop-blur-sm',
        variantClass(toast.type),
      ]"
    >
      <span class="mt-0.5 text-lg leading-none">•</span>
      <div class="flex-1">
        <p class="text-ink">{{ toast.message }}</p>
      </div>
      <button class="text-muted hover:text-ink" @click="notifications.dismiss(toast.id)">×</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useNotificationsStore } from '../../stores/notifications'

const notifications = useNotificationsStore()

const variantClass = (type: string) => {
  switch (type) {
    case 'success':
      return 'bg-green-50/90 border-green-100'
    case 'warning':
      return 'bg-amber-50/90 border-amber-100'
    case 'danger':
      return 'bg-red-50/90 border-red-100'
    default:
      return 'bg-white/90 border-border'
  }
}
</script>
