<template>
  <div ref="chartRef" class="chart-container">
    <div v-if="store.cncOverloadAlarm" class="alarm-overlay">⚠ 主轴过载</div>
  </div>
</template>
<script setup>
import { ref, onMounted, watch } from 'vue'
import * as echarts from 'echarts'
import { useChartResize } from '../composables/useChartResize'
import { useMonitorStore } from '../store/monitor'

const chartRef = ref(null), chartInstance = ref(null), store = useMonitorStore()
useChartResize(chartInstance)

const X_LABELS = Array.from({ length: 20 }, (_, i) => {
  const sec = (i - 19) * 3
  return sec === 0 ? '现在' : sec + 's'
})

const buildSeries = (data, isAlarm) => ({
  data,
  type: 'line',
  smooth: false,
  lineStyle: { color: isAlarm ? '#ef4444' : '#f59e0b', width: 2 },
  areaStyle: {
    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color: isAlarm ? 'rgba(239,68,68,0.45)' : 'rgba(245,158,11,0.2)' },
      { offset: 1, color: 'rgba(245,158,11,0)' }
    ])
  },
  symbol: 'circle',
  symbolSize: 6,
  markLine: {
    silent: false,
    symbol: 'none',
    data: [{
      yAxis: 60,
      lineStyle: {
        color: isAlarm ? '#ff2222' : '#ef4444',
        width: isAlarm ? 3 : 2,
        type: isAlarm ? 'solid' : 'dashed'
      },
      label: {
        formatter: isAlarm ? '⚠ 过载警告 60Hz' : '过载警告线 60Hz',
        position: 'end',
        color: isAlarm ? '#ff2222' : '#ef4444',
        fontSize: isAlarm ? 13 : 11,
        fontWeight: isAlarm ? 'bold' : 'normal'
      }
    }]
  },
  markPoint: isAlarm ? {
    data: [{
      name: '过载',
      coord: [data.length - 1, data[data.length - 1]],
      value: data[data.length - 1] + ' Hz',
      symbol: 'pin',
      symbolSize: 44,
      itemStyle: { color: '#ef4444' },
      label: { color: '#fff', fontSize: 11 }
    }]
  } : undefined
})

onMounted(() => {
  chartInstance.value = echarts.init(chartRef.value)
  chartInstance.value.setOption({
    title: {
      text: 'CNC主轴振动频率实时监控（Hz）',
      left: 'center',
      top: 8,
      textStyle: { color: '#94a3b8', fontSize: 13 }
    },
    grid: { top: '20%', left: '10%', right: '14%', bottom: '15%' },
    xAxis: {
      type: 'category',
      data: X_LABELS,
      axisLine: { lineStyle: { color: '#475569' } },
      axisLabel: { color: '#64748b', fontSize: 10, interval: 4 }
    },
    yAxis: {
      type: 'value',
      name: 'Hz',
      nameTextStyle: { color: '#64748b' },
      min: 40,
      max: 72,
      splitLine: { lineStyle: { color: '#1e293b' } },
      axisLabel: { color: '#64748b' }
    },
    series: [buildSeries(store.cncVibration, store.cncOverloadAlarm)]
  })
})

watch(
  () => [store.cncVibration, store.cncOverloadAlarm],
  ([data, isAlarm]) => {
    chartInstance.value?.setOption({
      series: [buildSeries(data, isAlarm)]
    })
  },
  { deep: true }
)
</script>
<style scoped>
.chart-container { width: 100%; height: 100%; position: relative; }
.alarm-overlay {
  position: absolute;
  top: 4px;
  right: 12px;
  padding: 3px 10px;
  background: rgba(239, 68, 68, 0.85);
  color: #fff;
  font-size: 12px;
  font-weight: bold;
  border-radius: 3px;
  animation: blink 0.6s ease-in-out infinite alternate;
  z-index: 10;
  pointer-events: none;
}
@keyframes blink {
  from { opacity: 1; }
  to { opacity: 0.3; }
}
</style>
