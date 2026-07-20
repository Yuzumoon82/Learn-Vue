<template>
  <div class="child-box">
    <h3>📦 我是子组件 ChildCard</h3>

    <!-- ====== 子组件自己的数据 ====== -->
    <!-- 这些数据对外部是封闭的，defineExpose 暴露什么，父组件才能拿什么 -->
    <p>计数器：<strong>{{ count }}</strong></p>
    <p>用户名：<strong>{{ username }}</strong></p>

    <!-- ====== 子组件自己的方法 ====== -->
    <button @click="addCount">点我 +1</button>
    <button @click="resetCount">归零</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// ─── 子组件内部状态 ───
// 这些 ref 默认是"私有"的，外面的父组件看不见
const count = ref(0)
const username = ref('小明')

// 没有暴露的变量 —— 父组件拿不到
const secretKey = ref('这个是秘密，父组件看不到')

// ─── 子组件内部方法 ───
function addCount() {
  count.value++
}
function resetCount() {
  count.value = 0
}

// ╔══════════════════════════════════════════╗
// ║  ★★★ 核心！！！defineExpose ★★★        ║
// ║  只有写在这里的东西，父组件才能通过      ║
// ║  ref 访问到。没写的统统拿不到。          ║
// ╚══════════════════════════════════════════╝
defineExpose({
  count,       // ✅ 暴露了 → 父组件能读
  username,    // ✅ 暴露了 → 父组件能读
  addCount,    // ✅ 暴露了 → 父组件能调
  resetCount,  // ✅ 暴露了 → 父组件能调
  // secretKey 没有暴露 → 父组件读不到，拿到的是 undefined
})
</script>

<style scoped>
.child-box {
  border: 2px solid #42b883;
  border-radius: 10px;
  padding: 20px;
  margin: 10px 0;
  background: #f0faf5;
}
button {
  margin: 5px;
  padding: 5px 12px;
  cursor: pointer;
}
</style>
