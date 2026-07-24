<template>
  <div class="user-detail">
    <h2>👤 用户详情</h2>

    <div class="info-card">
      <p>
        <strong>用户 ID：</strong>
        <code>{{ route.params.id }}</code>
      </p>
      <p class="explain">
        💡 这个 <code>id</code> 来自 URL 路径 <code>/user/:id</code> 中的
        <code>:id</code> 占位符。<br />
        路由定义是 <code>/user/:id</code>，在组件里通过
        <code>route.params.id</code> 获取。
      </p>
    </div>

    <div class="info-card">
      <p>
        <strong>完整路径：</strong><code>{{ route.path }}</code>
      </p>
      <p>
        <strong>路由名称：</strong><code>{{ route.name }}</code>
      </p>
      <p>
        <strong>所有 params：</strong><code>{{ route.params }}</code>
      </p>
    </div>

    <!-- query 参数展示（如果有的话） -->
    <div v-if="Object.keys(route.query).length" class="info-card query">
      <p>
        <strong>Query 参数：</strong><code>{{ route.query }}</code>
      </p>
      <p class="explain">
        💡 Query 参数是 URL 中 <code>?key=value</code> 的部分，和 params 不同：
        query 是可选的额外信息，params 是路径的一部分。
      </p>
    </div>

    <button @click="goBack">← 返回上一页</button>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

function goBack() {
  router.back()
}
</script>

<style scoped>
.user-detail {
  max-width: 500px;
  margin: 20px auto;
  padding: 20px;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
}

.info-card {
  background: #f8f9fa;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 12px;
}

.info-card.query {
  background: #fffbe6;
  border-color: #f0c040;
}

.info-card p {
  margin: 6px 0;
}

.info-card code {
  background: #e8e8e8;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 14px;
}

.explain {
  font-size: 13px;
  color: #888;
  margin-top: 10px !important;
  line-height: 1.7;
}

button {
  display: block;
  margin: 20px auto 0;
  padding: 8px 20px;
  background: #42b883;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background: #35a372;
}
</style>
