// src/store/monitor.js
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMonitorStore = defineStore('monitor', () => {
  // 主题状态
  const isDark = ref(true)
  const toggleTheme = () => {
    isDark.value = !isDark.value
    document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
  }

  // 1. 定义状态：饼图的数据
  const deviceStatus = ref([
    { value: 1048, name: '在线运行' },
    { value: 300, name: '离线待机' },
    { value: 150, name: '故障维修' }
  ])
  // 智能工厂一号车间设备状态数据
 const deviceLocations = ref([
  { name: '1号数控机床', value: [25, 35, 85], status: 'normal' },
  { name: '冲压机器人A', value: [55, 65, 70], status: 'normal' },
  { name: '激光焊接机C', value: [75, 45, 25], status: 'fault' }
])
    // CNC主轴振动频率数据 (锯齿波 45-55Hz)
  const generateCncData = (count = 20) => {
    const data = []
    let val = 47 + Math.random() * 5
    for (let i = 0; i < count; i++) {
      val += 0.7 + Math.random() * 1.3
      if (val >= 55.5) val = 45 + Math.random() * 2
      data.push(+val.toFixed(1))
    }
    return data
  }
  const cncVibration = ref(generateCncData())
  const cncOverloadAlarm = ref(false)
  let alarmTimer = null

  // 柱状图数据 (车间生产达标率)
  const departmentEnergy = ref([92, 88, 95, 78])

  // 雷达图数据 (设备参数)
  const deviceParams = ref([80, 90, 70, 85, 75])

  // 车间实时动态流水日志
  let logIdCounter = 0
  const workshopLogs = ref([])
  const LOG_TEMPLATES = [
    { text: '1号数控机床 正常完成切削任务，良品检测通过。', level: 'normal' },
    { text: '冲压机器人A 高速冲压中，模具温度正常。', level: 'normal' },
    { text: '激光焊接机C 触发气体压力微幅波动预警。', level: 'warn' },
    { text: 'AGV小车 #02 正在运送成品至总装车间。', level: 'normal' },
    { text: '涂装车间 完成今日第3批次喷涂作业。', level: 'normal' },
    { text: '焊装车间 电流参数瞬时超限，已自动回调。', level: 'warn' },
    { text: '总装线 传送带速度正常，节拍稳定。', level: 'normal' },
    { text: '质检工位 #A7 良品率持续达标（99.2%）。', level: 'normal' },
    { text: '空压机 #03 润滑油位偏低，建议巡检。', level: 'warn' },
    { text: 'AGV小车 #05 充电完成，恢复物料配送。', level: 'normal' },
    { text: '冲压车间 完成模具切换，耗时3.2分钟。', level: 'normal' },
    { text: '数控机床 #2 刀具寿命预警，剩余12%已排入换刀计划。', level: 'warn' },
    { text: '3号机械臂 抓取力矩校准完毕，精度达标。', level: 'normal' },
    { text: '总装车间 下线第1285台成品，今日计划完成率82%。', level: 'normal' },
  ]
  const addWorkshopLog = () => {
    const tpl = LOG_TEMPLATES[Math.floor(Math.random() * LOG_TEMPLATES.length)]
    const now = new Date()
    const h = String(now.getHours()).padStart(2, '0')
    const m = String(now.getMinutes()).padStart(2, '0')
    const s = String(now.getSeconds()).padStart(2, '0')
    const log = { id: ++logIdCounter, text: tpl.text, level: tpl.level, time: `${h}:${m}:${s}` }
    workshopLogs.value = [...workshopLogs.value.slice(-49), log]
  }
  // 初始化填充 12 条
  for (let i = 0; i < 12; i++) addWorkshopLog()

  // 2. 模拟从后端获取/更新数据的方法
  const updateMockData = () => {
    // 模拟在线人数的小范围波动
    deviceStatus.value = deviceStatus.value.map(item => ({
      ...item,
      // 随机增减 -20 到 20 之间的数值，但不小于 0
      value: Math.max(0, item.value + Math.floor(Math.random() * 41) - 20)
    }))
    console.log('数据已更新:', deviceStatus.value[0].value)
    // CNC主轴振动频率锯齿波更新
    const arr = cncVibration.value
    const lastVal = arr[arr.length - 1]
    let newVal
    if (Math.random() < 0.12) {
      newVal = 60 + Math.random() * 7
      cncOverloadAlarm.value = true
      if (alarmTimer) clearTimeout(alarmTimer)
      alarmTimer = setTimeout(() => {
        cncOverloadAlarm.value = false
        alarmTimer = null
      }, 2000)
    } else {
      newVal = lastVal + 0.7 + Math.random() * 1.3
      if (newVal >= 55.5) newVal = 45 + Math.random() * 2
    }
    cncVibration.value = [...arr.slice(1), +newVal.toFixed(1)]

    // 随机更新柱状图
    departmentEnergy.value = departmentEnergy.value.map(v => Math.max(10, v + Math.floor(Math.random() * 11) - 5))
    
    // 随机更新雷达图
    deviceParams.value = deviceParams.value.map(v => Math.max(20, v + Math.floor(Math.random() * 11) - 5))
  }
  // 模拟设备状态波动，偶尔触发故障/恢复
  const updateLocations = () => {
  deviceLocations.value = deviceLocations.value.map(item => {
    const newVal = Math.floor(Math.random() * 100)
    let newStatus = item.status
    if (Math.random() < 0.12) {
      newStatus = item.status === 'fault' ? 'normal' : 'fault'
    }
    return {
      ...item,
      value: [item.value[0], item.value[1], newVal],
      status: newStatus
    }
  })
}

  return {
    isDark,
    toggleTheme,
    deviceStatus,
    deviceLocations,
    cncVibration,
    cncOverloadAlarm,
    departmentEnergy,
    deviceParams,
    workshopLogs,
    updateMockData,
    updateLocations,
    addWorkshopLog
  }
})