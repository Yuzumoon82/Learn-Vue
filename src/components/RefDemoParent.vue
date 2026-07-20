<template>
  <div class="parent-box">
    <h2>🏠 我是父组件</h2>
    <p>下面按钮操作的都是子组件里的数据 👇</p>

    <!-- ╔══════════════════════════════════════════════╗ -->
    <!-- ║  第 1 步：在模板里写 ref="xxx"               ║ -->
    <!-- ║  xxx 就是你要用来"抓住"子组件的名字          ║ -->
    <!-- ╚══════════════════════════════════════════════╝ -->
    <ChildCard ref="childRef" />

    <!-- ====== 父组件通过按钮操作子组件 ====== -->
    <div class="parent-controls">
      <!-- 读子组件数据 -->
      <button @click="readChildData">👀 查看子组件数据</button>

      <!-- 调用子组件方法 -->
      <button @click="callChildAdd">➕ 替子组件 +1</button>
      <button @click="callChildReset">🔄 替子组件归零</button>

      <!-- 读未暴露的数据 —— 会拿到 undefined -->
      <button @click="readSecret">❓ 尝试读子组件的 secretKey</button>
    </div>

    <hr />

    <!-- ====== 真正传 props 的方式，方便对比 ====== -->
    <p style="color: #888; font-size: 14px;">
      ⬆️ 上面的是 <b>ref + defineExpose（父拿子）</b> 方式<br />
      ⬇️ 下面的是 <b>props（父传子）</b> 方式，注意区别
    </p>
    <MessageDisplay :text="parentMessage" />
    <button @click="changeMessage">✉️ 修改 props，看子组件自动更新</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ChildCard from './ChildCard.vue'
import MessageDisplay from './MessageDisplay.vue'

// ╔══════════════════════════════════════════════╗
// ║  第 2 步：在脚本里声明同名 ref 变量          ║
// ║  变量名必须和模板里 ref="xxx" 的 xxx 一致！  ║
// ║  Vue 会自动把子组件实例塞进 xxx.value       ║
// ╚══════════════════════════════════════════════╝
const childRef = ref()
//                 ↑ 初始是空，等模板渲染完成后
//                   Vue 自动赋值：
//                   childRef.value = 子组件实例
//                   （只包含 defineExpose 暴露的内容）

// ─── 演示 ①：读子组件的数据 ───
function readChildData() {
  // 通过 childRef.value 拿到子组件实例
  // 再 .xxx 访问子组件 defineExpose 暴露的属性
  console.log('======= 读取子组件数据 =======')
  console.log('子组件的 count：', childRef.value.count)
  console.log('子组件的 username：', childRef.value.username)

  // 这个弹窗能让你在页面上直接看到结果
  alert(
    `子组件当前状态：\n` +
    `count = ${childRef.value.count}\n` +
    `username = ${childRef.value.username}`
  )
}

// ─── 演示 ②：调用子组件的方法 ───
function callChildAdd() {
  // 父组件一句话就能让子组件的计数器 +1
  childRef.value.addCount()
  // 验证结果
  console.log('调用子组件 addCount 后，count =', childRef.value.count)
}

function callChildReset() {
  childRef.value.resetCount()
  console.log('调用子组件 resetCount 后，count =', childRef.value.count)
}

// ─── 演示 ③：读未暴露的数据 ───
function readSecret() {
  const secret = childRef.value.secretKey
  console.log('尝试读取子组件未暴露的 secretKey：', secret)
  alert(`子组件的 secretKey = ${secret}\n\n因为 defineExpose 没有暴露它，所以拿到的是 undefined`)
}

// ─── 对比：props 方式 ───
const parentMessage = ref('这是父组件发来的消息')
function changeMessage() {
  parentMessage.value = '消息已更新！' + new Date().toLocaleTimeString()
}
</script>

<style scoped>
.parent-box {
  border: 2px solid #3498db;
  border-radius: 10px;
  padding: 20px;
  max-width: 600px;
  margin: 20px auto;
  background: #eef6fd;
}
.parent-controls {
  margin: 10px 0;
}
.parent-controls button {
  margin: 3px;
  padding: 6px 14px;
  cursor: pointer;
}
</style>
