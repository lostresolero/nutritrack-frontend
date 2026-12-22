<template>
  <section class="consumption-insights"><div class="consumption-insights-title"><div><p class="eyebrow">BEVERAGE & ALCOHOL HISTORY</p><h2>More of the picture</h2><p>Development sample history alongside today’s logged entries.</p></div><RouterLink to="/alcohol" class="text-link">Alcohol overview <ion-icon :icon="arrowForwardOutline" /></RouterLink></div>
    <div class="consumption-insight-grid"><article class="panel consumption-insight-panel"><div class="panel-heading"><div><p class="eyebrow">BEVERAGES</p><h3>Daily patterns</h3></div><div class="history-metrics insight-metric-switch" role="group" aria-label="Beverage history metric"><button v-for="metric in beverageMetrics" :key="metric.key" :class="{ active: selectedBeverage === metric.key }" :aria-pressed="selectedBeverage === metric.key" @click="selectedBeverage = metric.key">{{ metric.label }}</button></div></div><p class="insight-current">Today <strong>{{ currentBeverageValue }} {{ beverageUnit }}</strong><span>7-day average {{ beverageAverage }} {{ beverageUnit }}</span></p><div class="insight-bars"><div v-for="(day, index) in beverageHistory" :key="day.label" class="insight-bar-column"><div class="insight-bar-rail"><div class="insight-bar-fill" :class="{ current: index === beverageHistory.length - 1 }" :style="{ height: `${Math.max(day[selectedBeverage] / beverageMaximum * 100, day[selectedBeverage] ? 3 : 0)}%` }" /></div><small>{{ day.label }}</small></div></div><small class="insight-footnote">{{ selectedBeverage === 'totalMl' ? 'Volume includes water and other non-alcoholic drinks.' : selectedBeverage === 'waterMl' ? 'Water volume includes logged water entries.' : 'Caffeine totals combine drinks logged by category and ingredients.' }}</small></article>
      <article class="panel consumption-insight-panel alcohol-insight-panel"><div class="panel-heading"><div><p class="eyebrow">ALCOHOL</p><h3>Units over time</h3></div><span class="history-sample-tag">DEVELOPMENT SAMPLE</span></div><p class="insight-current">Today <strong>{{ round(alcoholUnits, 2) }} units</strong><span>Today’s estimated calories {{ alcoholCalories }} kcal</span></p><div class="insight-bars"><div v-for="(day, index) in alcoholHistory" :key="day.label" class="insight-bar-column"><div class="insight-bar-rail"><div class="insight-bar-fill alcohol-fill" :class="{ current: index === alcoholHistory.length - 1 }" :style="{ height: `${day.units ? Math.max(day.units / alcoholMaximum * 100, 3) : 0}%` }" /></div><small>{{ day.label }}</small></div></div><small class="insight-footnote">This chart shows UK units. Calorie contributions are detailed in Alcohol overview.</small></article></div>
    <p class="insight-context-note"><ion-icon :icon="informationCircleOutline" /><span>With more history, you’ll be able to compare beverage and alcohol records with sleep, nutrition and weight. Patterns can show associations; they don’t establish cause and effect.</span></p>
  </section>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { IonIcon } from '@ionic/vue'
import { arrowForwardOutline, informationCircleOutline } from 'ionicons/icons'
import { useNutritionStore } from '../stores/nutrition'
import { round } from '../utils/alcohol'

const nutrition = useNutritionStore()
const { weeklyBeverageHistory, weeklyAlcoholHistory, todayBeverages, waterMl, alcoholUnits, alcoholCalories } = storeToRefs(nutrition)
const beverageMetrics = [{ key: 'totalMl', label: 'Total' }, { key: 'waterMl', label: 'Water' }, { key: 'caffeineMg', label: 'Caffeine' }] as const
type BeverageMetric = typeof beverageMetrics[number]['key']
const selectedBeverage = ref<BeverageMetric>('totalMl')
const beverageHistory = computed(() => weeklyBeverageHistory.value)
const alcoholHistory = computed(() => weeklyAlcoholHistory.value)
const currentBeverageValue = computed(() => selectedBeverage.value === 'waterMl' ? waterMl.value : selectedBeverage.value === 'caffeineMg' ? todayBeverages.value.reduce((sum, item) => sum + item.caffeineMg, 0) : todayBeverages.value.reduce((sum, item) => sum + item.volumeMl, 0))
const beverageUnit = computed(() => selectedBeverage.value === 'caffeineMg' ? 'mg' : 'ml')
const beverageAverage = computed(() => Math.round(beverageHistory.value.reduce((sum, day) => sum + day[selectedBeverage.value], 0) / beverageHistory.value.length))
const beverageMaximum = computed(() => Math.max(selectedBeverage.value === 'caffeineMg' ? 350 : 2500, ...beverageHistory.value.map(day => day[selectedBeverage.value])))
const alcoholMaximum = computed(() => Math.max(4, ...alcoholHistory.value.map(day => day.units)))
</script>
