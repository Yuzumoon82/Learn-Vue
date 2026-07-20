<script setup lang="ts">

// 组件在声明的时候，必须穿两个参数
defineProps<{ msg: string; age: string }>()

</script>

<template>
  <h1>2026720</h1>
 <!--拿到参数-->
  <h1>{{msg}}</h1>
  <h1>{{age}}</h1>
</template>

<style scoped></style>
