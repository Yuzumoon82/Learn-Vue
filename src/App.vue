<template>
  <div>
    <FullMoonInfo ref="fullmoon"></FullMoonInfo>

    <button @click="shows">查看薪水信息</button>

    <!--  往组件里面传值 msg age  -->
    <Date720View msg="hello" age="17"></Date720View>

    <!--  claude code写的demo  -->
    <hr style="margin: 30px 0" />
    <h2 style="text-align: center">📚 下面是 Demo：ref + defineExpose 详解</h2>
    <RefDemoParent />
    <!--  ⬇️ 以下是新增：路由学习 Demo 区域              -->
    <hr class="router-demo-divider" />
    <h2 class="router-demo-title">🚦 下面是路由学习 Demo</h2>

    <!-- 导航栏 -->
    <nav class="router-demo-nav">
      <router-link to="/user-list">📋 嵌套路由 Demo</router-link>
      <router-link to="/router-demo">🎓 路由学习页（重点看这个！）</router-link>
      <router-link to="/pinia-demo">🍍 Pinia 状态管理 Demo</router-link>
      <router-link to="/element-plus-demo">🎨 Element Plus 组件库 Demo</router-link>
    </nav>

    <router-view />
  </div>
</template>

<script setup lang="ts">
import FullMoonInfo from '@/Salary.vue'
import { ref } from 'vue'
import Date720View from '@/views/Date720View.vue'
import RefDemoParent from '@/components/RefDemoParent.vue'
let fullmoon = ref()
function shows() {
  console.log(fullmoon)
  console.log(fullmoon.value)
  console.log(fullmoon.value.salary)
  console.log(fullmoon.value.userneme)
}
</script>

<style scoped>
.router-demo-divider {
  margin: 40px 0;
  border: 2px solid #42b883;
}

.router-demo-title {
  text-align: center;
}

.router-demo-nav {
  display: flex;
  gap: 8px;
  padding: 12px;
  background: #2c3e50;
  border-radius: 8px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.router-demo-nav a {
  color: #ddd;
  text-decoration: none;
  padding: 6px 14px;
  border-radius: 6px;
  background: transparent;
}

.router-demo-nav a:hover {
  background: #3e5068;
  color: #fff;
}

.router-demo-nav a.router-link-active {
  background: #42b883;
  color: #fff;
  font-weight: bold;
}
</style>
