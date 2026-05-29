<template>
  <div ref="chartRef" class="chart-container"></div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import * as echarts from 'echarts'
import { useChartResize } from '../composables/useChartResize'
import { useMonitorStore } from '../store/monitor'

const chartRef = ref(null)
const chartInstance = ref(null)
const store = useMonitorStore()

useChartResize(chartInstance)

const COLORS = ['#10b981', '#64748b', '#ef4444']

watch(() => store.deviceStatus, (newData) => {
  if (chartInstance.value) {
    chartInstance.value.setOption({
      series: [{
        data: newData.map((item, index) => ({
          ...item,
          itemStyle: { color: COLORS[index] }
        }))
      }]
    })
  }
}, { deep: true })

onMounted(() => {
  chartInstance.value = echarts.init(chartRef.value)
  chartInstance.value.setOption({
    title: {
      text: '设备运行状态占比',
      left: 'center',
      top: 8,
      textStyle: { color: '#94a3b8', fontSize: 13 }
    },
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: {
      orient: 'horizontal',
      bottom: '2%',
      textStyle: { color: '#94a3b8', fontSize: 11 },
      itemWidth: 10,
      itemHeight: 10,
      itemGap: 16
    },
    series: [{
      type: 'pie',
      radius: ['45%', '68%'],
      center: ['50%', '48%'],
      avoidLabelOverlap: true,
      label: {
        show: true,
        position: 'outside',
        minMargin: 5,
        edgeDistance: 10,
        color: '#cbd5e1',
        fontSize: 11,
        formatter: '{b}\n{d}%'
      },
      labelLine: {
        length: 15,
        length2: 20,
        lineStyle: { color: '#64748b' }
      },
      emphasis: {
        label: { fontSize: 14, fontWeight: 'bold' }
      },
      data: store.deviceStatus.map((item, i) => ({
        ...item,
        itemStyle: { color: COLORS[i] }
      }))
    }]
  })
})
</script>

<style scoped>
.chart-container { width: 100%; height: 100%; }
</style>
