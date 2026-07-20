<template>
  姓名：<input type="text" v-model="userneme"><br>
  薪水：<input type="number" v-model="salary"><br>
  <button @click="addSalary">提示</button>
</template>
<script lang="ts">
  export default{
    name:"SalaryInfo"
  }
</script>

<script setup lang="ts">
import { ref } from 'vue';

  const userneme=ref("FullMoon")
  let salary=ref(1500)
  function addSalary(){
    salary.value+=100
  }
  defineExpose({userneme,salary,addSalary})
</script>
<style>
</style>