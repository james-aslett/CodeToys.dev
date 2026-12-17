import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomeView.vue'
import ArcadeLounge from '../views/ArcadeLoungeView.vue'
import LearnWhileUFun from '../views/LearnWhileUFunView.vue'
import GameFrame from '../components/GameFrame.vue'
import NotFound from '../views/NotFoundView.vue'
import { games, gameSrc } from '../data/games'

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
      path: '/:pathMatch(.*)*',
      component: NotFound,
    },
    ...games.map((game) => ({
      path: `/${game.path}`,
      name: game.path,
      component: GameFrame,
      props: { src: gameSrc(game), title: game.title },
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

export default router
