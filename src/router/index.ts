import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../views/HomeView.vue";
import VueDive from "../views/VueDiveView.vue";
import VueArcade from "../views/VueArcadeView.vue";


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomePage,
    },
    {
      path: "/vue-dive",
      name: "vue-dive",
      component: VueDive,
    },
    {
      path: "/vue-arcade",
      name: "vue-arcade",
      component: VueArcade,
    },
  ],
  scrollBehavior() {
    return {
      top: 0,
      left: 0,
      behavior: "auto",
    };
  },
});

export default router;
