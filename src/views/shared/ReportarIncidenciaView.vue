<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { laboratorioService } from '../../services/laboratorioService'
import { equipoService } from '../../services/equipoService'
import { incidenciaService } from '../../services/incidenciaService'
import { useAuth } from '../../composables/useAuth'
import { useNotificaciones } from '../../composables/useNotificaciones'
import { PRIORIDADES } from '../../utils/constantes'

const { usuario } = useAuth()
const { actualizarContador } = useNotificaciones()

const laboratorios = ref([])
const equipos = ref([])
const misIncidencias = ref([])
const error = ref('')
const mensaje = ref('')
const enviando = ref(false)

const form = ref({
  laboratorioId: '',
  equipoId: '',
  descripcion: '',
  prioridad: 'media',
})

const equiposFiltrados = computed(() =>
  equipos.value.filter((e) => String(e.laboratorioId) === String(form.value.laboratorioId)),
)

async function cargarLaboratorios() {
  laboratorios.value = await laboratorioService.listar()
  if (laboratorios.value.length) {
    form.value.laboratorioId = laboratorios.value[0].id
    await cargarEquipos()
  }
}

async function cargarEquipos() {
  form.value.equipoId = ''
  if (!form.value.laboratorioId) {
    equipos.value = []
    return
  }
  equipos.value = await equipoService.listar(form.value.laboratorioId)
  if (equipos.value.length) form.value.equipoId = equipos.value[0].id
}

async function cargarMisIncidencias() {
  if (!usuario.value?.id) return
  misIncidencias.value = await incidenciaService.listarPorUsuario(usuario.value.id)
}

onMounted(async () => {
  await cargarLaboratorios()
  await cargarMisIncidencias()
})

watch(() => form.value.laboratorioId, cargarEquipos)

async function reportar() {
  error.value = ''
  mensaje.value = ''
  enviando.value = true
  try {
    await incidenciaService.crear({
      equipoId: form.value.equipoId,
      usuarioId: usuario.value.id,
      descripcion: form.value.descripcion,
      prioridad: form.value.prioridad,
    })
    mensaje.value = 'Incidencia reportada. El administrador fue notificado.'
    form.value.descripcion = ''
    await cargarMisIncidencias()
    await actualizarContador()
  } catch (e) {
    error.value = e.message
  } finally {
    enviando.value = false
  }
}
</script>

<template>
  <section class="space-y-6">
    <div class="bg-white p-6 rounded-xl shadow max-w-2xl">
      <h2 class="text-xl font-bold mb-4">Reportar incidencia</h2>
      <form @submit.prevent="reportar" class="space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-sm font-medium mb-1">Laboratorio</label>
            <select v-model="form.laboratorioId" class="w-full border rounded px-3 py-2">
              <option v-for="l in laboratorios" :key="l.id" :value="l.id">{{ l.nombre }}</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Equipo</label>
            <select v-model="form.equipoId" class="w-full border rounded px-3 py-2">
              <option v-for="e in equiposFiltrados" :key="e.id" :value="e.id">
                {{ e.codigo }} — {{ e.tipo }} ({{ e.estado }})
              </option>
            </select>
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Prioridad</label>
          <select v-model="form.prioridad" class="w-full border rounded px-3 py-2">
            <option v-for="p in PRIORIDADES" :key="p" :value="p">{{ p }}</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Descripción del daño</label>
          <textarea
            v-model="form.descripcion"
            rows="3"
            required
            class="w-full border rounded px-3 py-2"
            placeholder="Describe el problema (mínimo 5 caracteres)"
          />
        </div>
        <p v-if="error" class="text-sm text-red-600">{{ error }}</p>
        <p v-if="mensaje" class="text-sm text-green-700">{{ mensaje }}</p>
        <button
          type="submit"
          :disabled="enviando || !form.equipoId"
          class="bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {{ enviando ? 'Enviando...' : 'Reportar' }}
        </button>
      </form>
    </div>

    <div class="bg-white p-6 rounded-xl shadow">
      <h3 class="font-semibold mb-3">Mis incidencias reportadas</h3>
      <ul class="space-y-2">
        <li v-for="i in misIncidencias" :key="i.id" class="border-b pb-2 last:border-0">
          <p class="font-medium">
            {{ i.equipoCodigo }}
            <span class="text-sm text-slate-500">({{ i.laboratorioNombre }})</span>
          </p>
          <p class="text-sm">{{ i.descripcion }}</p>
          <p class="text-xs text-slate-400">
            {{ i.estado }} · Prioridad {{ i.prioridad }} · {{ new Date(i.fecha).toLocaleString('es-EC') }}
          </p>
        </li>
        <li v-if="!misIncidencias.length" class="text-slate-500 text-sm">Aún no has reportado incidencias.</li>
      </ul>
    </div>
  </section>
</template>