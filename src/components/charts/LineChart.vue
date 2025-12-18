<template>
  <div class="card p-5">
    <div class="flex items-center justify-between mb-4">
      <div>
        <p class="text-sm text-muted">Revenue vs Expenses</p>
        <p class="text-lg font-semibold text-ink">Last 12 months</p>
      </div>
      <div class="flex items-center gap-3 text-xs text-muted">
        <span class="inline-flex items-center gap-1">
          <span class="h-2.5 w-2.5 rounded-full bg-primary"></span> Revenue
        </span>
        <span class="inline-flex items-center gap-1">
          <span class="h-2.5 w-2.5 rounded-full bg-warning"></span> Expenses
        </span>
      </div>
    </div>
    <svg viewBox="0 0 640 280" class="w-full">
      <defs>
        <linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="#2563eb" stop-opacity="0.35" />
          <stop offset="100%" stop-color="#2563eb" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="expenseFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.28" />
          <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g transform="translate(16,16)">
        <line
          v-for="(tick, index) in 4"
          :key="index"
          :x1="0"
          :x2="608"
          :y1="index * 64"
          :y2="index * 64"
          class="stroke-slate-200"
          stroke-width="1"
        />
        <path :d="revenueArea" fill="url(#revenueFill)" />
        <path :d="expenseArea" fill="url(#expenseFill)" />
        <path :d="revenuePath" stroke="#2563eb" stroke-width="3" fill="none" stroke-linecap="round" />
        <path :d="expensePath" stroke="#f59e0b" stroke-width="3" fill="none" stroke-linecap="round" />
        <g v-for="(point, index) in points" :key="index">
          <circle :cx="point.x" :cy="point.revenueY" r="4" fill="#2563eb" />
          <circle :cx="point.x" :cy="point.expenseY" r="4" fill="#f59e0b" />
          <text :x="point.x" y="232" class="text-[11px] fill-muted" text-anchor="middle">{{ point.label }}</text>
        </g>
      </g>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type ChartPoint = {
  month: string
  revenue: number
  expenses: number
}

const props = defineProps<{
  data: ChartPoint[]
}>()

const chartWidth = 608
const chartHeight = 208
const revenueMax = computed(() => Math.max(...props.data.map((item) => item.revenue)))
const expenseMax = computed(() => Math.max(...props.data.map((item) => item.expenses)))
const maxValue = computed(() => Math.max(revenueMax.value, expenseMax.value, 1))

const points = computed(() => {
  const step = props.data.length > 1 ? chartWidth / (props.data.length - 1) : chartWidth
  return props.data.map((item, index) => {
    const x = index * step
    const revenueY = chartHeight - (item.revenue / maxValue.value) * chartHeight
    const expenseY = chartHeight - (item.expenses / maxValue.value) * chartHeight
    return { x, revenueY, expenseY, label: item.month }
  })
})

const revenuePath = computed(() =>
  points.value.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.revenueY}`).join(' '),
)
const expensePath = computed(() =>
  points.value.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.expenseY}`).join(' '),
)

const revenueArea = computed(() => {
  const line = revenuePath.value
  const lastPoint = points.value[points.value.length - 1]
  return `${line} L ${lastPoint?.x ?? 0} ${chartHeight} L 0 ${chartHeight} Z`
})

const expenseArea = computed(() => {
  const line = expensePath.value
  const lastPoint = points.value[points.value.length - 1]
  return `${line} L ${lastPoint?.x ?? 0} ${chartHeight} L 0 ${chartHeight} Z`
})
</script>
