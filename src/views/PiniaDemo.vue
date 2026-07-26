<template>
  <div class="pinia-demo">
    <h1>🍍 Pinia 集中式状态管理 Demo</h1>
    <!--  概念 1：直接使用 store 操作数据              -->
    <section class="card">
      <h2>1. 使用 store 直接操作数据</h2>
      <p>
        引入 store，直接 <code>store.xxx</code> 读取，
        直接 <code>store.xxx()</code> 调用方法修改。
        <strong>不需要再拼 emit 和 props 来跨组件传数据。</strong>
      </p>

      <!-- 计数器 -->
      <div class="demo-row">
        <div class="demo-box">
          <h3>计数器（来自 counterStore）</h3>
          <p>当前计数：<strong>{{ counterStore.count }}</strong></p>
          <p>双倍值（getter）：<strong>{{ counterStore.doubleCount }}</strong></p>
          <button @click="counterStore.increment(1)">+1</button>
          <button @click="counterStore.reset()">归零</button>
        </div>

        <!-- 用户信息 -->
        <div class="demo-box">
          <h3>用户信息（来自 userStore）</h3>
          <p>昵称：<strong>{{ userStore.nickname }}</strong></p>
          <p>{{ userStore.greeting }}</p>
          <button @click="userStore.login('李四')">登录</button>
          <button @click="userStore.logout()">退出</button>
          <button @click="userStore.changeNickname('王五')">改名王五</button>
        </div>
      </div>

      <p class="tip">
        💡 上面的 <code>counterStore.count</code> 和
        <code>userStore.nickname</code> 都是直接在模板里用
        <code>store.xxx</code> 访问的，不需要 <code>.value</code>（模板自动解包）。
      </p>
    </section>

    <!--  概念 2：storeToRefs 声明响应式数据           -->
    <section class="card">
      <h2>2. storeToRefs — 保持响应式的解构</h2>

      <p>当前计数：<strong>{{ count }}</strong></p>
      <button @click="increment(1)">+1（用解构出来的 increment）</button>
      <button @click="reset()">归零（解构出来的 reset）</button>

      <h3>为什么需要 storeToRefs？</h3>
      <table>
        <tr>
          <th>写法</th>
          <th>响应式？</th>
          <th>说明</th>
        </tr>
        <tr>
          <td><code>const { count } = counterStore</code></td>
          <td>❌ 丢失</td>
          <td>直接解构会丢失响应式，count 变成一个普通数字，不再自动更新</td>
        </tr>
        <tr>
          <td><code>const count = counterStore.count</code></td>
          <td>✅ 保留</td>
          <td>通过 store 点出来访问，响应式完好</td>
        </tr>
        <tr>
          <td class="highlight-row"><code>const { count } = storeToRefs(counterStore)</code></td>
          <td class="highlight-row">✅ 保留</td>
          <td class="highlight-row">用 storeToRefs 包装后再解构，响应式不丢失</td>
        </tr>
      </table>

      <p class="tip">
        💡 <code>storeToRefs</code> 只提取<strong>状态和 getter</strong>，
        <strong>方法（action）直接解构就行</strong>，因为方法不需要响应式：
        <code>const { increment } = counterStore</code> ✅
      </p>
    </section>
    <!--  概念 3：Store 的混合式写法                    -->
    <section class="card">
      <h2>3. Store 的混合式（Setup 风格）写法</h2>
      <p>
        下面看 
        <code>src/stores/user.ts</code> 的源码，结构如下：
      </p>

      <div class="code-block">
        <pre><code>import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useXxxStore = defineStore('名字', () => {
  // ① 状态（state）   —— 用 ref / reactive
  const count = ref(0)

  // ② 计算属性（getter）—— 用 computed
  const double = computed(() => count.value * 2)

  // ③ 方法（action）   —— 普通 function
  function increment() { count.value++ }

  // ④ 暴露出去
  return { count, double, increment }
})</code></pre>
      </div>

      <table>
        <tr><th>组件写法</th><th>Store 写法</th><th>说明</th></tr>
        <tr><td><code>ref()</code></td><td><code>ref()</code></td><td>定义状态</td></tr>
        <tr><td><code>computed()</code></td><td><code>computed()</code></td><td>派生值</td></tr>
        <tr><td><code>function</code></td><td><code>function</code></td><td>方法</td></tr>
        <tr><td><code>defineExpose</code></td><td><code>return {}</code></td><td>暴露东西给外部用</td></tr>
      </table>

      <p class="tip">
        💡 混合式（Setup 风格）的优点：写法和组件 setup 几乎一样，学习成本低，
        而且有完整的 TypeScript 类型推断，不需要额外写类型。
      </p>
    </section>

    <!--  概念 4：Pinia 的核心价值 — 任意组件都能共享  -->
    <section class="card">
      <h2>4. Pinia 解决了什么问题？</h2>

      <h3>没有 Pinia 的时候：</h3>
      <p>
        兄弟组件之间传数据，要靠父组件作为"中转站"：A 先 emit 给父，父再传 props 给 B。
        层级一深就变成"props 地狱"。
      </p>

      <h3>有了 Pinia 之后：</h3>
      <p>
        store 像一个<strong>全局共享的数据仓库</strong>，任何组件都能直接读写，
        不需要经过父组件中转。
      </p>

      <pre><code>// 组件 A：改了 store 里的 count
counterStore.count = 10

// 组件 B：自动看到 count = 10，不需要任何传值
// template 里直接 {{ counterStore.count }}</code></pre>

      <p>打开浏览器的 Vue DevTools，你能看到 Pinia 标签页里所有 store 的状态变化。</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useCounterStore } from '@/stores/counter'
// 混合式写法
import { useUserStore } from '@/stores/user'

//  ⭐ 方式 1：直接使用 store（最常用）
//  store.xxx 读取状态，store.xxx() 调用方法

const counterStore = useCounterStore()
const userStore = useUserStore()


//  ⭐ 方式 2：storeToRefs 解构，拿到独立的 ref
//  好处：可以用简短的变量名，同时保持响应式

//  storeToRefs 只提取状态和 getter，不会提取方法
const { count } = storeToRefs(counterStore)   // 状态 → 用 storeToRefs

// 这是 JavaScript 的解构赋值。把对象里的属性"拆出来"，变成一个独立的同名变量。
const { increment } = counterStore            // 从 counterStore 对象里取出名叫 increment 的属性，创建一个同名的局部变量。
const {reset}=counterStore
</script>

<style scoped>
.pinia-demo {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  text-align: center;
  margin-bottom: 30px;
}

/* ---- 卡片 ---- */
.card {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.card h2 {
  margin-top: 0;
  font-size: 18px;
  border-bottom: 2px solid #ffd859;
  padding-bottom: 8px;
}

/* ---- 演示行 ---- */
.demo-row {
  display: flex;
  gap: 20px;
  margin: 15px 0;
  flex-wrap: wrap;
}

.demo-box {
  flex: 1;
  min-width: 250px;
  background: #f8f9fa;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 15px;
}

.demo-box h3 {
  margin-top: 0;
  font-size: 15px;
  color: #555;
}

.demo-box p {
  margin: 6px 0;
}

.demo-box button {
  margin: 4px 6px 4px 0;
  padding: 6px 14px;
  background: #ffd859;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  font-weight: bold;
}

.demo-box button:hover {
  background: #f0c040;
}

/* ---- 表格 ---- */
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  margin: 12px 0;
}

th, td {
  padding: 8px 12px;
  border-bottom: 1px solid #eee;
  text-align: left;
}

th {
  background: #f8f9fa;
}

.highlight-row {
  background: #fffbe6;
}

/* ---- 代码块 ---- */
.code-block {
  background: #2c3e50;
  color: #42b883;
  padding: 15px;
  border-radius: 8px;
  overflow-x: auto;
  font-size: 13px;
  line-height: 1.8;
  margin: 12px 0;
}

/* ---- 提示框 ---- */
.tip {
  margin-top: 12px;
  margin-bottom: 0;
  padding: 10px;
  background: #fffbe6;
  border-left: 4px solid #ffd859;
  border-radius: 4px;
  font-size: 13px;
  color: #666;
  line-height: 1.8;
}

pre {
  margin: 10px 0;
}

code {
  background: #f0f0f0;
  padding: 2px 6px;
  border-radius: 3px;
  font-size: 13px;
}
</style>
