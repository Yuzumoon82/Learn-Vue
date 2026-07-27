import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

import App from './App.vue'
// 接收index.ts暴露出来的router
import router from './router'
// 创建vue的应用实例，指定根组件是谁
const app = createApp(App)

app.use(createPinia())
app.use(ElementPlus)
// 加载路由器
app.use(router)
// Vue 应用，接管 HTML 里那个 id='app' 的 div，是整个应用的启动开关
app.mount('#app')
