<script setup>
import { ref, computed, onMounted } from 'vue'
import { laboratorioService } from '../../services/laboratorioService'
import { ESTADOS_LABORATORIO } from '../../utils/constantes'

const laboratorios = ref([]), error = ref(''), mensaje = ref('')
const formVacio = () => ({ id: null, nombre: '', ubicacion: '', capacidad: 1, software: '', foto: '', estado: 'disponible' })
const form = ref(formVacio())
const editando = computed(() => form.value.id !== null)

async function cargar() { laboratorios.value = await laboratorioService.listar() }
onMounted(cargar)

async function guardar() {
  error.value = ''; mensaje.value = ''
  try {
    if (editando.value) { await laboratorioService.actualizar(form.value.id, form.value); mensaje.value = 'Laboratorio actualizado' }
    else { await laboratorioService.crear(form.value); mensaje.value = 'Laboratorio creado' }
    form.value = formVacio()
    await cargar()
  } catch (e) { error.value = e.message }
}
function editar(l) { form.value = { ...l }; error.value = ''; mensaje.value = ''; window.scrollTo({ top: 0, behavior: 'smooth' }) }
function cancelar() { form.value = formVacio() }
async function eliminar(l) {
  if (!confirm(`¿Eliminar el laboratorio ${l.nombre}?`)) return
  error.value = ''; mensaje.value = ''
  try { await laboratorioService.eliminar(l.id); mensaje.value = 'Laboratorio eliminado'; await cargar() }
  catch (e) { error.value = e.message }
}
</script>

<template>
  <section class="space-y-6">
    <h2 class="text-xl font-bold">Gestión de laboratorios</h2>

    <form class="bg-white p-4 rounded-xl shadow grid gap-3 sm:grid-cols-2" @submit.prevent="guardar">
      <h3 class="sm:col-span-2 font-semibold">{{ editando ? 'Editar laboratorio' : 'Nuevo laboratorio' }}</h3>
      <input v-model="form.nombre" placeholder="Nombre" class="border rounded px-3 py-2" />
      <input v-model="form.ubicacion" placeholder="Ubicación (edificio y piso)" class="border rounded px-3 py-2" />
      <input v-model.number="form.capacidad" type="number" min="1" placeholder="Capacidad (puestos)" class="border rounded px-3 py-2" />
      <select v-model="form.estado" class="border rounded px-3 py-2">
        <option v-for="e in ESTADOS_LABORATORIO" :key="e" :value="e">{{ e }}</option>
      </select>
      <input v-model="form.software" placeholder="Software instalado (separado por comas)" class="sm:col-span-2 border rounded px-3 py-2" />
      <input v-model="form.foto" placeholder="URL de la foto (opcional)" class="sm:col-span-2 border rounded px-3 py-2" />
      <p v-if="error" class="sm:col-span-2 text-red-600 text-sm">{{ error }}</p>
      <p v-if="mensaje" class="sm:col-span-2 text-green-700 text-sm">{{ mensaje }}</p>
      <div class="sm:col-span-2 flex gap-2">
        <button class="bg-blue-700 text-white rounded px-4 py-2">{{ editando ? 'Guardar cambios' : 'Crear laboratorio' }}</button>
        <button v-if="editando" type="button" class="border rounded px-4 py-2" @click="cancelar">Cancelar</button>
      </div>
    </form>

    <div class="bg-white p-4 rounded-xl shadow overflow-x-auto">
      <h3 class="font-semibold mb-3">Laboratorios registrados ({{ laboratorios.length }})</h3>
      <table class="w-full text-sm text-left">
        <thead class="border-b text-slate-500">
          <tr><th class="py-2">Foto</th><th>Nombre</th><th>Ubicación</th><th>Capacidad</th><th>Software</th><th>Estado</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          <tr v-for="l in laboratorios" :key="l.id" class="border-b last:border-0">
            <td class="py-2"><img v-if="l.foto" :src="l.foto" alt="" class="h-10 w-14 object-cover rounded" /><span v-else class="text-slate-400">-</span></td>
            <td class="font-medium">{{ l.nombre }}</td>
            <td>{{ l.ubicacion }}</td>
            <td>{{ l.capacidad }}</td>
            <td class="max-w-xs">{{ l.software || '-' }}</td>
            <td><span :class="l.estado === 'disponible' ? 'text-green-700' : 'text-amber-600'">{{ l.estado }}</span></td>
            <td class="space-x-3 whitespace-nowrap">
              <button class="text-blue-700 hover:underline" @click="editar(l)">Editar</button>
              <button class="text-red-600 hover:underline" @click="eliminar(l)">Eliminar</button>
            </td>
          </tr>
          <tr v-if="!laboratorios.length"><td colspan="7" class="py-4 text-center text-slate-500">No hay laboratorios registrados</td></tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
