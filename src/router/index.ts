import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '',
    component: () => import('../vuextest/wenjian.vue')
  },
   {
    path: '/index',
    component: () => import('../vuextest/index.vue')
  },{
    path: '/vueapi',
    component: () => import('../vuextest/vueapi.vue')
  },
    {
    path: '/Array',
    component: () => import('../vuextest/Array.vue')
  },
  {
    path: '/obj',
    component: () => import('../vuextest/obj.vue')
  },
  {
    path: '/father',
    component: () => import('../pages/father.vue')
  },
  {
    path: '/upload',
    component: () => import('../pages/upload.vue')
  }
  // ... 其他路由配置
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router 