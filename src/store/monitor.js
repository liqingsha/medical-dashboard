// src/store/monitor.js
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMonitorStore = defineStore('monitor', () => {
  // 1. 定义状态：饼图的数据
  const deviceStatus = ref([
    { value: 1048, name: '在线运行' },
    { value: 300, name: '离线待机' },
    { value: 150, name: '故障维修' }
  ])
  // 核心设备分布数据
 const deviceLocations = ref([
  { name: '核磁共振 A', value: [20, 30, 80] }, 
  { name: 'CT扫描仪 B', value: [50, 70, 60] },
  { name: '放射科设备 C', value: [80, 40, 90] },
  { name: '手术室监控 D', value: [35, 85, 70] }
])
    // 折线图数据 (告警趋势)
  const alarmTrend = ref([12, 18, 15, 25, 22, 30, 28])
  
  // 柱状图数据 (科室耗能)
  const departmentEnergy = ref([85, 72, 90, 65, 50])

  // 雷达图数据 (设备参数)
  const deviceParams = ref([80, 90, 70, 85, 75])

  // 2. 模拟从后端获取/更新数据的方法
  const updateMockData = () => {
    // 模拟在线人数的小范围波动
    deviceStatus.value = deviceStatus.value.map(item => ({
      ...item,
      // 随机增减 -20 到 20 之间的数值，但不小于 0
      value: Math.max(0, item.value + Math.floor(Math.random() * 41) - 20)
    }))
    console.log('数据已更新:', deviceStatus.value[0].value)
    // 随机更新折线图 (末尾加一个新数，去掉第一个)
    alarmTrend.value.shift()
    alarmTrend.value.push(Math.floor(Math.random() * 20) + 10)

    // 随机更新柱状图
    departmentEnergy.value = departmentEnergy.value.map(v => Math.max(10, v + Math.floor(Math.random() * 11) - 5))
    
    // 随机更新雷达图
    deviceParams.value = deviceParams.value.map(v => Math.max(20, v + Math.floor(Math.random() * 11) - 5))
  }
  // 模拟位置点的轻微抖动，让大屏看起来是“活的”
  const updateLocations = () => {
  deviceLocations.value = deviceLocations.value.map(item => ({
    ...item,
    value: [item.value[0], item.value[1], Math.floor(Math.random() * 100)]
  }))
}

  return {
    deviceStatus, 
    deviceLocations, 
    alarmTrend, 
    departmentEnergy, 
    deviceParams,
    updateMockData, 
    updateLocations
  }
})