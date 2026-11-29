<script setup>
import { ref, watch, onMounted } from 'vue'
import { calendarioService } from '../../services/calendarioService'
import { laboratorioService } from '../../services/laboratorioService'
import { DIAS, hoyISO, lunesDeSemana, sumarDias } from '../../utils/horas'

const laboratorios = ref([]), laboratorioId = ref(''), lunes = ref(lunesDeSemana(hoyISO()))
const semana = ref(null), error = ref('')

const ESTILOS = {
  libre: 'bg-green-100 text-green-800',
  parcial: 'bg-yellow-100 text-yellow-800',
  pendiente: 'bg-amber-100 text-amber-800',
  reservado: 'bg-blue-100 text-blue-800',
  bloqueado: 'bg-red-100 text-red-800',
  mantenimiento: 'bg-slate-200 text-slate-600',
  pasado: 'bg-slate-100 text-slate-400',
}
const ETIQUETAS = { libre: 'Libre', parcial: 'Parcial', pendiente: 'Pendiente', reservado: 'Reservado', bloqueado: 'Bloqueado', mantenimiento: 'Mantenimiento', pasado: 'Pasado' }
const corta = (iso) => iso.slice(8, 10) + '/' + iso.slice(5, 7)

async function cargar() {
  error.value = ''
  if (!laboratorioId.value) return
  try { semana.value = await calendarioService.semana(laboratorioId.value, lunes.value) }
  catch (e) { error.value = 'No se pudo cargar el calendario' }
}
onMounted(async () => {
  laboratorios.value = await laboratorioService.listar()
  if (laboratorios.value.length) laboratorioId.value = laboratorios.value[0].id
})
watch([laboratorioId, lunes], cargar)
const moverSemana = (n) => { lunes.value = sumarDias(lunes.value, 7 * n) }
const irHoy = () => { lunes.value = lunesDeSemana(hoyISO()) }
</script>

<template>
  <section class="space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h2 class="text-xl font-bold">Calendario semanal</h2>
      <select v-model="laboratorioId" class="border rounded px-3 py-2 bg-white">
        <option v-for="l in laboratorios" :key="l.id" :value="l.id">{{ l.nombre }}</option>
      </select>
    </div>

    <div class="flex items-center gap-2 text-sm">
      <button class="border bg-white rounded px-3 py-1" @click="moverSemana(-1)">← Anterior</button>
      <button class="border bg-white rounded px-3 py-1" @click="irHoy">Hoy</button>
      <button class="border bg-white rounded px-3 py-1" @click="moverSemana(1)">Siguiente →</button>
      <span class="text-slate-600">Semana del {{ corta(lunes) }} al {{ corta(sumarDias(lunes, 6)) }}</span>
    </div>

    <p v-if="error" class="text-red-600 text-sm">{{ error }}</p>
    <p v-if="!laboratorios.length" class="text-slate-500">No hay laboratorios registrados.</p>

    <div v-if="semana" class="bg-white p-4 rounded-xl shadow overflow-x-auto">
      <p v-if="semana.laboratorio?.estado === 'mantenimiento'" class="mb-3 text-sm text-amber-700">Este laboratorio está en mantenimiento y no se puede reservar.</p>
      <p v-if="!semana.filas.length" class="text-slate-500">Este laboratorio aún no tiene franjas horarias.</p>
      <table v-else class="w-full text-sm border-separate border-spacing-1">
        <thead>
          <tr>
            <th class="text-left text-slate-500 font-medium w-28">Franja</th>
            <th v-for="d in semana.dias" :key="d.fecha" class="text-slate-700">{{ DIAS[d.diaSemana] }}<br /><span class="text-xs text-slate-400">{{ corta(d.fecha) }}</span></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="f in semana.filas" :key="f.horaInicio + f.horaFin">
            <td class="text-slate-600 whitespace-nowrap">{{ f.horaInicio }} - {{ f.horaFin }}</td>
            <td v-for="(c, i) in f.celdas" :key="i" class="text-center">
              <div v-if="c" :class="[ESTILOS[c.estado], 'rounded px-2 py-2 min-w-24']" :title="c.detalle">
                <p class="font-medium">{{ ETIQUETAS[c.estado] }}</p>
                <p v-if="['parcial', 'bloqueado'].includes(c.estado)" class="text-xs">{{ c.detalle }}</p>
              </div>
              <div v-else class="text-slate-300">·</div>
            </td>
          </tr>
        </tbody>
      </table>

      <div class="mt-4 flex flex-wrap gap-2 text-xs">
        <span v-for="(clase, estado) in ESTILOS" :key="estado" :class="[clase, 'rounded px-2 py-1']">{{ ETIQUETAS[estado] }}</span>
      </div>
    </div>
  </section>
</template>