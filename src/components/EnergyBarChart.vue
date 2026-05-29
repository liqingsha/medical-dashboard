<template><div ref="chartRef" class="chart-container"></div></template>
<script setup>
import { ref, onMounted, watch } from 'vue'
import * as echarts from 'echarts'
import { useChartResize } from '../composables/useChartResize'
import { useMonitorStore } from '../store/monitor'

const chartRef = ref(null), chartInstance = ref(null), store = useMonitorStore()
useChartResize(chartInstance)

const computeYMax = (data) => Math.ceil(Math.max(...data, 100) + 20)

onMounted(() => {
  chartInstance.value = echarts.init(chartRef.value)
  chartInstance.value.setOption({
    title: {
      text: '今日生产达标率',
      left: 'center',
      top: 8,
      textStyle: { color: '#94a3b8', fontSize: 13 }
    },
    grid: { top: '32%', left: '15%', right: '5%', bottom: '15%' },
    xAxis: { type: 'category', data: ['冲压车间', '焊装车间', '涂装车间', '总装车间'], axisLabel: { color: '#94a3b8' } },
    yAxis: { type: 'value', max: computeYMax(store.departmentEnergy), splitLine: { lineStyle: { color: '#1e293b' } } },
    series: [{
      data: store.departmentEnergy,
      type: 'bar',
      barWidth: '40%',
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#FFD700' },
          { offset: 1, color: '#B87333' }
        ]),
        borderRadius: [4, 4, 0, 0]
      },
      label: {
        show: true,
        position: 'top',
        color: '#FFD700',
        fontSize: 12,
        formatter: '{c}%'
      }
    }]
  })
})
watch(() => store.departmentEnergy, (val) => {
  chartInstance.value?.setOption({
    yAxis: { max: computeYMax(val) },
    series: [{ data: val }]
  })
}, { deep: true })
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
}
</style>