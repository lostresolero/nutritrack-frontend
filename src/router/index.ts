import { createRouter, createWebHistory } from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'
import DashboardView from '../views/DashboardView.vue'
import DiaryView from '../views/DiaryView.vue'
import SectionView from '../views/SectionView.vue'

export default createRouter({ history: createWebHistory(import.meta.env.BASE_URL), routes: [
  { path: '/', component: AppLayout, children: [
    { path: '', name: 'dashboard', component: DashboardView },
    { path: 'diary', name: 'diary', component: DiaryView },
    ...['progress', 'fasting', 'activity', 'sleep', 'insights', 'settings'].map(path => ({ path, name: path, component: SectionView, props: { section: path } }))
  ] }
] })
