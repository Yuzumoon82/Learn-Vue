import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Date720View from '../views/Date720View.vue'
import UserDetail from '../views/UserDetail.vue'
import RouterDemo from '@/views/RouterDemo.vue'
import ElementPlusDemo from '@/views/ElementPlusDemo.vue'
// 创建路由器
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // 配置路由规则
  routes: [
    {
      path: '/home',
      name: 'home',
      // component 就是告诉 Vue Router "匹配到这个路径时，把哪个 .vue 文件的内容放到 <router-view /> 里"。
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/Date720View',
      name: 'Date720View',
      component: Date720View,
    },

    //  ⬇️ 以下是新增的路由学习 Demo 路由
    //  动态路由：:id 是占位符，匹配任意值
    {
      path: '/user/:id',
      name: 'user-detail',
      component: UserDetail,
    },
    //  嵌套路由：children 里的组件渲染在父组件的 <router-view> 里
    {
      path: '/user-list',
      component: () => import('../views/UserList.vue'),
      children: [
        {
          path: ':id',
          name: 'user-list-detail',
          component: UserDetail,
        },
      ],
    },
    //  Pinia 状态管理学习 Demo 页面
    {
      path: '/pinia-demo',
      name: 'pinia-demo',
      component: () => import('../views/PiniaDemo.vue'),
    },
    //  Element Plus 组件库学习 Demo 页面
    {
      path: '/element-plus-demo',
      name: 'element-plus-demo',
      component: ElementPlusDemo,
    },
    //  路由学习汇总 Demo 页面
    {
      path: '/router-demo',
      name: 'router-demo',
      component:RouterDemo,
    },
  ],
})
// 把造好的路由实例公开出去，谁需要谁来拿
export default router
