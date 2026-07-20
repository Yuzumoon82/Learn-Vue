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

<style scoped></style>
