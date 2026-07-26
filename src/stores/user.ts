import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

//  ⭐ 混合式（Setup 风格）Store
//  写法类似组件的 setup 函数，用 ref/reactive 定义状态
export const useUserStore = defineStore('user', () => {
  // 1. 定义状态（state）
  const nickname = ref('张三')
  const isLoggedIn = ref(false)

  // 2. 计算属性（getters）
  // computed：自动追踪“=>”里的数据，内部数据一变，他就跟着变
  const greeting = computed(() => {
  if (isLoggedIn.value) {
    return `欢迎回来，${nickname.value}！`
  } else {
    return '请先登录'
  }
})

  // 3. 修改状态的方法（actions）
  // 登录
  function login(name: string) {
    nickname.value = name
    isLoggedIn.value = true
  }
  // 登出
  function logout() {
    isLoggedIn.value = false
  }

  function changeNickname(newName: string) {
    nickname.value = newName
  }

  // 4. 把需要暴露的 return 出去 
  // 和组件的 defineExpose 是一个道理
  return { nickname, isLoggedIn, greeting, login, logout, changeNickname }
})
