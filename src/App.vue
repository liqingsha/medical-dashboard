<script setup>
import { ref,onMounted, onUnmounted } from 'vue'
import { useMonitorStore } from './store/monitor'

// 1. 检查这里是否漏掉了引入
import DeviceOnlineChart from './components/DeviceOnlineChart.vue'
import CentralMapChart from './components/CentralMapChart.vue'
import AlarmTrendChart from './components/AlarmTrendChart.vue'
import EnergyBarChart from './components/EnergyBarChart.vue' // 👈 检查
import DeviceRadarChart from './components/DeviceRadarChart.vue' // 👈 检查
import WorkshopLog from './components/WorkshopLog.vue'
import KpiCards from './components/KpiCards.vue'

const store = useMonitorStore()
const currentTime = ref(new Date().toLocaleString())
let timer = null
let timeTimer = null
let logTimer = null

onMounted(() => {
  // 👈 2. 开启每秒更新的定时器
  timeTimer = setInterval(() => {
    currentTime.value = new Date().toLocaleString()
  }, 1000)

  timer = setInterval(() => {
    store.updateMockData()
    store.updateLocations()
  }, 3000)

  logTimer = setInterval(() => {
    store.addWorkshopLog()
  }, 1500)
})

onUnmounted(() => {
  clearInterval(timeTimer)
  clearInterval(timer)
  clearInterval(logTimer)
})
</script>

<template>
  <div class="dashboard-container">
    <header class="header">
      <h1>全厂核心 OEE 生产指标</h1>
      <KpiCards :is-dark="store.isDark" />
      <div class="header-right">
        <button @click="store.toggleTheme" class="theme-btn">
          {{ store.isDark ? '🌞 切换明亮' : '🌙 切换暗黑' }}
        </button>
        <div class="time-display">{{ currentTime }}</div>
      </div>
    </header>

    <main class="main-content">
      <div class="side-panel left-panel">
      <!---设备运行状态占比-->
        <div class="chart-card"><DeviceOnlineChart /></div>
        <!---CNC主轴振动频率实时监控-->
        <div class="chart-card" :class="{ 'alarm-flash': store.cncOverloadAlarm }"><AlarmTrendChart /></div>
      </div>
      
      <div class="center-panel">
        <!---核心设备地理/楼层分布-->
        <div class="chart-card map-card"><CentralMapChart /></div>
      </div>
      
      <div class="side-panel right-panel">
        <!---车间生产达标率-->
        <div class="chart-card">
          <EnergyBarChart /> 
        </div>
        <!---车间实时动态流水日志-->
        <div class="chart-card">
          <WorkshopLog />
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
  align-items: center;
  gap: 20px;
  padding: 0 20px;
  margin-bottom: 16px;
  background: var(--header-bg);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.header h1 {
  flex: 0 0 220px;
  font-size: 22px;
  margin: 0;
  white-space: nowrap;
  background: linear-gradient(to right, #60a5fa, #c084fc);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.header-right {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 20px;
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
.alarm-flash {
  animation: card-alarm-pulse 0.6s ease-in-out infinite alternate;
}
@keyframes card-alarm-pulse {
  from {
    border-color: var(--border-color);
    box-shadow: none;
  }
  to {
    border-color: rgba(239, 68, 68, 0.55);
    box-shadow: 0 0 16px rgba(239, 68, 68, 0.25);
  }
}
</style>