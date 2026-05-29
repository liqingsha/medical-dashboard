<template>
  <div ref="chartRef" class="chart-container"></div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import * as echarts from 'echarts'
import { useChartResize } from '../composables/useChartResize'
import { useMonitorStore } from '../store/monitor'

const chartRef = ref(null)
const chartInstance = ref(null)
const store = useMonitorStore()

useChartResize(chartInstance)

const theme = computed(() => ({
  gridLine: {
    color: store.isDark ? 'rgba(90,90,90,0.35)' : 'rgba(170,170,170,0.3)',
    type: 'dashed',
    width: 1
  },
  axisLine: {
    color: store.isDark ? '#555' : '#cbd5e1',
    width: 1.5
  },
  titleColor: store.isDark ? '#60a5fa' : '#2563eb',
  labelColor: store.isDark ? '#ffffff' : '#1e293b'
}))

const buildLinesData = (data) => {
  const find = (name) => data.find(d => d.name === name)
  const m1 = find('1号数控机床')
  const ra = find('冲压机器人A')
  const wc = find('激光焊接机C')
  if (!m1 || !ra || !wc) return []
  return [
    { coords: [[m1.value[0], m1.value[1]], [ra.value[0], ra.value[1]]] },
    { coords: [[ra.value[0], ra.value[1]], [wc.value[0], wc.value[1]]] },
  ]
}

const buildSeries = (data) => {
  const normalDevices = data.filter(d => d.status !== 'fault')
  const faultDevices = data.filter(d => d.status === 'fault')
  return [
    {
      name: '物料输送流',
      type: 'lines',
      coordinateSystem: 'cartesian2d',
      data: buildLinesData(data),
      polyline: false,
      lineStyle: { color: 'rgba(30, 80, 180, 0.35)', width: 1.5, type: 'dashed' },
      effect: {
        show: true,
        period: 4,
        symbol: 'circle',
        symbolSize: 4,
        color: 'rgba(60, 140, 240, 0.55)',
        trailLength: 0.25
      },
      zlevel: 0
    },
    {
      name: '正常设备',
      type: 'effectScatter',
      coordinateSystem: 'cartesian2d',
      data: normalDevices,
      symbolSize: (val) => val[2] / 5 + 12,
      showEffectOn: 'render',
      rippleEffect: { brushType: 'stroke', scale: 3.5, color: '#00d4ff', period: 3.5 },
      label: {
        show: true,
        formatter: '{b}',
        position: 'bottom',
        distance: 10,
        color: theme.value.labelColor,
        fontSize: 12
      },
      itemStyle: {
        color: '#00d4ff',
        shadowBlur: 15,
        shadowColor: 'rgba(0,212,255,0.5)'
      },
      zlevel: 1
    },
    {
      name: '故障设备',
      type: 'effectScatter',
      coordinateSystem: 'cartesian2d',
      data: faultDevices,
      symbolSize: (val) => val[2] / 5 + 16,
      showEffectOn: 'render',
      rippleEffect: { brushType: 'stroke', scale: 5.5, color: '#FF6B00', period: 1 },
      label: {
        show: true,
        formatter: '{b}',
        position: 'bottom',
        distance: 12,
        color: theme.value.labelColor,
        fontSize: 12,
        fontWeight: 'bold'
      },
      itemStyle: {
        color: '#FF6B00',
        shadowBlur: 22,
        shadowColor: 'rgba(255,107,0,0.8)'
      },
      zlevel: 2
    }
  ]
}

const buildOption = () => ({
  backgroundColor: 'transparent',
  title: {
    text: '智能工厂一号车间设备状态图',
    left: 'center',
    top: '20',
    textStyle: { color: theme.value.titleColor, fontSize: 16 }
  },
  grid: { left: 40, right: 40, top: 60, bottom: 30 },
  xAxis: {
    show: true,
    type: 'value',
    min: 0,
    max: 100,
    splitLine: { show: true, lineStyle: theme.value.gridLine },
    axisLine: { show: true, lineStyle: theme.value.axisLine },
    axisLabel: { show: false },
    axisTick: { show: false }
  },
  yAxis: {
    show: true,
    type: 'value',
    min: 0,
    max: 100,
    splitLine: { show: true, lineStyle: theme.value.gridLine },
    axisLine: { show: true, lineStyle: theme.value.axisLine },
    axisLabel: { show: false },
    axisTick: { show: false }
  },
  series: buildSeries(store.deviceLocations)
})

const initChart = () => {
  chartInstance.value = echarts.init(chartRef.value)
  chartInstance.value.setOption(buildOption())
}

watch(() => store.deviceLocations, (newData) => {
  chartInstance.value?.setOption({ series: buildSeries(newData) })
}, { deep: true })

watch(() => store.isDark, () => {
  if (chartInstance.value) {
    chartInstance.value.setOption(buildOption(), true)
    chartInstance.value.resize()
  }
})

onMounted(initChart)
</script>

<style scoped>
.chart-container { width: 100%; height: 100%; background: var(--chart-center-bg); transition: background 0.3s ease; }
</style>