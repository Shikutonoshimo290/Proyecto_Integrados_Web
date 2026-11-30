<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { laboratorioService } from '../../services/laboratorioService'
import { equipoService } from '../../services/equipoService'
import { reservaService } from '../../services/reservaService'
import { useAuth } from '../../composables/useAuth'
import { useNotificaciones } from '../../composables/useNotificaciones'

const { usuario } = useAuth()
const { actualizarContador } = useNotificaciones()

const laboratorios = ref([])
const equipos = ref([])
const mensajeError = ref('')
const mensajeExito = ref('')
const enviando = ref(false)

const form = ref({
  laboratorioId: '',
  equipoId: '',
  fecha: '',
  horaInicio: '',
  horaFin: '',
  motivo: '',
})

const equiposOperativos = computed(() =>
  equipos.value.filter((e) => e.estado === 'operativo')
)

async function cargarEquipos() {
  form.value.equipoId = ''
  if (!form.value.laboratorioId) {
    equipos.value = []
    return
  }
  equipos.value = await equipoService.listar(form.value.laboratorioId)
  if (equiposOperativos.value.length > 0) {
    form.value.equipoId = equiposOperativos.value[0].id
  }
}

onMounted(async () => {
  laboratorios.value = await laboratorioService.listar()
  if (laboratorios.value.length > 0) {
    form.value.laboratorioId = laboratorios.value[0].id
    await cargarEquipos()
  }
})

watch(() => form.value.laboratorioId, cargarEquipos)

async function enviarReserva() {
  mensajeError.value = ''
  mensajeExito.value = ''
  enviando.value = true

  try {
    await reservaService.crearReserva({
      laboratorioId: form.value.laboratorioId,
      equipoId: form.value.equipoId,
      usuarioId: usuario.value?.id ?? null,
      solicitante: usuario.value?.nombre || 'Estudiante',
      rol: usuario.value?.rol || 'estudiante',
      fecha: form.value.fecha,
      horaInicio: form.value.horaInicio,
      horaFin: form.value.horaFin,
      motivo: form.value.motivo,
    })

    mensajeExito.value = 'Reserva de equipo registrada.'
    form.value.motivo = ''
    await actualizarContador()
  } catch (err) {
    mensajeError.value = err?.message || 'No se pudo registrar la reserva.'
  } finally {
    enviando.value = false
  }
}
</script>

<template>
  <div class="bg-white p-6 rounded-xl shadow max-w-2xl">
    <h2 class="text-xl font-bold mb-4">Reservar equipo</h2>

    <form @submit.prevent="enviarReserva" class="space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-sm font-medium mb-1">Laboratorio</label>
          <select
            v-model="form.laboratorioId"
            required
            class="w-full border rounded-lg px-3 py-2"
          >
            <option value="" disabled>Selecciona un laboratorio</option>
            <option v-for="l in laboratorios" :key="l.id" :value="l.id">
              {{ l.nombre }}
            </option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Equipo operativo</label>
          <select
            v-model="form.equipoId"
            required
            class="w-full border rounded-lg px-3 py-2"
          >
            <option value="" disabled>Selecciona un equipo</option>
            <option v-for="e in equiposOperativos" :key="e.id" :value="e.id">
              {{ e.codigo }} — {{ e.tipo }}
            </option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label class="block text-sm font-medium mb-1">Fecha</label>
          <input
            v-model="form.fecha"
            type="date"
            required
            class="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Hora inicio</label>
          <input
            v-model="form.horaInicio"
            type="time"
            required
            class="w-full border rounded-lg px-3 py-2"
          />
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Hora fin</label>
          <input
            v-model="form.horaFin"
            type="time"
            required
            class="w-full border rounded-lg px-3 py-2"
          />
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium mb-1">Motivo</label>
        <textarea
          v-model="form.motivo"
          rows="3"
          required
          class="w-full border rounded-lg px-3 py-2"
          placeholder="Describe la práctica o actividad"
        />
      </div>

      <p v-if="mensajeError" class="text-sm text-red-600 font-medium">
        {{ mensajeError }}
      </p>
      <p v-if="mensajeExito" class="text-sm text-green-600 font-medium">
        {{ mensajeExito }}
      </p>

      <button
        type="submit"
        :disabled="enviando || !equiposOperativos.length"
        class="bg-blue-700 text-white px-4 py-2 rounded-lg disabled:opacity-50"
      >
        {{ enviando ? 'Enviando...' : 'Reservar equipo' }}
      </button>
    </form>
  </div>
</template>