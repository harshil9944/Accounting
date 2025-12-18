<template>
  <div class="card overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full min-w-[720px]">
        <thead>
          <tr class="bg-surface">
            <th
              v-for="column in columns"
              :key="column.key"
              :class="[
                'px-4 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wide',
                column.align === 'right' ? 'text-right' : column.align === 'center' ? 'text-center' : 'text-left',
              ]"
            >
              {{ column.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <template v-if="loading">
            <tr v-for="index in 6" :key="`loading-${index}`" class="border-t border-border">
              <td :colspan="columns.length" class="px-4 py-3">
                <div class="animate-pulse h-3 bg-surface rounded w-2/3"></div>
              </td>
            </tr>
          </template>
          <template v-else-if="!rows.length">
            <tr class="border-t border-border">
              <td :colspan="columns.length" class="px-4 py-6 text-center text-muted text-sm">
                {{ emptyMessage }}
              </td>
            </tr>
          </template>
          <template v-else>
            <tr v-for="(row, index) in rows" :key="row.id ?? index" class="border-t border-border hover:bg-surface/80">
              <td
                v-for="column in columns"
                :key="column.key"
                :class="[
                  'px-4 py-3 text-sm text-ink whitespace-nowrap',
                  column.align === 'right' ? 'text-right' : column.align === 'center' ? 'text-center' : 'text-left',
                ]"
              >
                <slot :name="`cell-${column.key}`" :row="row">
                  {{ row[column.key] }}
                </slot>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
    <div v-if="$slots.footer" class="border-t border-border bg-surface px-4 py-3 text-sm text-muted">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
interface Column {
  key: string
  label: string
  align?: 'left' | 'center' | 'right'
}

defineProps<{
  columns: Column[]
  rows: any[]
  loading?: boolean
  emptyMessage?: string
}>()
</script>
