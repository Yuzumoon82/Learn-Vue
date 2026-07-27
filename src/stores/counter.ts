import { defineStore } from 'pinia'

//  ⭐ 选项式（Options API 风格）Store
export const useCounterStore = defineStore('counter', {
  // ① state：定义状态，必须是一个函数，返回一个对象
  state: (): { count: number } => {
    return {
      count: 0,
    }
  },

  // ② getters：计算属性，由 state 派生出新值
  getters: {
    // doubleCount 返回 number 类型
    doubleCount(): number {
      return this.count * 2
    },
  },

  // ③ actions：修改状态的方法
  //    所有方法的参数和返回值都有明确的类型约束
  actions: {
    // value 必须是 number 类型，返回值也是 number
    // value是指传上来的参数
    increment(value: number): number {
      // typeof 确保它是数字
      if (typeof value === 'number' && value >= 0) {
        this.count += value
      }
      return this.count
    },

    // 重置计数器
    reset(): void {
      this.count = 0
    },
    // 方法()：类型/void -> 方法的返回值类型/方法无返回值
  },
})

