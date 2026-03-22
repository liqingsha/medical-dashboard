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

const initChart = () => {
  chartInstance.value = echarts.init(chartRef.value)
  const option = {
    backgroundColor: 'transparent',
    title: {
      text: '核心设备分布实时状态',
      left: 'center',
      top: '20',
      textStyle: { color: '#60a5fa', fontSize: 16 }
    },
    xAxis: { 
    show: false, 
    type: 'value', // 👈 明确指定为数值轴
    min: 0, 
    max: 100 
  },
  yAxis: { 
    show: false, 
    type: 'value', // 👈 明确指定为数值轴
    min: 0, 
    max: 100 
  },
    series: [
      {
        type: 'effectScatter', // 👈 涟漪特效散点图
        coordinateSystem: 'cartesian2d',
        data: store.deviceLocations,
        symbolSize: (val) => val[2] / 5 + 10, // 根据状态值决定点的大小
        showEffectOn: 'render',
        rippleEffect: { brushType: 'stroke', scale: 4, color: '#60a5fa' },
        label: {
          show: true,
          formatter: '{b}',
          position: 'right',
          color: '#fff'
        },
        itemStyle: {
          color: '#60a5fa',
          shadowBlur: 10,
          shadowColor: '#333'
        },
        zlevel: 1
      }
    ]
  }
  chartInstance.value.setOption(option)
}

watch(() => store.deviceLocations, (newData) => {
  chartInstance.value?.setOption({
    series: [{ data: newData }]
  })
}, { deep: true })

onMounted(initChart)
</script>

<style scoped>
.chart-container { width: 100%; height: 100%; background: url('https://vfiles.gtimg.cn/vupload/20210625/6f87531624592759853.png') no-repeat center; background-size: 80% auto; }
</style>