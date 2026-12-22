<template>
  <div class="ring-wrap" :style="{ '--ring-color': color }">
    <svg class="ring-chart" viewBox="0 0 120 120" aria-hidden="true">
      <circle class="ring-track" cx="60" cy="60" r="52" />
      <circle
        class="ring-progress"
        cx="60"
        cy="60"
        r="52"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="dashOffset"
      />
    </svg>
    <div class="ring"><slot /></div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ value: number; max: number; color: string }>()
const circumference = 2 * Math.PI * 52
const progress = computed(() => Math.min(props.value / props.max * 100, 100))
const dashOffset = computed(() => circumference * (1 - progress.value / 100))
</script>
