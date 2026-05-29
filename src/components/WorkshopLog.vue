<template>
  <div class="log-panel">
    <div class="log-header">车间实时动态流水日志</div>
    <div class="log-container" ref="containerRef">
      <TransitionGroup name="log" tag="div" class="log-list">
        <div v-for="item in visibleLogs" :key="item.id" :class="logClass(item)">
          <span class="log-dot" />
          <span class="log-time">{{ item.time }}</span>
          <span class="log-msg">{{ item.text }}</span>
        </div>
      </TransitionGroup>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { useMonitorStore } from '../store/monitor'

const store = useMonitorStore()
const containerRef = ref(null)

const visibleLogs = computed(() => store.workshopLogs.slice(-20))

const logClass = (item) => {
  const critical = item.text.includes('警告') || item.text.includes('触发')
  if (critical) return 'log-item critical'
  return `log-item ${item.level}`
}

watch(() => store.workshopLogs.length, async () => {
  await nextTick()
  if (containerRef.value) {
    containerRef.value.scrollTo({ top: containerRef.value.scrollHeight, behavior: 'smooth' })
  }
})
</script>

<style scoped>
.log-panel {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.log-header {
  flex-shrink: 0;
  text-align: center;
  color: #94a3b8;
  font-size: 13px;
  padding: 14px 0 10px;
  letter-spacing: 1px;
}
.log-container {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none;
  mask-image: linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%);
}
.log-container::-webkit-scrollbar { display: none; }
.log-list {
  display: flex;
  flex-direction: column;
  padding: 0 12px;
}
.log-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 7px 0;
  border-bottom: 1px solid rgba(51, 65, 85, 0.3);
  font-size: 12px;
  line-height: 1.5;
}
.log-dot {
  flex-shrink: 0;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  margin-top: 5px;
}
.log-item.normal .log-dot {
  background: #64748b;
  box-shadow: 0 0 4px rgba(100, 116, 139, 0.5);
}
.log-item.warn .log-dot {
  background: #f59e0b;
  box-shadow: 0 0 6px rgba(245, 158, 11, 0.6);
}
.log-time {
  flex-shrink: 0;
  color: #475569;
  font-family: monospace;
  font-size: 11px;
  min-width: 58px;
}
.log-item.normal .log-msg { color: #94a3b8; }
.log-item.warn .log-msg { color: #f59e0b; }

.log-item.critical {
  background: rgba(255, 51, 51, 0.08);
  border-radius: 3px;
  padding-left: 8px;
  padding-right: 8px;
}
.log-item.critical .log-dot {
  background: #ff3333;
  box-shadow: 0 0 8px rgba(255, 51, 51, 0.7);
}
.log-item.critical .log-msg { color: #ff3333; }

/* TransitionGroup */
.log-enter-active { transition: all 0.5s ease-out; }
.log-enter-from {
  opacity: 0;
  transform: translateY(24px);
}
.log-move {
  transition: transform 0.5s ease;
}
.log-leave-active {
  transition: all 0.3s ease-in;
  position: absolute;
}
.log-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
