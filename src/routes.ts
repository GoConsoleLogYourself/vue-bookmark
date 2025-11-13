import { createRouter, createWebHistory } from "vue-router";

export const router = createRouter({
  routes: [
    {
      path: "/",
      component: () => import("./views/AuthView.vue"),
    },
    {
      path: "/main",

      component: () => import("./views/MainView.vue"),
      children: [
        {
          path: "",
          name: "main",
          component: () => import("./views/IndexView.vue"),
        },
        {
          path: ":alias",
          component: () => import("./views/CategoryView.vue"),
        },
      ],
    },
    {
      path: "/:pathMatch(.*)*",
      name: "NotFound",
      component: () => import("./views/ErrorView.vue"),
    },
  ],
  history: createWebHistory(),
});
