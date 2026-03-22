<template><div ref="chartRef" class="chart-container"></div></template>
<script setup>
import { ref, onMounted, watch } from 'vue'
import * as echarts from 'echarts'
import { useChartResize } from '../composables/useChartResize'
import { useMonitorStore } from '../store/monitor'

const chartRef = ref(null), chartInstance = ref(null), store = useMonitorStore()
useChartResize(chartInstance)

onMounted(() => {
  chartInstance.value = echarts.init(chartRef.value)
  chartInstance.value.setOption({
    grid: { top: '15%', left: '10%', right: '5%', bottom: '15%' },
    xAxis: { type: 'category', data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'], axisLine: { lineStyle: { color: '#475569' } } },
    yAxis: { type: 'value', splitLine: { lineStyle: { color: '#1e293b' } } },
    series: [{
      data: store.alarmTrend,
      type: 'line',
      smooth: true,
      lineStyle: { color: '#ef4444', width: 3 },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(239, 68, 68, 0.4)' },
          { offset: 1, color: 'rgba(239, 68, 68, 0)' }
        ])
      },
      symbol: 'none'
    }]
  })
})
watch(() => store.alarmTrend, (val) => chartInstance.value?.setOption({ series: [{ data: val }] }), { deep: true })
</script>
<style scoped>.chart-container { width: 100%; height: 100%; }</style>