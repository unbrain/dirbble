import { createApp } from 'vue'

import './style.css'
import './assets/index.scss'
import App from './App.vue'
import router from './router'
import libs from './libs'
import { useRem } from './utils/flexible'
import pinia from './store'

useRem();
createApp(App).use(router).use(libs).use(pinia).mount('#app')
