<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { reservaService } from '../../services/reservaService'
import { laboratorioService } from '../../services/laboratorioService'
import { equipoService } from '../../services/equipoService'
import { ESTADO_RESERVA } from '../../utils/constantes'

const reservas = ref([])
const laboratorios = ref([])
const equipos = ref([])
const filtroEstado = ref(ESTADO_RESERVA.PENDIENTE)
const filtroLab = ref('')
const mensaje = ref('')
const error = ref('')

const nombreLab = computed(() =>
  Object.fromEntries(laboratorios.value.map((l) => [l.id, l.nombre]))
)
const codigoEquipo = computed(() =>
  Object.fromEntries(equipos.value.map((e) => [e.id, e.codigo]))
)

const COLOR_ESTADO = {
  [ESTADO_RESERVA.PENDIENTE]: 'text-amber-600 font-medium',
  [ESTADO_RESERVA.APROBADA]: 'text-green-700 font-medium',
  [ESTADO_RESERVA.RECHAZADA]: 'text-red-600 font-medium',
  [ESTADO_RESERVA.CANCELADA]: 'text-slate-500 font-medium',
  [ESTADO_RESERVA.FINALIZADA]: 'text-blue-700 font-medium',
}

async function cargar() {
  reservas.value = await reservaService.listarHistorial({
    estado: filtroEstado.value,
    laboratorioId: filtroLab.value || null,
  })
}

onMounted(async () => {
  laboratorios.value = await laboratorioService.listar()
  equipos.value = await equipoService.listar()
  await cargar()
})

watch([filtroEstado, filtroLab], cargar)

async function aprobar(id) {
  error.value = ''
  mensaje.value = ''
  try {
    await reservaService.aprobarReserva(id)
    mensaje.value = 'Reserva aprobada.'
    await cargar()
  } catch (err) {
    error.value = err?.message || 'No se pudo aprobar la reserva.'
  }
}

async function rechazar(id) {
  error.value = ''
  mensaje.value = ''

  const motivoRechazo = window.prompt('Escribe el motivo del rechazo:')
  if (motivoRechazo === null) return

  const motivoLimpio = motivoRechazo.trim()
  if (!motivoLimpio) {
    error.value = 'Debes escribir un motivo para rechazar la reserva.'
    return
  }

  try {
    await reservaService.rechazarReserva(id, motivoLimpio)
    mensaje.value = 'Reserva rechazada.'
    await cargar()
  } catch (err) {
    error.value = err?.message || 'No se pudo rechazar la reserva.'
  }
}
</script>

<template>
  <section class="bg-white p-6 rounded-xl shadow space-y-4 overflow-x-auto">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h2 class="text-xl font-bold">Gestión de reservas ({{ reservas.length }})</h2>

      <div class="flex flex-wrap gap-2 text-sm">
        <select v-model="filtroEstado" class="border rounded-lg px-3 py-1.5">
          <option value="Todas">Todos los estados</option>
          <option :value="ESTADO_RESERVA.PENDIENTE">Pendientes</option>
          <option :value="ESTADO_RESERVA.APROBADA">Aprobadas</option>
          <option :value="ESTADO_RESERVA.RECHAZADA">Rechazadas</option>
          <option :value="ESTADO_RESERVA.CANCELADA">Canceladas</option>
          <option :value="ESTADO_RESERVA.FINALIZADA">Finalizadas</option>
        </select>

        <select v-model="filtroLab" class="border rounded-lg px-3 py-1.5">
          <option value="">Todos los laboratorios</option>
          <option v-for="l in laboratorios" :key="l.id" :value="l.id">
            {{ l.nombre }}
          </option>
        </select>
      </div>
    </div>

    <p v-if="error" class="text-sm text-red-600 font-medium">{{ error }}</p>
    <p v-if="mensaje" class="text-sm text-green-700 font-medium">{{ mensaje }}</p>

    <table class="w-full text-sm text-left">
      <thead class="border-b text-slate-500">
        <tr>
          <th class="py-2">Solicitante</th>
          <th>Recurso</th>
          <th>Fecha</th>
          <th>Horario</th>
          <th>Motivo</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in reservas" :key="r.id" class="border-b last:border-0">
          <td class="py-2">
            <div class="font-medium">{{ r.solicitante }}</div>
            <div class="text-xs text-slate-500 capitalize">{{ r.rol }}</div>
          </td>
          <td>
            <div>{{ nombreLab[r.laboratorioId] || `Lab #${r.laboratorioId}` }}</div>
            <div class="text-xs text-slate-500">
              {{ r.equipoId ? `Equipo: ${codigoEquipo[r.equipoId] || `#${r.equipoId}`}` : 'Laboratorio completo' }}
            </div>
          </td>
          <td class="whitespace-nowrap">{{ r.fecha }}</td>
          <td class="whitespace-nowrap">{{ r.horaInicio }} - {{ r.horaFin }}</td>
          <td class="max-w-xs truncate">
            <div>{{ r.motivo || '-' }}</div>
            <div v-if="r.motivoRechazo" class="text-xs text-red-600">
              Motivo rechazo: {{ r.motivoRechazo }}
            </div>
          </td>
          <td>
            <span :class="COLOR_ESTADO[r.estado]">{{ r.estado }}</span>
          </td>
          <td class="space-x-3 whitespace-nowrap">
            <template v-if="r.estado === ESTADO_RESERVA.PENDIENTE">
              <button
                class="text-green-700 hover:underline font-medium"
                @click="aprobar(r.id)"
              >
                Aprobar
              </button>
              <button
                class="text-red-600 hover:underline font-medium"
                @click="rechazar(r.id)"
              >
                Rechazar
              </button>
            </template>
            <span v-else class="text-slate-400 text-xs">Sin acciones</span>
          </td>
        </tr>
        <tr v-if="!reservas.length">
          <td colspan="7" class="py-6 text-center text-slate-500">
            No hay reservas para los filtros seleccionados
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>