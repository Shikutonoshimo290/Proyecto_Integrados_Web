<script setup>
import { ref, onMounted } from 'vue'
import { incidenciaService } from '../../services/incidenciaService'
import { equipoService } from '../../services/equipoService'
import { ESTADOS_INCIDENCIA, ESTADOS_EQUIPO, PRIORIDADES } from '../../utils/constantes'

const incidencias = ref([])
const filtroEstado = ref('Todas')
const error = ref('')
const mensaje = ref('')

const COLOR_ESTADO = {
  abierta: 'text-amber-600 font-medium',
  'en proceso': 'text-blue-700 font-medium',
  resuelta: 'text-green-700 font-medium',
}

const COLOR_EQUIPO = {
  operativo: 'text-green-700',
  dañado: 'text-red-600',
  'en reparación': 'text-amber-600',
}

async function cargar() {
  incidencias.value = await incidenciaService.listar(filtroEstado.value)
}

onMounted(cargar)

const editando = ref(null)
const form = ref({ estado: '', comentarioAdmin: '', estadoEquipo: '' })

function editar(i) {
  editando.value = i.id
  form.value = {
    estado: i.estado,
    comentarioAdmin: i.comentarioAdmin || '',
    estadoEquipo: i.equipoEstado || 'operativo',
  }
  error.value = ''
  mensaje.value = ''
}

function cancelar() {
  editando.value = null
}

async function guardar(i) {
  error.value = ''
  mensaje.value = ''
  try {
    await incidenciaService.actualizar(i.id, form.value)
    mensaje.value = 'Incidencia actualizada'
    editando.value = null
    await cargar()
  } catch (e) {
    error.value = e.message
  }
}
</script>

<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h2 class="text-xl font-bold">Gestión de incidencias</h2>
      <select v-model="filtroEstado" class="border rounded px-3 py-2 bg-white" @change="cargar">
        <option value="Todas">Todos los estados</option>
        <option v-for="e in ESTADOS_INCIDENCIA" :key="e" :value="e">{{ e }}</option>
      </select>
    </div>

    <p v-if="error" class="text-red-600 text-sm">{{ error }}</p>
    <p v-if="mensaje" class="text-green-700 text-sm">{{ mensaje }}</p>

    <ul class="space-y-3">
      <li v-for="i in incidencias" :key="i.id" class="bg-white p-4 rounded-xl shadow">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p class="font-semibold">
              {{ i.equipoCodigo }}
              <span :class="COLOR_EQUIPO[i.equipoEstado]" class="text-sm">({{ i.equipoEstado }})</span>
            </p>
            <p class="text-sm text-slate-500">
              {{ i.laboratorioNombre }} · Reportado por {{ i.reportante }}
            </p>
            <p class="text-sm mt-1">{{ i.descripcion }}</p>
            <p class="text-xs text-slate-400 mt-1">
              Prioridad: {{ i.prioridad }} · {{ new Date(i.fecha).toLocaleString('es-EC') }}
            </p>
          </div>
          <span :class="COLOR_ESTADO[i.estado]" class="text-sm capitalize">{{ i.estado }}</span>
        </div>

        <div v-if="editando === i.id" class="mt-3 pt-3 border-t grid gap-2 sm:grid-cols-3">
          <select v-model="form.estado" class="border rounded px-2 py-1 text-sm">
            <option v-for="e in ESTADOS_INCIDENCIA" :key="e" :value="e">{{ e }}</option>
          </select>
          <select v-model="form.estadoEquipo" class="border rounded px-2 py-1 text-sm">
            <option v-for="e in ESTADOS_EQUIPO" :key="e" :value="e">{{ e }}</option>
          </select>
          <input
            v-model="form.comentarioAdmin"
            placeholder="Comentario (opcional)"
            class="border rounded px-2 py-1 text-sm sm:col-span-1"
          />
          <div class="sm:col-span-3 flex gap-2">
            <button class="bg-blue-700 text-white rounded px-3 py-1 text-sm" @click="guardar(i)">Guardar</button>
            <button class="border rounded px-3 py-1 text-sm" @click="cancelar">Cancelar</button>
          </div>
        </div>
        <button v-else class="mt-2 text-sm text-blue-700 hover:underline" @click="editar(i)">Editar</button>
      </li>
      <li v-if="!incidencias.length" class="bg-white p-4 rounded-xl shadow text-center text-slate-500">
        No hay incidencias con ese filtro
      </li>
    </ul>
  </section>
</template>