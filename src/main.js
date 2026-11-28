import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { sembrarDatos } from './db/seed'
sembrarDatos().catch(e=>console.error('Error al sembrar datos',e)).finally(()=>createApp(App).use(router).mount('#app'))
