<template>
  <section class="page-heading">
    <div>
      <p class="eyebrow">YOUR NUTRITION <span class="eyebrow-spark">✳</span></p>
      <h1>Nutrition <em>history.</em></h1>
      <p class="heading-sub">Look back at the patterns in your nourishment.</p>
    </div>
    <RouterLink class="date-button" to="/diary">Today’s diary <ion-icon :icon="arrowForwardOutline" /></RouterLink>
  </section>

  <section class="history-page">
    <div class="mock-data-banner"><ion-icon :icon="informationCircleOutline" /> {{ developmentMockData.label.toUpperCase() }} · Sample history only; today’s nutrition is separate in Food Diary.</div>
    <section class="nutrition-history-metrics">
      <article v-for="item in summaryMetrics" :key="item.key" class="panel nutrition-history-metric">
        <span class="eyebrow">{{ item.label }}</span>
        <strong>{{ formatValue(item.average) }} <small>{{ item.unit }} avg</small></strong>
      </article>
    </section>

    <article class="panel history-panel">
      <div class="history-controls">
        <div class="history-periods" role="group" aria-label="History period">
          <button v-for="period in periods" :key="period.key" :class="{ active: selectedPeriod === period.key }" :aria-pressed="selectedPeriod === period.key" @click="selectedPeriod = period.key">{{ period.label }}</button>
        </div>
        <div class="history-metrics" role="group" aria-label="Nutrition metric">
          <button v-for="metric in metrics" :key="metric.key" :class="{ active: selectedMetric === metric.key }" :aria-pressed="selectedMetric === metric.key" @click="selectedMetric = metric.key">{{ metric.label }}</button>
        </div>
      </div>
      <div class="panel-heading history-heading">
        <div><p class="eyebrow">{{ selectedPeriodLabel }} VIEW</p><h2>{{ selectedMetricLabel }}</h2></div>
        <span class="progress-percent">{{ formatValue(periodAverage) }} <small>{{ selectedMetricUnit }} average</small></span>
      </div>
      <HistoryChart :points="chartPoints" :unit="selectedMetricUnit" :color="selectedMetricColor" :chart-label="`${selectedPeriodLabel} ${developmentMockData.label.toLowerCase()} ${selectedMetricLabel.toLowerCase()} history`" />
      <div class="chart-foot history-chart-foot"><span>Previous periods only</span><span>Today is tracked separately</span></div>
    </article>
  </section>
  <ConsumptionInsights />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { IonIcon } from '@ionic/vue'
import { arrowForwardOutline, informationCircleOutline } from 'ionicons/icons'
import HistoryChart from '../components/HistoryChart.vue'
import ConsumptionInsights from '../components/ConsumptionInsights.vue'
import { developmentMockData } from '../data/mockData'

type PeriodKey = 'daily' | 'weekly' | 'monthly'
type MetricKey = 'calories' | 'protein' | 'carbs' | 'fat' | 'fibre'

const periods: { key: PeriodKey; label: string }[] = [
  { key: 'daily', label: 'Daily' },
  { key: 'weekly', label: 'Weekly' },
  { key: 'monthly', label: 'Monthly' }
]
const metrics: { key: MetricKey; label: string; unit: string; color: string }[] = [
  { key: 'calories', label: 'Calories', unit: 'kcal', color: '#78977b' },
  { key: 'protein', label: 'Protein', unit: 'g', color: '#78977b' },
  { key: 'carbs', label: 'Carbohydrates', unit: 'g', color: '#d8a56a' },
  { key: 'fat', label: 'Fat', unit: 'g', color: '#92a6b0' },
  { key: 'fibre', label: 'Fibre', unit: 'g', color: '#a3ad81' }
]
const selectedPeriod = ref<PeriodKey>('daily')
const selectedMetric = ref<MetricKey>('calories')
const history = developmentMockData.nutritionHistory
const entries = computed(() => history[selectedPeriod.value])
const selectedMetricConfig = computed(() => metrics.find(metric => metric.key === selectedMetric.value)!)
const selectedPeriodLabel = computed(() => periods.find(period => period.key === selectedPeriod.value)!.label)
const selectedMetricLabel = computed(() => selectedMetricConfig.value.label)
const selectedMetricUnit = computed(() => selectedMetricConfig.value.unit)
const selectedMetricColor = computed(() => selectedMetricConfig.value.color)
const chartPoints = computed(() => entries.value.map(entry => ({ label: entry.label, value: entry[selectedMetric.value] })))
const periodAverage = computed(() => chartPoints.value.length
  ? chartPoints.value.reduce((sum, point) => sum + point.value, 0) / chartPoints.value.length
  : 0)
const summaryMetrics = computed(() => metrics.map(metric => ({
  ...metric,
  average: entries.value.reduce((sum, entry) => sum + entry[metric.key], 0) / entries.value.length
})))

function formatValue(value: number) {
  return metricIsWholeNumber(value) ? Math.round(value).toLocaleString() : value.toFixed(1)
}

function metricIsWholeNumber(value: number) {
  return Number.isInteger(value)
}
</script>
