<template>
  <div
    v-if="open"
    class="fixed inset-0 z-30 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4"
    @click.self="emit('close')"
  >
    <div class="bg-white rounded-2xl shadow-2xl border border-border w-full max-w-xl overflow-hidden">
      <div class="flex items-center justify-between px-6 py-4 border-b border-border">
        <h3 class="text-lg font-semibold text-ink">{{ title }}</h3>
        <button class="text-muted hover:text-ink" @click="emit('close')">&times;</button>
      </div>
      <div class="p-6">
        <slot />
      </div>
      <div class="flex justify-end gap-2 px-6 py-4 bg-surface border-t border-border">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  open: boolean
  title: string
}>()

const emit = defineEmits<{
  (event: 'close'): void
}>()
</script>
