import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

import RoutePlaceholderView from '../views/RoutePlaceholderView.vue';
import { isAuthenticated } from '../stores/auth-session';

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/warehouses' },
  {
    path: '/login',
    name: 'login',
    component: RoutePlaceholderView,
    meta: {
      title: 'Login',
      requiresAuth: false,
      description: 'Shared route placeholder. UI implementation belongs to US1.',
    },
  },
  {
    path: '/warehouses',
    name: 'warehouses',
    component: RoutePlaceholderView,
    meta: {
      title: 'Warehouses',
      requiresAuth: true,
      description: 'Shared protected route placeholder. UI implementation belongs to US2.',
    },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    return { path: '/login', query: { redirect: to.fullPath } };
  }

  if (to.path === '/login' && isAuthenticated()) {
    return '/warehouses';
  }

  return true;
});

export default router;
