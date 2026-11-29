<script setup>
import { ref, watch, onMounted } from 'vue'
import { horarioService } from '../../services/horarioService'
import { bloqueoService, TODO_EL_DIA } from '../../services/bloqueoService'
import { laboratorioService } from '../../services/laboratorioService'
import { TIPOS_BLOQUEO } from '../../utils/constantes'
import { DIAS, hoyISO } from '../../utils/horas'

const laboratorios = ref([]), laboratorioId = ref('')
const horarios = ref([]), bloqueos = ref([])
const errorH = ref(''), mensajeH = ref(''), errorB = ref(''), mensajeB = ref('')
const formH = ref({ diaSemana: 1, horaInicio: '', horaFin: '' })
const formBVacio = () => ({ fecha: hoyISO(), todoElDia: true, horaInicio: '', horaFin: '', tipo: TIPOS_BLOQUEO[0], motivo: '' })
const formB = ref(formBVacio())

async function cargar() {
  if (!laboratorioId.value) { horarios.value = []; bloqueos.value = []; return }
  ;[horarios.value, bloqueos.value] = await Promise.all([
    horarioService.listarPorLaboratorio(laboratorioId.value),
    bloqueoService.listarPorLaboratorio(laboratorioId.value),
  ])
}
onMounted(async () => {
  laboratorios.value = await laboratorioService.listar()
  if (laboratorios.value.length) laboratorioId.value = laboratorios.value[0].id
})
watch(laboratorioId, cargar)

async function agregarHorario() {
  errorH.value = ''; mensajeH.value = ''
  try {
    await horarioService.crear({ laboratorioId: laboratorioId.value, ...formH.value })
    mensajeH.value = 'Franja agregada'
    formH.value.horaInicio = ''; formH.value.horaFin = ''
    await cargar()
  } catch (e) { errorH.value = e.message }
}
async function quitarHorario(h) { await horarioService.eliminar(h.id); await cargar() }

async function agregarBloqueo() {
  errorB.value = ''; mensajeB.value = ''
  try {
    const horas = formB.value.todoElDia ? TODO_EL_DIA : { horaInicio: formB.value.horaInicio, horaFin: formB.value.horaFin }
    await bloqueoService.crear({ laboratorioId: laboratorioId.value, fecha: formB.value.fecha, tipo: formB.value.tipo, motivo: formB.value.motivo, ...horas })
    mensajeB.value = 'Bloqueo registrado'
    formB.value = formBVacio()
    await cargar()
  } catch (e) { errorB.value = e.message }
}
async function quitarBloqueo(b) {
  if (!confirm('¿Quitar este bloqueo?')) return
  await bloqueoService.eliminar(b.id); await cargar()
}
const esTodoElDia = (b) => b.horaInicio === TODO_EL_DIA.horaInicio && b.horaFin === TODO_EL_DIA.horaFin
</script>

<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h2 class="text-xl font-bold">Franjas horarias y bloqueos</h2>
      <select v-model="laboratorioId" class="border rounded px-3 py-2 bg-white">
        <option v-for="l in laboratorios" :key="l.id" :value="l.id">{{ l.nombre }}</option>
      </select>
    </div>
    <p v-if="!laboratorios.length" class="text-slate-500">Primero registra un laboratorio.</p>

    <template v-else>
      <div class="grid gap-6 lg:grid-cols-2">
        <div class="bg-white p-4 rounded-xl shadow space-y-3">
          <h3 class="font-semibold">Franjas horarias semanales</h3>
          <form class="grid gap-2 sm:grid-cols-4" @submit.prevent="agregarHorario">
            <select v-model.number="formH.diaSemana" class="border rounded px-2 py-2">
              <option v-for="n in 7" :key="n" :value="n">{{ DIAS[n] }}</option>
            </select>
            <input v-model="formH.horaInicio" type="time" class="border rounded px-2 py-2" />
            <input v-model="formH.horaFin" type="time" class="border rounded px-2 py-2" />
            <button class="bg-blue-700 text-white rounded px-3 py-2">Agregar</button>
          </form>
          <p v-if="errorH" class="text-red-600 text-sm">{{ errorH }}</p>
          <p v-if="mensajeH" class="text-green-700 text-sm">{{ mensajeH }}</p>
          <ul class="text-sm divide-y">
            <li v-for="h in horarios" :key="h.id" class="py-1.5 flex items-center justify-between">
              <span><b class="inline-block w-24">{{ DIAS[h.diaSemana] }}</b>{{ h.horaInicio }} - {{ h.horaFin }}</span>
              <button class="text-red-600 hover:underline" @click="quitarHorario(h)">Quitar</button>
            </li>
            <li v-if="!horarios.length" class="py-2 text-slate-500">Este laboratorio aún no tiene franjas</li>
          </ul>
        </div>

        <div class="bg-white p-4 rounded-xl shadow space-y-3">
          <h3 class="font-semibold">Bloqueos (no se puede reservar)</h3>
          <form class="grid gap-2 sm:grid-cols-2" @submit.prevent="agregarBloqueo">
            <input v-model="formB.fecha" type="date" class="border rounded px-2 py-2" />
            <select v-model="formB.tipo" class="border rounded px-2 py-2">
              <option v-for="t in TIPOS_BLOQUEO" :key="t" :value="t">{{ t }}</option>
            </select>
            <label class="sm:col-span-2 text-sm flex items-center gap-2"><input v-model="formB.todoElDia" type="checkbox" /> Todo el día</label>
            <template v-if="!formB.todoElDia">
              <input v-model="formB.horaInicio" type="time" class="border rounded px-2 py-2" />
              <input v-model="formB.horaFin" type="time" class="border rounded px-2 py-2" />
            </template>
            <input v-model="formB.motivo" placeholder="Motivo (opcional)" class="sm:col-span-2 border rounded px-2 py-2" />
            <button class="sm:col-span-2 bg-blue-700 text-white rounded px-3 py-2">Registrar bloqueo</button>
          </form>
          <p v-if="errorB" class="text-red-600 text-sm">{{ errorB }}</p>
          <p v-if="mensajeB" class="text-green-700 text-sm">{{ mensajeB }}</p>
          <ul class="text-sm divide-y">
            <li v-for="b in bloqueos" :key="b.id" class="py-1.5 flex items-center justify-between gap-2">
              <span>
                <b>{{ b.fecha }}</b> · {{ esTodoElDia(b) ? 'Todo el día' : `${b.horaInicio} - ${b.horaFin}` }}
                <span class="capitalize text-amber-700"> · {{ b.tipo }}</span>
                <span v-if="b.motivo" class="text-slate-500"> · {{ b.motivo }}</span>
              </span>
              <button class="text-red-600 hover:underline whitespace-nowrap" @click="quitarBloqueo(b)">Quitar</button>
            </li>
            <li v-if="!bloqueos.length" class="py-2 text-slate-500">No hay bloqueos registrados</li>
          </ul>
        </div>
      </div>
    </template>
  </section>
</template>