<script setup>
import { ref,onMounted, onUnmounted } from 'vue'
import { useMonitorStore } from './store/monitor'

// 1. 检查这里是否漏掉了引入
import DeviceOnlineChart from './components/DeviceOnlineChart.vue'
import CentralMapChart from './components/CentralMapChart.vue'
import AlarmTrendChart from './components/AlarmTrendChart.vue'
import EnergyBarChart from './components/EnergyBarChart.vue' // 👈 检查
import DeviceRadarChart from './components/DeviceRadarChart.vue' // 👈 检查

const store = useMonitorStore()
const currentTime = ref(new Date().toLocaleString()) // 👈 1. 定义响应式变量
let timer = null
let timeTimer = null
const isDark = ref(true)

const toggleTheme = () => {
  isDark.value = !isDark.value
  const theme = isDark.value ? 'dark' : 'light'
  document.documentElement.setAttribute('data-theme', theme)
  console.log('当前主题已切换为:', theme)
  
  // 💡 进阶：发送一个全局事件告知子组件，或者直接利用 mitt/pinia
  // 这里最简单的方法是刷新页面（体验稍差），或者在每个组件里监听这个变化
}

onMounted(() => {
  // 👈 2. 开启每秒更新的定时器
  timeTimer = setInterval(() => {
    currentTime.value = new Date().toLocaleString()
  }, 1000)

  timer = setInterval(() => {
    store.updateMockData()
    store.updateLocations()
  }, 3000)
})

onUnmounted(() => {
  clearInterval(timeTimer)
  clearInterval(timer)
})
</script>

<template>
  <div class="dashboard-container">
    <header class="header">
      <h1>🏥 医疗设备实时监控中心</h1>
      <div style="display: flex; align-items: center; gap: 20px;">
        <button @click="toggleTheme" class="theme-btn">
          {{ isDark ? '🌞 切换明亮' : '🌙 切换暗黑' }}
        </button>
        <div class="time-display">{{ currentTime }}</div>
      </div>
    </header>

    <main class="main-content">
      <div class="side-panel left-panel">
      <!---设备运行状态占比-->
        <div class="chart-card"><DeviceOnlineChart /></div>
        <!---24小时告警频率趋势-->
        <div class="chart-card"><AlarmTrendChart /></div>
      </div>
      
      <div class="center-panel">
        <!---核心设备地理/楼层分布-->
        <div class="chart-card map-card"><CentralMapChart /></div>
      </div>
      
      <div class="side-panel right-panel">
        <!---各科室高能耗排名-->
        <div class="chart-card">
          <EnergyBarChart /> 
        </div>
        <!---单体设备多维参数评价-->
        <div class="chart-card">
          <DeviceRadarChart />
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.dashboard-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 16px;
  /* ❌ 删掉原本写死的 background-image */
  /* ✅ 使用变量 */
  background-color: var(--bg-color); 
  transition: background-color 0.3s ease;
}

.header {
  height: 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  margin-bottom: 16px;
  /* ❌ 删掉 rgba(30, 41, 59, 0.7) */
  /* ✅ 使用变量 */
  background: var(--header-bg);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.header h1 {
  font-size: 24px;
  margin: 0;
  background: linear-gradient(to right, #60a5fa, #c084fc);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.time-display {
  font-family: monospace;
  font-size: 18px;
  color: #94a3b8;
}

.main-content {
  flex: 1;
  display: flex;
  gap: 16px;
  min-height: 0; /* 关键：防止 flex 子项撑破容器 */
}

.side-panel {
  flex: 3;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.center-panel {
  flex: 5;
  display: flex;
  flex-direction: column;
}

.chart-card {
  flex: 1;
  /* ❌ 删掉 rgba(30, 41, 59, 0.5) */
  /* ✅ 使用变量 */
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  backdrop-filter: blur(10px);
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.3s ease;
}

.map-card {
  height: 100%;
}
.theme-btn {
  padding: 5px 12px;
  background: #60a5fa;
  border: none;
  border-radius: 4px;
  color: white;
  cursor: pointer;
}
</style>