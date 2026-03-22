import { createApp } from 'vue'
import { createPinia } from 'pinia' // 👈 引入 pinia
import './style.css'
import App from './App.vue'

const app = createApp(App)
const pinia = createPinia() // 👈 创建 pinia 实例

app.use(pinia) // 👈 挂载到 app 上
app.mount('#app')