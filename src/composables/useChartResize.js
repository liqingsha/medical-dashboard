// src/composables/useChartResize.js
import { onMounted, onUnmounted } from 'vue'

/**
 * Echarts 自动自适应 Hook
 * @param {Ref} chartInstance Echarts 实例的引用
 */
export function useChartResize(chartInstance) {
  // 窗口大小变化时的回调
  const handleResize = () => {
    chartInstance.value && chartInstance.value.resize()
  }

  onMounted(() => {
    // 监听窗口变化
    window.addEventListener('resize', handleResize)
  })

  onUnmounted(() => {
    // 移除监听
    window.removeEventListener('resize', handleResize)
    // 销毁实例，防止内存泄漏
    if (chartInstance.value) {
      chartInstance.value.dispose()
      chartInstance.value = null
    }
  })
}