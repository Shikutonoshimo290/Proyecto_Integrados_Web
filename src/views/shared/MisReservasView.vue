<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { reservaService } from '../../services/reservaService'
import { laboratorioService } from '../../services/laboratorioService'
import { equipoService } from '../../services/equipoService'
import { ESTADO_RESERVA } from '../../utils/constantes'
import { useAuth } from '../../composables/useAuth'
import { useNotificaciones } from '../../composables/useNotificaciones'

const { usuario } = useAuth()
const { actualizarContador } = useNotificaciones()

const reservas = ref([])
const laboratorios = ref([])
const equipos = ref([])
const filtroEstado = ref('Todas')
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
  if (!usuario.value?.id) {
    reservas.value = []
    return
  }
  reservas.value = await reservaService.listarHistorial({
    usuarioId: usuario.value.id,
    estado: filtroEstado.value,
  })
}

onMounted(async () => {
  laboratorios.value = await laboratorioService.listar()
  equipos.value = await equipoService.listar()
  await cargar()
})

watch(filtroEstado, cargar)

function puedeCancelar(estado) {
  return estado === ESTADO_RESERVA.PENDIENTE || estado === ESTADO_RESERVA.APROBADA
}

async function cancelar(id) {
  error.value = ''
  mensaje.value = ''
  try {
    await reservaService.cancelarReserva(id)
    mensaje.value = 'Reserva cancelada.'
    await actualizarContador()
    await cargar()
  } catch (err) {
    error.value = err?.message || 'No se pudo cancelar la reserva.'
  }
}
</script>

<template>
  <section class="bg-white p-6 rounded-xl shadow space-y-4 overflow-x-auto">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h2 class="text-xl font-bold">Mis reservas ({{ reservas.length }})</h2>

      <select v-model="filtroEstado" class="border rounded-lg px-3 py-1.5 text-sm">
        <option value="Todas">Todos los estados</option>
        <option :value="ESTADO_RESERVA.PENDIENTE">Pendientes</option>
        <option :value="ESTADO_RESERVA.APROBADA">Aprobadas</option>
        <option :value="ESTADO_RESERVA.RECHAZADA">Rechazadas</option>
        <option :value="ESTADO_RESERVA.CANCELADA">Canceladas</option>
        <option :value="ESTADO_RESERVA.FINALIZADA">Finalizadas</option>
      </select>
    </div>

    <p v-if="error" class="text-sm text-red-600 font-medium">{{ error }}</p>
    <p v-if="mensaje" class="text-sm text-green-700 font-medium">{{ mensaje }}</p>

    <table class="w-full text-sm text-left">
      <thead class="border-b text-slate-500">
        <tr>
          <th class="py-2">Recurso</th>
          <th>Fecha</th>
          <th>Horario</th>
          <th>Motivo</th>
          <th>Estado</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in reservas" :key="r.id" class="border-b last:border-0">
          <td class="py-2">
            <div class="font-medium">
              {{ nombreLab[r.laboratorioId] || `Lab #${r.laboratorioId}` }}
            </div>
            <div class="text-xs text-slate-500">
              {{
                r.equipoId
                  ? `Equipo: ${codigoEquipo[r.equipoId] || `#${r.equipoId}`}`
                  : 'Laboratorio completo'
              }}
            </div>
          </td>
          <td class="whitespace-nowrap">{{ r.fecha }}</td>
          <td class="whitespace-nowrap">{{ r.horaInicio }} - {{ r.horaFin }}</td>
          <td class="max-w-xs truncate">{{ r.motivo || '-' }}</td>
          <td>
            <span :class="COLOR_ESTADO[r.estado]">{{ r.estado }}</span>
          </td>
          <td class="whitespace-nowrap">
            <button
              v-if="puedeCancelar(r.estado)"
              class="text-red-600 hover:underline font-medium"
              @click="cancelar(r.id)"
            >
              Cancelar
            </button>
            <span v-else class="text-slate-400 text-xs">-</span>
          </td>
        </tr>
        <tr v-if="!reservas.length">
          <td colspan="6" class="py-6 text-center text-slate-500">
            No tienes reservas para mostrar
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>