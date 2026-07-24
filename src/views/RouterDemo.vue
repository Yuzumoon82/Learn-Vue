<template>
  <div class="demo-container">
    <h1>🚦 Vue Router 学习 Demo</h1>

    <!--  概念 1：<router-link> — 声明式导航           -->
    <!--  相当于 <a> 标签，但不会刷新页面！             -->
    <!--  to 可以是字符串路径，也可以是对象              -->
    <section class="card">
      <h2>1. router-link — 声明式跳转</h2>
      <p>
        点击下面的链接，页面<strong>不会刷新</strong>，只替换内容区域。
        这是 SPA（单页应用）的核心体验。
      </p>
      <nav class="link-group">
        <!-- 方式 A：字符串路径 -->
        <router-link to="/home">🏠 首页（字符串路径）</router-link>

        <!-- 方式 B：命名路由 + 对象 -->
        <router-link :to="{ name: 'about' }">
          📖 关于页（命名路由对象）
        </router-link>

        <!-- 方式 C：路径 + query 参数 -->
        <router-link :to="{ path: '/router-demo', query: { from: 'nav' } }">
          🔄 当前页面（带 query: ?from=nav）
        </router-link>
      </nav>
    </section>

    <!--  概念 2：动态路由 params                        -->
    <section class="card">
      <h2>2. 动态路由 — 路由参数 params</h2>
      <p>
        路由定义为 <code>/user/:id</code>，
        访问不同的 <code>:id</code> 会显示不同内容：
      </p>
      <nav class="link-group">
        <router-link :to="{ name: 'user-detail', params: { id: '99' } }">
          👤 用户 99
        </router-link>
        <router-link :to="{ name: 'user-detail', params: { id: '888' } }">
          👤 用户 888
        </router-link>
      </nav>
      <p class="tip">
        💡 <strong>如果你用 params，必须用 name 跳转，不能用 path！</strong><br />
        ✅ <code>:to="{ name: 'user-detail', params: { id: '99' } }"</code><br />
        ❌ <code>:to="{ path: '/user/99' }"</code>（这种写法 params 会被忽略）
      </p>
    </section>

    <!--  概念 3：嵌套路由                               -->
    <section class="card">
      <h2>3. 嵌套路由 — children</h2>
      <p>
        父组件（UserList.vue）像一个"壳"，子组件在壳里面的
        <code>&lt;router-view&gt;</code> 渲染。
      </p>
      <nav class="link-group">
        <router-link to="/user-list">
          📋 用户列表（壳，无子路由内容）
        </router-link>
        <router-link :to="{ name: 'user-list-detail', params: { id: '42' } }">
          📋 + 👤 用户列表 + 用户 42 详情（嵌套）
        </router-link>
      </nav>
      <p class="tip">
        💡 关键理解：父组件的模板里要放一个 <code>&lt;router-view /&gt;</code>
        作为子路由的"插槽"，子路由的组件就渲染在这里。
      </p>
    </section>

    <!--  概念 4 & 5：JS 编程式导航 + 获取路由信息       -->
    <section class="card">
      <h2>4. 编程式导航 — 用 JS 代码跳转</h2>
      <p>
        有些场景不能用 &lt;router-link&gt;（比如提交表单后跳转），
        这时候用 JS 代码跳转。
      </p>
      <div class="btn-group">
        <button @click="goToHome">router.push 跳首页</button>
        <button @click="goBack">router.back 返回上一页</button>
        <button @click="goToUser">router.push 跳随机用户（动态）</button>
      </div>
      <p class="tip">
        💡 <code>router.push()</code> 和 <code>router-link</code> 效果一样，
        只是用 JS 触发。
      </p>
    </section>

    <section class="card">
      <h2>5. 当前路由信息 — route 对象</h2>
      <p>下面这些值都是从 <code>useRoute()</code> 里实时拿到的：</p>
      <table>
        <tr><td><strong>route.path</strong></td><td>当前完整路径</td><td><code>{{ route.path }}</code></td></tr>
        <tr><td><strong>route.name</strong></td><td>当前路由名</td><td><code>{{ route.name }}</code></td></tr>
        <tr><td><strong>route.params</strong></td><td>路由参数（动态的 :id 这些）</td><td><code>{{ route.params }}</code></td></tr>
        <tr><td><strong>route.query</strong></td><td>URL 查询参数（?key=value）</td><td><code>{{ route.query }}</code></td></tr>
        <tr><td><strong>route.fullPath</strong></td><td>路径 + query + hash</td><td><code>{{ route.fullPath }}</code></td></tr>
      </table>
    </section>

    <!--  当前嵌套路由演示                              -->
    <section class="card">
      <h2>6. {{ route.query.from ? '当前 query 信息' : '试试点击上面的链接 👆' }}</h2>
      <p v-if="route.query.from">
        你通过 query 参数跳转过来的：<strong>from = {{ route.query.from }}</strong>
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
//  ⭐ useRouter 和 useRoute 的区别（非常重要！）
//  useRouter() — 路由器实例，用于"操作"（跳转、前进、后退）
//  useRoute()  — 当前路由信息，用于"读取"（当前路径、参数、query）
//  记忆技巧：Router 是"导航器"（动词），Route 是"当前路线信息"（名词）
import { useRouter, useRoute } from 'vue-router'

const router = useRouter() // ← 拿来做跳转用
const route = useRoute() // ← 用来读当前路由信息

// ---- 编程式导航示例 ----
function goToHome() {
  // push() = 跳转到新页面，会在浏览器历史里加一条记录
  // 用户点"后退"可以回来
  router.push({ name: 'home' })
}

function goBack() {
  // back() = 相当于浏览器的"后退"按钮
  router.back()
}

function goToUser() {
  // 动态生成一个随机 id，跳到用户详情页
  const randomId = Math.floor(Math.random() * 1000)
  router.push({ name: 'user-detail', params: { id: randomId } })
}
</script>

<style scoped>
.demo-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  text-align: center;
  margin-bottom: 30px;
}

/* ---- 卡片样式 ---- */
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
  border-bottom: 2px solid #42b883;
  padding-bottom: 8px;
}

/* ---- 链接组 ---- */
.link-group {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.link-group a {
  display: inline-block;
  padding: 8px 16px;
  background: #42b883;
  color: #fff !important;
  border-radius: 6px;
  text-decoration: none;
  font-size: 14px;
  transition: background 0.2s;
}

.link-group a:hover {
  background: #35a372;
}

.link-group a.router-link-active {
  background: #2c3e50;
}

/* ---- 按钮组 ---- */
.btn-group {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.btn-group button {
  padding: 8px 16px;
  background: #3498db;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.btn-group button:hover {
  background: #2980b9;
}

/* ---- 表格 ---- */
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

td {
  padding: 8px 12px;
  border-bottom: 1px solid #eee;
}

td:first-child {
  white-space: nowrap;
  width: 160px;
}

td:nth-child(2) {
  color: #888;
  width: 200px;
}

td:last-child code {
  background: #f0f0f0;
  padding: 2px 6px;
  border-radius: 3px;
  font-size: 13px;
}

/* ---- 提示框 ---- */
.tip {
  margin-top: 12px;
  margin-bottom: 0;
  padding: 10px;
  background: #fffbe6;
  border-left: 4px solid #f0c040;
  border-radius: 4px;
  font-size: 13px;
  color: #666;
  line-height: 1.8;
}
</style>
