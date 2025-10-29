import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Products',
    component: () => import('../views/ProductList.vue'),
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('../views/CardView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
