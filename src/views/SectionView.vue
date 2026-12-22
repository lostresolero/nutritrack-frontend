<template><section class="section-page"><span class="section-icon"><ion-icon :icon="icon" /></span><p class="eyebrow">YOUR WELLBEING</p><h1>{{ title }}.</h1><p class="heading-sub">This space is ready for your {{ title.toLowerCase() }} journey. Data and goals will appear here as you build your NutriTrack routine.</p><RouterLink to="/" class="text-link">Back to your dashboard <ion-icon :icon="arrowForwardOutline" /></RouterLink><p class="mock-note">Mock data · No backend connection configured</p></section></template>
<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { IonIcon } from '@ionic/vue'
import { barbellOutline, timerOutline, footstepsOutline, moonOutline, sparklesOutline, settingsOutline, arrowForwardOutline } from 'ionicons/icons'

const props = defineProps<{ section: string }>()
const titles: Record<string, string> = { progress: 'Weight & progress', fasting: 'Fasting', activity: 'Activity & steps', sleep: 'Sleep', insights: 'Insights & recommendations', settings: 'Settings' }
const icons: Record<string, typeof moonOutline> = { progress: barbellOutline, fasting: timerOutline, activity: footstepsOutline, sleep: moonOutline, insights: sparklesOutline, settings: settingsOutline }
const title = computed(() => titles[props.section] || 'Your wellbeing')
const icon = computed(() => icons[props.section] || sparklesOutline)
</script>
