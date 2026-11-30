<script setup>
import { ref, onMounted } from 'vue'
import { db } from '../../db/database'
import { reservaService } from '../../services/reservaService'
import { useAuth } from '../../composables/useAuth'
import { useNotificaciones } from '../../composables/useNotificaciones'

const { usuario } = useAuth()
const { actualizarContador } = useNotificaciones()

const laboratorios = ref([])
const mensajeError = ref('')
const mensajeExito = ref('')
const enviando = ref(false)

const form = ref({
  laboratorioId: '',
  fecha: '',
  horaInicio: '',
  horaFin: '',
  motivo: '',
})

onMounted(async () => {
  if (db.laboratorios) {
    laboratorios.value = await db.laboratorios.toArray()
    if (laboratorios.value.length > 0 && !form.value.laboratorioId) {
      form.value.laboratorioId = laboratorios.value[0].id
    }
  }
})

async function enviarSolicitud() {
  mensajeError.value = ''
  mensajeExito.value = ''
  enviando.value = true

  try {
    await reservaService.crearReserva({
      laboratorioId: form.value.laboratorioId,
      equipoId: null,
      usuarioId: usuario.value?.id ?? null,
      solicitante: usuario.value?.nombre || 'Docente',
      rol: usuario.value?.rol || 'docente',
      fecha: form.value.fecha,
      horaInicio: form.value.horaInicio,
      horaFin: form.value.horaFin,
      motivo: form.value.motivo,
    })

    mensajeExito.value = 'Solicitud de laboratorio registrada.'
    form.value.motivo = ''
    await actualizarContador()
  } catch (err) {
    mensajeError.value = err?.message || 'No se pudo registrar la solicitud.'
  } finally {
    enviando.value = false
  }
}
</script>

<template>
  <div class="bg-white p-6 rounded-xl shadow max-w-2xl">
    <h2 class="text-xl font-bold mb-4">Solicitar laboratorio</h2>

    <form @submit.prevent="enviarSolicitud" class="space-y-4">
      <div>
        <label class="block text-sm font-medium mb-1">Laboratorio</label>
        <select
          v-model="form.laboratorioId"
          required
          class="w-full border rounded-lg px-3 py-2"
        >
          <option value="" disabled>Selecciona un laboratorio</option>
          <option
            v-for="lab in laboratorios"
            :key="lab.id"
            :value="lab.id"
          >
            {{ lab.nombre || `Laboratorio #${lab.id}` }}
          </option>
        </select>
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
          placeholder="Describe el uso del laboratorio"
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
        :disabled="enviando"
        class="bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
      >
        {{ enviando ? 'Enviando...' : 'Enviar solicitud' }}
      </button>
    </form>
  </div>
</template>     