<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { equipoService } from '../../services/equipoService'
import { laboratorioService } from '../../services/laboratorioService'
import { ESTADOS_EQUIPO, TIPOS_EQUIPO } from '../../utils/constantes'

const equipos = ref([]), laboratorios = ref([]), filtroLab = ref(''), error = ref(''), mensaje = ref('')
const formVacio = () => ({ id: null, codigo: '', tipo: 'Computador', laboratorioId: '', estado: 'operativo' })
const form = ref(formVacio())
const editando = computed(() => form.value.id !== null)
const nombreLab = computed(() => Object.fromEntries(laboratorios.value.map((l) => [l.id, l.nombre])))
const COLOR_ESTADO = { operativo: 'text-green-700', 'dañado': 'text-red-600', 'en reparación': 'text-amber-600' }

async function cargar() { equipos.value = await equipoService.listar(filtroLab.value || null) }
onMounted(async () => { laboratorios.value = await laboratorioService.listar(); await cargar() })
watch(filtroLab, cargar)

async function guardar() {
  error.value = ''; mensaje.value = ''
  try {
    if (editando.value) { await equipoService.actualizar(form.value.id, form.value); mensaje.value = 'Equipo actualizado' }
    else { await equipoService.crear(form.value); mensaje.value = 'Equipo creado' }
    form.value = formVacio()
    await cargar()
  } catch (e) { error.value = e.message }
}
function editar(e) { form.value = { ...e }; error.value = ''; mensaje.value = ''; window.scrollTo({ top: 0, behavior: 'smooth' }) }
function cancelar() { form.value = formVacio() }
async function eliminar(e) {
  if (!confirm(`¿Eliminar el equipo ${e.codigo}?`)) return
  error.value = ''; mensaje.value = ''
  try { await equipoService.eliminar(e.id); mensaje.value = 'Equipo eliminado'; await cargar() }
  catch (err) { error.value = err.message }
}
</script>

<template>
  <section class="space-y-6">
    <h2 class="text-xl font-bold">Gestión de equipos</h2>

    <form class="bg-white p-4 rounded-xl shadow grid gap-3 sm:grid-cols-2" @submit.prevent="guardar">
      <h3 class="sm:col-span-2 font-semibold">{{ editando ? 'Editar equipo' : 'Nuevo equipo' }}</h3>
      <input v-model="form.codigo" placeholder="Código (ej. LAB1-PC06)" class="border rounded px-3 py-2" />
      <select v-model="form.tipo" class="border rounded px-3 py-2">
        <option v-for="t in TIPOS_EQUIPO" :key="t" :value="t">{{ t }}</option>
      </select>
      <select v-model="form.laboratorioId" class="border rounded px-3 py-2">
        <option value="" disabled>Selecciona un laboratorio</option>
        <option v-for="l in laboratorios" :key="l.id" :value="l.id">{{ l.nombre }}</option>
      </select>
      <select v-model="form.estado" class="border rounded px-3 py-2">
        <option v-for="e in ESTADOS_EQUIPO" :key="e" :value="e">{{ e }}</option>
      </select>
      <p v-if="error" class="sm:col-span-2 text-red-600 text-sm">{{ error }}</p>
      <p v-if="mensaje" class="sm:col-span-2 text-green-700 text-sm">{{ mensaje }}</p>
      <div class="sm:col-span-2 flex gap-2">
        <button class="bg-blue-700 text-white rounded px-4 py-2">{{ editando ? 'Guardar cambios' : 'Crear equipo' }}</button>
        <button v-if="editando" type="button" class="border rounded px-4 py-2" @click="cancelar">Cancelar</button>
      </div>
    </form>

    <div class="bg-white p-4 rounded-xl shadow overflow-x-auto">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 class="font-semibold">Equipos registrados ({{ equipos.length }})</h3>
        <select v-model="filtroLab" class="border rounded px-3 py-1 text-sm">
          <option value="">Todos los laboratorios</option>
          <option v-for="l in laboratorios" :key="l.id" :value="l.id">{{ l.nombre }}</option>
        </select>
      </div>
      <table class="w-full text-sm text-left">
        <thead class="border-b text-slate-500">
          <tr><th class="py-2">Código</th><th>Tipo</th><th>Laboratorio</th><th>Estado</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          <tr v-for="e in equipos" :key="e.id" class="border-b last:border-0">
            <td class="py-2 font-medium">{{ e.codigo }}</td>
            <td>{{ e.tipo }}</td>
            <td>{{ nombreLab[e.laboratorioId] || '-' }}</td>
            <td><span :class="COLOR_ESTADO[e.estado]">{{ e.estado }}</span></td>
            <td class="space-x-3 whitespace-nowrap">
              <button class="text-blue-700 hover:underline" @click="editar(e)">Editar</button>
              <button class="text-red-600 hover:underline" @click="eliminar(e)">Eliminar</button>
            </td>
          </tr>
          <tr v-if="!equipos.length"><td colspan="5" class="py-4 text-center text-slate-500">No hay equipos para mostrar</td></tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
