<template>
  <!--
    ╔══════════════════════════════════════════════╗
    ║  这是 props 方式 —— 对比用                  ║
    ║  父组件通过 :text="xxx" 传数据进来            ║
    ║  子组件通过 defineProps 接收                  ║
    ║  区别：props 是"父主动传"，ref 是"父主动拿"   ║
    ╚══════════════════════════════════════════════╝
  -->
  <div class="message-box">
    <h4>📨 我是用 props 接收消息的子组件</h4>
    <p>收到的消息：<strong>{{ text }}</strong></p>
  </div>
</template>

<script setup lang="ts">
// props 方式：父组件传什么，子组件收什么
// 子组件只能用，不能改（单向数据流）
defineProps<{
  text: string
}>()
</script>

<style scoped>
.message-box {
  border: 2px dashed #e67e22;
  border-radius: 8px;
  padding: 15px;
  margin: 10px 0;
  background: #fef9f3;
}
</style>
