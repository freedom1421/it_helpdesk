import { createRouter, createWebHistory } from "vue-router";

import Login from "../views/login.vue";
import Dashboard from "../views/dashboard.vue";
import Ticket from "../views/ticket.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      redirect: "/login",
    },
    {
      path: "/login",
      component: Login,
    },
    {
      path: "/dashboard",
      component: Dashboard,
    },
    {
      path: "/ticket",
      component: Ticket,
    },
  ],
});

export default router;
