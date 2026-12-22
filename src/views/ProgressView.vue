<template>
  <section class="page-heading">
    <div>
      <p class="eyebrow">YOUR WELLBEING <span class="eyebrow-spark">✳</span></p>
      <h1>Weight &amp; <em>progress.</em></h1>
      <p class="heading-sub">A little perspective on the progress you’re making.</p>
    </div>
    <RouterLink class="date-button" to="/diary">Today’s diary <ion-icon :icon="arrowForwardOutline" /></RouterLink>
  </section>

  <section class="history-page">
    <div class="mock-data-banner"><ion-icon :icon="informationCircleOutline" /> {{ developmentMockData.label.toUpperCase() }} · Sample values only; not personal or connected account data.</div>
    <section class="progress-stats">
      <article class="panel progress-stat">
        <span class="eyebrow">STARTING WEIGHT</span>
        <strong>{{ weight.starting.toFixed(1) }} <small>kg</small></strong>
        <span class="stat-caption">Nov 24, 2026</span>
      </article>
      <article class="panel progress-stat current">
        <span class="eyebrow">CURRENT WEIGHT</span>
        <strong>{{ weight.current.toFixed(1) }} <small>kg</small></strong>
        <span class="stat-caption">{{ weight.starting - weight.current > 0 ? '−' : '+' }}{{ Math.abs(weight.starting - weight.current).toFixed(1) }} kg since starting</span>
      </article>
      <article class="panel progress-stat">
        <span class="eyebrow">GOAL WEIGHT</span>
        <strong>{{ weight.goal.toFixed(1) }} <small>kg</small></strong>
        <span class="stat-caption">{{ Math.abs(weight.current - weight.goal).toFixed(1) }} kg to go</span>
      </article>
    </section>

    <article class="panel history-panel">
      <div class="panel-heading history-heading">
        <div><p class="eyebrow">WEIGHT TREND</p><h2>Your progress over time</h2></div>
        <span class="progress-percent">{{ progressPercent }}% <small>of the way to your goal</small></span>
      </div>
      <div class="goal-track"><span :style="{ width: `${progressPercent}%` }" /></div>
      <HistoryChart :points="weightHistory" unit="kg" :chart-label="`${developmentMockData.label} weight history in kilograms`" />
      <div class="chart-foot history-chart-foot"><span>Starting {{ weight.starting.toFixed(1) }} kg</span><span>Goal {{ weight.goal.toFixed(1) }} kg</span></div>
    </article>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { IonIcon } from '@ionic/vue'
import { arrowForwardOutline, informationCircleOutline } from 'ionicons/icons'
import HistoryChart from '../components/HistoryChart.vue'
import { developmentMockData } from '../data/mockData'

const weight = developmentMockData.weight
const weightHistory = computed(() => [...weight.history, { label: 'Dec 22', value: weight.current }])
const progressPercent = computed(() => {
  const totalChange = weight.starting - weight.goal
  if (!totalChange) return 0
  return Math.round(Math.min(Math.max((weight.starting - weight.current) / totalChange * 100, 0), 100))
})
</script>
