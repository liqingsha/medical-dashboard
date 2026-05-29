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
    title: {
      text: '设备多维参数评价',
      left: 'center',
      top: 8,
      textStyle: { color: '#94a3b8', fontSize: 13 }
    },
    radar: {
      center: ['50%', '55%'],
      radius: '60%',
      indicator: [
        { name: '温度', max: 100 }, { name: '压力', max: 100 },
        { name: '功率', max: 100 }, { name: '转速', max: 100 }, { name: '寿命', max: 100 }
      ],
      splitNumber: 4,
      splitArea: { show: false },
      axisLine: {
        lineStyle: { color: 'rgba(60, 120, 220, 0.45)', width: 2 }
      },
      splitLine: {
        lineStyle: { color: 'rgba(20, 60, 140, 0.18)', width: 0.5 }
      },
      axisName: { color: '#94a3b8', fontSize: 11 }
    },
    series: [{
      type: 'radar',
      data: [{ value: store.deviceParams, name: '当前参数' }],
      areaStyle: {
        color: new echarts.graphic.RadialGradient(0.5, 0.5, 0.6, [
          { offset: 0, color: 'rgba(96, 165, 250, 0.5)' },
          { offset: 0.6, color: 'rgba(96, 165, 250, 0.15)' },
          { offset: 1, color: 'rgba(96, 165, 250, 0.02)' }
        ])
      },
      lineStyle: { color: '#60a5fa', width: 2 },
      symbol: 'none'
    }]
  })
})
watch(() => store.deviceParams, (val) => chartInstance.value?.setOption({ series: [{ data: [{ value: val }] }] }), { deep: true })
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
}
</style>