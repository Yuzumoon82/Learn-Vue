<template>
  <div class="user-list-page">
    <h2>📋 用户列表（父组件壳）</h2>
    <p>
      这里展示一个用户列表。点击任意用户，右侧会通过
      <strong>嵌套路由（children）</strong>显示用户详情。
    </p>

    <div class="layout">
      <!-- 左侧：用户列表 -->
      <div class="left">
        <h3>用户列表</h3>
        <!-- 
          v-for：vue循环的指令 in后的表示从该数组读取数据
          :key：是给每个复印出来的元素一个唯一身份证号，Vue 用它来追踪哪个是哪个，必须写，且用唯一值（比如 id），不要用数组下标 index
         -->
        <router-link
          v-for="user in users"
          :key="user.id"
          :to="{ name: 'user-list-detail', params: { id: user.id } }"
          class="user-item"
        >
          {{ user.name }}
        </router-link>
      </div>
      <!--
        ⭐⭐⭐ 这是嵌套路由的关键！
        和 App.vue 里的 <router-view> 是完全一样的东西。
        当访问 /user-list/3 时，UserDetail.vue 就渲染在这里。
      -->
      <div class="right">
        <router-view />
        <!-- v-if:vue的条件指令 -->
        <p v-if="!route.params.id" class="placeholder">
          👈 点击左侧用户查看详情
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()

const users = [
  { id: 1, name: '张三' },
  { id: 2, name: '李四' },
  { id: 3, name: '王五' },
]
</script>

<style scoped>
.user-list-page {
  max-width: 700px;
  margin: 20px auto;
  padding: 20px;
}

h2 {
  text-align: center;
}

.layout {
  display: flex;
  gap: 20px;
  margin-top: 20px;
}

.left {
  width: 200px;
  flex-shrink: 0;
  border-right: 2px solid #eee;
  padding-right: 20px;
}

.user-item {
  display: block;
  padding: 8px 12px;
  margin-bottom: 4px;
  background: #f0f0f0;
  border-radius: 6px;
  text-decoration: none;
  color: #333;
  transition: background 0.2s;
}

.user-item:hover {
  background: #42b883;
  color: #fff;
}

.user-item.router-link-active {
  background: #42b883;
  color: #fff;
  font-weight: bold;
}

.right {
  flex: 1;
  min-height: 150px;
}

.placeholder {
  color: #aaa;
  text-align: center;
  margin-top: 50px;
  font-size: 14px;
}
</style>
