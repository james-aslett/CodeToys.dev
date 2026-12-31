import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomeView.vue'
import ArcadeLounge from '../views/ArcadeLoungeView.vue'
import LearnWhileUFun from '../views/LearnWhileUFunView.vue'
import GameFrame from '../components/GameFrame.vue'
import NotFound from '../views/NotFoundView.vue'
import { games, gameSrc } from '../data/games'

const SITE_NAME = 'CodeToys.dev'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
  }
}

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
      meta: { title: 'Arcade Lounge' },
    },
    {
      path: '/learn-while-u-fun',
      name: 'learn-while-u-fun',
      component: LearnWhileUFun,
      meta: { title: 'Learn While-U-Fun' },
    },
    {
      path: '/sync',
      name: 'sync',
      component: () => import('../views/SyncView.vue'),
      meta: { title: 'Sync scores' },
    },
    {
      path: '/:pathMatch(.*)*',
      component: NotFound,
      meta: { title: 'Page not found' },
    },
    ...games.map((game) => ({
      path: `/${game.path}`,
      name: game.path,
      component: game.view ?? GameFrame,
      props: game.view ? false : { src: gameSrc(game), title: game.title, path: game.path },
      meta: { title: game.title },
    })),
  ],
  scrollBehavior() {
    return {
      top: 0,
      left: 0,
      behavior: 'auto',
    }
  },
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} | ${SITE_NAME}` : SITE_NAME
})

export default router
