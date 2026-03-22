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
    grid: { top: '15%', left: '15%', right: '5%', bottom: '15%' },
    xAxis: { type: 'category', data: ['放射', '门诊', '急诊', '化验', '住院'], axisLabel: { color: '#94a3b8' } },
    yAxis: { type: 'value', splitLine: { show: false } },
    series: [{
      data: store.departmentEnergy,
      type: 'bar',
      barWidth: '40%',
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#c084fc' },
          { offset: 1, color: '#7c3aed' }
        ]),
        borderRadius: [4, 4, 0, 0]
      }
    }]
  })
})
watch(() => store.departmentEnergy, (val) => chartInstance.value?.setOption({ series: [{ data: val }] }), { deep: true })
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
}
</style>