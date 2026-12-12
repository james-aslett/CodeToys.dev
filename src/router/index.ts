import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomeView.vue'
import VueDive from '../views/VueDiveView.vue'
import VuetingRange from '../views/VuetingRangeView.vue'
import YappyNerd from '../views/YappyNerdView.vue'
import Baguettris from '../views/BaguettrisView.vue'
import SoleDestroying from '../views/SoleDestroyingView.vue'
import ArcadeLounge from '../views/ArcadeLoungeView.vue'
import LearnWhileUFun from '../views/LearnWhileUFunView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/arcade-lounge',
      name: 'arcade-lounge',
      component: ArcadeLounge,
    },
    {
      path: '/learn-while-u-fun',
      name: 'learn-while-u-fun',
      component: LearnWhileUFun,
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
    {
      path: '/baguettris',
      name: 'baguettris',
      component: Baguettris,
    },
    {
      path: '/sole-destroying',
      name: 'sole-destroying',
      component: SoleDestroying,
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
