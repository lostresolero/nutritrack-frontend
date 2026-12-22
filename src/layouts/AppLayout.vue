<template>
  <div class="app-shell">
    <aside class="sidebar">
      <a class="brand" href="/" aria-label="NutriTrack home"><span class="brand-mark"><ion-icon :icon="leafOutline" /></span><span>nutri<span class="brand-light">track</span><small>YOUR DAILY WELLBEING</small></span></a>
      <div class="nav-label">YOUR SPACE</div>
      <nav class="main-nav" aria-label="Main navigation">
        <RouterLink v-for="item in nav" :key="item.to" :to="item.to" class="nav-link"><ion-icon :icon="item.icon" /><span>{{ item.label }}</span><span v-if="item.to === '/diary'" class="nav-dot" /></RouterLink>
      </nav>
      <div class="sidebar-bottom"><div class="streak-card"><span class="streak-icon"><ion-icon :icon="flameOutline" /></span><div><strong>5 day streak</strong><small>You're building a lovely habit</small></div></div><div class="profile"><div class="avatar">S</div><div class="profile-copy"><strong>Sophie Bennett</strong><small>Free plan</small></div><ion-icon :icon="ellipsisHorizontal" class="profile-more" /></div></div>
    </aside>
    <main class="main-area"><header class="topbar"><div class="mobile-brand"><span class="brand-mark"><ion-icon :icon="leafOutline" /></span>nutri<span>track</span></div><span class="top-date">Tuesday, 22 December</span><div class="top-actions"><button class="icon-button" aria-label="Notifications"><ion-icon :icon="notificationsOutline" /><i /></button><div class="top-avatar">S</div></div></header><div class="content-wrap"><RouterView /></div></main>
    <nav class="mobile-nav" aria-label="Mobile navigation"><RouterLink v-for="item in mobileNav" :key="item.to" :to="item.to" :aria-label="item.label"><ion-icon :icon="item.icon" /><span>{{ item.label }}</span></RouterLink></nav>
  </div>
</template>
<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { IonIcon } from '@ionic/vue'
import { leafOutline, gridOutline, restaurantOutline, scaleOutline, timerOutline, footstepsOutline, moonOutline, sparklesOutline, settingsOutline, flameOutline, ellipsisHorizontal, notificationsOutline, wineOutline } from 'ionicons/icons'
const nav = [{ label: 'Dashboard', to: '/', icon: gridOutline }, { label: 'Food diary', to: '/diary', icon: restaurantOutline }, { label: 'Alcohol', to: '/alcohol', icon: wineOutline }, { label: 'Weight & progress', to: '/progress', icon: scaleOutline }, { label: 'Fasting', to: '/fasting', icon: timerOutline }, { label: 'Activity & steps', to: '/activity', icon: footstepsOutline }, { label: 'Sleep', to: '/sleep', icon: moonOutline }, { label: 'Insights', to: '/insights', icon: sparklesOutline }, { label: 'Settings', to: '/settings', icon: settingsOutline }]
const mobileNav = nav.filter(item => ['/', '/diary', '/alcohol', '/progress', '/insights'].includes(item.to))
</script>
