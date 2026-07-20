<template>
  <div>
    <FullMoonInfo ref="fullmoon"></FullMoonInfo>

    <button @click="shows">查看薪水信息</button>

    <!--  往组件里面传值 msg age  -->
    <Date720View msg="hello" age="17"></Date720View>
  </div>
</template>

<script setup lang="ts">
import FullMoonInfo from '@/Salary.vue'
import { ref } from 'vue'
import Date720View from '@/views/Date720View.vue'
let fullmoon = ref()
function shows() {
  console.log(fullmoon)
  console.log(fullmoon.value)
  console.log(fullmoon.value.salary)
  console.log(fullmoon.value.userneme)
}
</script>

<style scoped></style>
