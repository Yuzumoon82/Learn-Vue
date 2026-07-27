<template>
  <div class="el-demo">
    <h1>🎨 Element Plus 快速上手</h1>

    <!--  1. 按钮                                      -->
    <section class="card">
      <h2>1. 按钮 el-button</h2>
      <p><code>type</code> 控制颜色，<code>@click</code> 绑定点击事件</p>
      <div class="demo-row">
        <el-button>默认按钮</el-button>
        <el-button type="primary">主要按钮</el-button>
        <el-button type="success">成功按钮</el-button>
        <el-button type="warning">警告按钮</el-button>
        <el-button type="danger">危险按钮</el-button>
      </div>
      <el-button type="primary" @click="showMessage">点我弹出一条消息</el-button>
    </section>

    <!--  2. 输入框                                    -->
    <section class="card">
      <h2>2. 输入框 el-input</h2>
      <p><code>v-model</code> 双向绑定，输入什么下面就显示什么</p>
      <el-input v-model="inputText" placeholder="请输入内容" style="width: 300px" />
      <p>你输入了：<strong>{{ inputText || '（还没输入）' }}</strong></p>
    </section>
    <!--  3. 下拉选择                                  -->
    <section class="card">
      <h2>3. 下拉选择 el-select</h2>
      <p><code>el-option</code> 定义选项，<code>v-model</code> 绑定选中值</p>
      <el-select v-model="selectedCity" placeholder="请选择城市" style="width: 200px">
        <el-option label="北京" value="beijing" />
        <el-option label="上海" value="shanghai" />
        <el-option label="广州" value="guangzhou" />
      </el-select>
      <p>你选择了：<strong>{{ selectedCity || '（还没选）' }}</strong></p>
    </section>

    <!--  4. 表格                                      -->
    <section class="card">
      <h2>4. 表格 el-table</h2>
      <p><code>:data</code> 绑定数据源，<code>prop</code> 对应数据的字段名</p>
      <!-- border = 表格的竖线开关，写上就有完整边框，不写就只有横线。 -->
       <!-- data里面有几个数据，就自动渲染出几行数据里的内容，el-table 内部做了循环 -->
      <el-table :data="tableData" border style="width: 100%">
        <!-- prop = 从数据里取哪个字段 -->
        <el-table-column prop="name" label="姓名" />
        <el-table-column prop="age" label="年龄" />
        <el-table-column prop="city" label="城市" />
        <el-table-column label="操作">
          <!-- 
            #default：默认插槽
            scope：接收当前行的数据对象
          -->
          <template #default="scope">
            <el-button size="small" type="danger" @click="deleteRow(scope.$index)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </section>

    <!--  5. 对话框                                    -->
    <section class="card">
      <h2>5. 对话框 el-dialog</h2>
      <p><code>v-model</code> 控制显示/隐藏</p>
      <!-- 
        第 1 步：用户点击按钮
                  ↓
        第 2 步：@click="dialogVisible = true"
                  变量从 false 变成 true
                  ↓
        第 3 步：el-dialog 的 v-model 检测到 dialogVisible 变成 true
                  ↓
        第 4 步：el-dialog 内部逻辑：v-model 是 true → 显示自己
                  ↓
        第 5 步：用户看到对话框弹出来了
      -->
      <el-button type="primary" @click="dialogVisible = true">打开对话框</el-button>

      <el-dialog v-model="dialogVisible" title="我是一个对话框" width="400">
        <p>这里是对话框的内容区域</p>
        <template #footer>
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="dialogVisible = false">确定</el-button>
        </template>
      </el-dialog>
    </section>

    <!--  6. 消息提示                                  -->
    <section class="card">
      <h2>6. 消息提示 ElMessage</h2>
      <p>不需要在模板里写组件，直接在 JS 里调用</p>
      <div class="demo-row">
        <el-button type="success" @click="ElMessage.success('操作成功！')">成功消息</el-button>
        <el-button type="warning" @click="ElMessage.warning('请注意！')">警告消息</el-button>
        <el-button type="danger" @click="ElMessage.error('出错了！')">错误消息</el-button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

// ---- 输入框双向绑定 ----
const inputText = ref('')

// ---- 下拉选择 ----
const selectedCity = ref('')

// ---- 表格数据 ----
const tableData = ref([
  { name: '张三', age: 28, city: '北京' },
  { name: '李四', age: 22, city: '上海' },
  { name: '王五', age: 32, city: '广州' },
])

function deleteRow(index: number) {
  tableData.value.splice(index, 1)
  ElMessage.success('删除成功')
}

// ---- 消息提示 ----
function showMessage() {
  // 函数式组件 —— 写在 <script> 里，不在模板里写标签
  ElMessage('这是一条普通消息')
}

// ---- 对话框 ----
const dialogVisible = ref(false)
</script>

<style scoped>
.el-demo {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  text-align: center;
  margin-bottom: 30px;
}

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
  border-bottom: 2px solid #409eff;
  padding-bottom: 8px;
}

.card p {
  margin: 8px 0 12px;
  font-size: 14px;
  color: #666;
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 12px 0;
}
</style>
