<template>
  <div ref="chartRef" class="chart-container"></div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue' // 👈 引入 watch
import * as echarts from 'echarts'
import { useChartResize } from '../composables/useChartResize'
import { useMonitorStore } from '../store/monitor' // 👈 引入 store

const chartRef = ref(null)
const chartInstance = ref(null)
const store = useMonitorStore()

useChartResize(chartInstance)

// 核心逻辑：监听 store 中的数据变化，实时更新图表
watch(
  () => store.deviceStatus, 
  (newData) => {
    if (chartInstance.value) {
      // Echarts 的 setOption 是增量更新的，非常高效
      chartInstance.value.setOption({
        series: [{
          data: newData.map((item, index) => ({
            ...item,
            // 保持之前的颜色配置
            itemStyle: { 
              color: index === 0 ? '#10b981' : index === 1 ? '#64748b' : '#ef4444' 
            }
          }))
        }]
      })
    }
  }, 
  { deep: true } // 因为是数组内部值的变化，需要开启深度监听
)

onMounted(() => {
  chartInstance.value = echarts.init(chartRef.value)
  // 初始化渲染
  const option = {
    tooltip: { trigger: 'item' },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      data: store.deviceStatus // 使用 store 的初始值
    }]
  }
  chartInstance.value.setOption(option)
})
</script>

<style scoped>
.chart-container { width: 100%; height: 100%; }
</style>