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
    radar: {
      indicator: [
        { name: '温度', max: 100 }, { name: '压力', max: 100 },
        { name: '功率', max: 100 }, { name: '转速', max: 100 }, { name: '寿命', max: 100 }
      ],
      splitArea: { show: false },
      axisLine: { lineStyle: { color: '#475569' } }
    },
    series: [{
      type: 'radar',
      data: [{ value: store.deviceParams, name: '当前参数' }],
      areaStyle: { color: 'rgba(96, 165, 250, 0.3)' },
      lineStyle: { color: '#60a5fa' },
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