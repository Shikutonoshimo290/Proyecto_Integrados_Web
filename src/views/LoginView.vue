<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth, RUTA_INICIO } from '../composables/useAuth'
import { restablecerDatos } from '../db/seed'
const router=useRouter(),{login}=useAuth()
const correo=ref(''),clave=ref(''),error=ref(''),cargando=ref(false)
async function ingresar(){error.value='';cargando.value=true;try{const u=await login(correo.value,clave.value);router.push(RUTA_INICIO[u.rol])}catch(e){error.value=e.message}finally{cargando.value=false}}
async function reiniciar(){if(confirm('Se borrarán todos los datos y se cargarán los datos de prueba. ¿Continuar?'))await restablecerDatos()}
</script>
<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-100 p-4">
    <form class="bg-white p-6 rounded-xl shadow w-full max-w-sm space-y-4" @submit.prevent="ingresar">
      <h1 class="text-2xl font-bold text-center">Reservas de Laboratorios</h1>
      <input v-model="correo" type="email" placeholder="Correo" required class="w-full border rounded px-3 py-2" />
      <input v-model="clave" type="password" placeholder="Contraseña" required class="w-full border rounded px-3 py-2" />
      <p v-if="error" class="text-red-600 text-sm">{{ error }}</p>
      <button type="submit" :disabled="cargando" class="w-full bg-blue-700 text-white rounded py-2 disabled:opacity-50">{{ cargando?'Ingresando...':'Ingresar' }}</button>
      <div class="text-xs text-slate-500 border-t pt-3 space-y-1"><p class="font-semibold">Usuarios de prueba</p><p>Admin: admin@lab.edu / admin123</p><p>Docente: docente@lab.edu / docente123</p><p>Estudiante: estudiante@lab.edu / estudiante123</p></div>
      <button type="button" class="text-xs text-blue-700 hover:underline" @click="reiniciar">Restablecer datos de prueba</button>
    </form>
  </div>
</template>
