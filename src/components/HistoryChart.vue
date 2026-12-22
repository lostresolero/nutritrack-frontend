<template>
  <div class="history-chart-wrap">
    <svg
      v-if="points.length"
      class="history-chart"
      viewBox="0 0 640 230"
      role="img"
      :aria-label="chartLabel"
      preserveAspectRatio="none"
    >
      <g v-for="tick in ticks" :key="tick.value">
        <line x1="52" x2="628" :y1="tick.y" :y2="tick.y" class="history-gridline" />
        <text x="44" :y="tick.y + 4" text-anchor="end" class="history-axis-label">
          {{ formatValue(tick.value) }}
        </text>
      </g>
      <polyline :points="linePoints" fill="none" :stroke="color" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <g v-for="(point, index) in chartPoints" :key="`${point.label}-${index}`">
        <circle :cx="point.x" :cy="point.y" r="4.5" :fill="color" class="history-point">
          <title>{{ point.label }}: {{ formatValue(point.value) }} {{ unit }}</title>
        </circle>
        <text :x="point.x" y="205" text-anchor="middle" class="history-axis-label">{{ point.label }}</text>
      </g>
    </svg>
    <p v-else class="history-empty">No historical entries are available for this period yet.</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { HistoryPoint } from '../types/nutrition'

const props = withDefaults(defineProps<{
  points: HistoryPoint[]
  unit: string
  color?: string
  chartLabel: string
}>(), {
  color: '#78977b'
})

const min = computed(() => Math.min(...props.points.map(point => point.value)))
const max = computed(() => Math.max(...props.points.map(point => point.value)))
const range = computed(() => Math.max(max.value - min.value, 1))
const chartPoints = computed(() => props.points.map((point, index) => ({
  ...point,
  x: props.points.length === 1 ? 340 : 60 + index * 560 / (props.points.length - 1),
  y: 170 - (point.value - min.value) / range.value * 130
})))
const linePoints = computed(() => chartPoints.value.map(point => `${point.x},${point.y}`).join(' '))
const ticks = computed(() => Array.from({ length: 5 }, (_, index) => {
  const value = min.value + range.value * (4 - index) / 4
  return { value, y: 40 + index * 32.5 }
}))

function formatValue(value: number) {
  return Number.isInteger(value) ? value.toLocaleString() : value.toFixed(1)
}
</script>
