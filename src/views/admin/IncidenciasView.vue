<script setup>
import { ref, computed, onMounted } from 'vue'
import { incidenciaService } from '../../services/incidenciaService'
import { ESTADOS_INCIDENCIA } from '../../utils/constantes'

const incidencias = ref([]), filtro = ref(''), error = ref(''), mensaje = ref('')
const COLOR_PRIORIDAD = { alta: 'bg-red-100 text-red-700', media: 'bg-amber-100 text-amber-700', baja: 'bg-slate-100 text-slate-600' }

async function cargar() {
  const lista = await incidenciaService.listar()
  incidencias.value = lista.map((i) => ({ ...i, nuevoEstado: i.estado, nuevoComentario: i.comentarioAdmin }))
}
onMounted(cargar)
const visibles = computed(() => incidencias.value.filter((i) => !filtro.value || i.estado === filtro.value))

async function guardar(i) {
  error.value = ''; mensaje.value = ''
  try {
    await incidenciaService.actualizar(i.id, { estado: i.nuevoEstado, comentarioAdmin: i.nuevoComentario })
    mensaje.value = 'Incidencia actualizada'
    await cargar()
  } catch (e) { error.value = e.message }
}
</script>

<template>
  <section class="space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h2 class="text-xl font-bold">Gestión de incidencias</h2>
      <select v-model="filtro" class="border rounded px-3 py-2 bg-white">
        <option value="">Todas</option>
        <option v-for="e in ESTADOS_INCIDENCIA" :key="e" :value="e">{{ e }}</option>
      </select>
    </div>
    <p v-if="error" class="text-red-600 text-sm">{{ error }}</p>
    <p v-if="mensaje" class="text-green-700 text-sm">{{ mensaje }}</p>
    <p class="text-xs text-slate-500">Al pasar una incidencia a "en proceso" el equipo queda "en reparación"; al marcarla "resuelta" el equipo vuelve a "operativo".</p>

    <article v-for="i in visibles" :key="i.id" class="bg-white p-4 rounded-xl shadow space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p class="font-semibold">{{ i.equipoCodigo }} <span class="font-normal text-slate-500">· {{ i.laboratorio }}</span></p>
        <span :class="[COLOR_PRIORIDAD[i.prioridad], 'rounded px-2 py-0.5 text-xs capitalize']">Prioridad {{ i.prioridad }}</span>
      </div>
      <p class="text-sm">{{ i.descripcion }}</p>
      <p class="text-xs text-slate-500">Reportado por {{ i.reportadoPor }} el {{ new Date(i.fecha).toLocaleString('es-EC') }}</p>
      <div class="grid gap-2 sm:grid-cols-[10rem_1fr_auto]">
        <select v-model="i.nuevoEstado" class="border rounded px-2 py-2 text-sm">
          <option v-for="e in ESTADOS_INCIDENCIA" :key="e" :value="e">{{ e }}</option>
        </select>
        <input v-model="i.nuevoComentario" placeholder="Comentario para quien reportó" class="border rounded px-2 py-2 text-sm" />
        <button class="bg-blue-700 text-white rounded px-3 py-2 text-sm" @click="guardar(i)">Guardar</button>
      </div>
    </article>
    <p v-if="!visibles.length" class="text-slate-500">No hay incidencias para mostrar</p>
  </section>
</template>