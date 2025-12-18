<template>
  <div class="card p-4 flex flex-col gap-3">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-xs uppercase tracking-wide text-muted">{{ label }}</p>
        <p class="text-2xl font-semibold text-ink">{{ value }}</p>
      </div>
      <slot name="icon" />
    </div>
    <p v-if="subtext" class="text-sm text-muted">{{ subtext }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  value: string
  subtext?: string
}>()
</script>
