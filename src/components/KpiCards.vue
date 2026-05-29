<template>
  <div class="kpi-row">
    <div class="kpi-card">
      <div class="kpi-value" :style="{ textShadow: glow('production') }">
        {{ formatNumber(production) }}<span class="kpi-suffix kpi-unit-pcs">Pcs</span>
      </div>
      <div class="kpi-label">今日产量</div>
    </div>
    <div class="kpi-divider" />
    <div class="kpi-card">
      <div class="kpi-value" :style="{ textShadow: glow('yield') }">{{ yieldRate.toFixed(1) }}<span class="kpi-suffix">%</span></div>
      <div class="kpi-label">综合良品率</div>
      <div class="kpi-unit">目标 98%</div>
    </div>
    <div class="kpi-divider" />
    <div class="kpi-card">
      <div class="kpi-value" :style="{ textShadow: glow('utilization') }">{{ utilization.toFixed(1) }}<span class="kpi-suffix">%</span></div>
      <div class="kpi-label">设备稼动率</div>
      <div class="kpi-unit">目标 85%</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({ isDark: Boolean })

const production = ref(12847)
const yieldRate = ref(98.6)
const utilization = ref(87.3)

let timer = null

const formatNumber = (n) => n.toLocaleString()

const glow = (key) => {
  if (!props.isDark) return 'none'
  const colors = {
    production: '0 0 12px rgba(96, 165, 250, 0.6), 0 0 24px rgba(96, 165, 250, 0.3)',
    yield: '0 0 12px rgba(16, 185, 129, 0.6), 0 0 24px rgba(16, 185, 129, 0.3)',
    utilization: '0 0 12px rgba(245, 158, 11, 0.6), 0 0 24px rgba(245, 158, 11, 0.3)'
  }
  return colors[key]
}

onMounted(() => {
  timer = setInterval(() => {
    production.value += Math.floor(Math.random() * 7)
    yieldRate.value = +(yieldRate.value + (Math.random() - 0.5) * 0.3).toFixed(1)
    utilization.value = +(utilization.value + (Math.random() - 0.5) * 0.4).toFixed(1)
  }, 3000)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<style scoped>
.kpi-row {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  padding: 0 16px;
}
.kpi-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 110px;
}
.kpi-value {
  font-family: 'Orbitron', monospace;
  font-size: 28px;
  font-weight: 700;
  color: var(--kpi-value-color);
  line-height: 1;
  transition: color 0.3s ease, text-shadow 0.3s ease;
}
.kpi-suffix {
  font-size: 15px;
  font-weight: 500;
}
.kpi-label {
  font-size: 11px;
  color: var(--kpi-label-color);
  margin-top: 2px;
  line-height: 1.2;
  letter-spacing: 1px;
  text-align: center;
  transition: color 0.3s ease;
}
.kpi-unit {
  font-size: 10px;
  color: var(--kpi-unit-color);
  margin-top: 1px;
  line-height: 1.2;
  text-align: center;
  transition: color 0.3s ease;
}
.kpi-unit-pcs {
  font-size: 13px;
  font-weight: 500;
  color: var(--kpi-label-color);
  margin-left: 3px;
  transition: color 0.3s ease;
}
.kpi-divider {
  width: 1px;
  height: 40px;
  background: linear-gradient(to bottom, transparent, var(--kpi-divider-color), transparent);
}
</style>
