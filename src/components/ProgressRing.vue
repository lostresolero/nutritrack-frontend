<template><div class="ring-wrap" :style="{ '--progress': `${progress}%`, '--ring-color': color }"><div class="ring"><slot /></div></div></template>
<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ value: number; max: number; color: string }>()
const progress = computed(() => Math.min(props.value / props.max * 100, 100))
</script>
