import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomeView.vue'
import VueDive from '../views/VueDive.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/vue-dive',
      name: 'vue-dive',
      component: VueDive,
    },
  ],
    scrollBehavior() {
    return {
      top: 0,
      left: 0,
      behavior: 'auto',
    }
  },
})

export default router
