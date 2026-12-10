import { createRouter, createWebHistory } from 'vue-router';

export const routes = [
  { path: '/', redirect: '/posts' },
  { path: '/posts', component: () => import('@/pages/PostsList.vue') },
  { path: '/posts/new', component: () => import('@/pages/PostCreate.vue') },
  { path: '/posts/:id', component: () => import('@/pages/PostView.vue') },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
