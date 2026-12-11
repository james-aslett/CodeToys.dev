import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomeView.vue'
import VueDive from '../views/VueDiveView.vue'
import VuetingRange from '../views/VuetingRangeView.vue'
import YappyNerd from '../views/YappyNerdView.vue'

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
    {
      path: '/vueting-range',
      name: 'vueting-range',
      component: VuetingRange,
    },
    {
      path: '/yappy-nerd',
      name: 'yappy-nerd',
      component: YappyNerd,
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
