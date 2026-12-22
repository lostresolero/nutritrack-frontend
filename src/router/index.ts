import { createRouter, createWebHistory } from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'
import DashboardView from '../views/DashboardView.vue'
import DiaryView from '../views/DiaryView.vue'
import ProgressView from '../views/ProgressView.vue'
import NutritionHistoryView from '../views/NutritionHistoryView.vue'
import SectionView from '../views/SectionView.vue'
import AlcoholView from '../views/AlcoholView.vue'

export default createRouter({ history: createWebHistory(import.meta.env.BASE_URL), routes: [
  { path: '/', component: AppLayout, children: [
    { path: '', name: 'dashboard', component: DashboardView },
    { path: 'diary', name: 'diary', component: DiaryView },
    { path: 'alcohol', name: 'alcohol', component: AlcoholView },
    { path: 'progress', name: 'progress', component: ProgressView },
    { path: 'insights', name: 'insights', component: NutritionHistoryView },
    ...['fasting', 'activity', 'sleep', 'settings'].map(path => ({ path, name: path, component: SectionView, props: { section: path } }))
  ] }
] })
