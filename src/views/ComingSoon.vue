<template>
  <div class="flex flex-col items-center justify-center min-h-[60vh] text-center gap-4">
    <span class="px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary uppercase">Coming soon</span>
    <h1 class="text-3xl font-semibold text-ink">{{ title }}</h1>
    <p class="text-muted max-w-xl">{{ description || 'This area is in progress. Check back soon.' }}</p>
    <div class="flex items-center gap-3 mt-2">
      <RouterLink to="/" class="btn btn-secondary">Back to Dashboard</RouterLink>
      <RouterLink to="/reports" class="btn btn-primary">View Reports</RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{
  title: string
  description?: string
}>()
</script>
