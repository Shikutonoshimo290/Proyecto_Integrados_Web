<script setup>
import { ref,onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { reporteService } from '../../services/reporteService'
const resumen=ref(null)
onMounted(async()=>{resumen.value=await reporteService.resumen()})
</script>
<template><section class="space-y-4"><h2 class="text-xl font-bold">Panel del administrador</h2><div v-if="resumen" class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"><article class="bg-white p-4 rounded-xl shadow"><p class="text-slate-500">Laboratorios</p><p class="text-2xl font-bold">{{resumen.laboratorios}}</p><p>{{resumen.laboratoriosDisponibles}} disponibles</p></article><article class="bg-white p-4 rounded-xl shadow"><p class="text-slate-500">Equipos no operativos</p><p class="text-2xl font-bold">{{resumen.equiposNoOperativos}}</p></article><RouterLink to="/admin/reservas" class="bg-white p-4 rounded-xl shadow"><p class="text-slate-500">Reservas pendientes</p><p class="text-2xl font-bold">{{resumen.reservasPendientes}}</p></RouterLink><RouterLink to="/admin/incidencias" class="bg-white p-4 rounded-xl shadow"><p class="text-slate-500">Incidencias abiertas</p><p class="text-2xl font-bold">{{resumen.incidenciasAbiertas}}</p></RouterLink><RouterLink to="/admin/reportes" class="bg-white p-4 rounded-xl shadow hover:shadow-md"><p class="font-semibold">Acceso rápido a Reportes</p></RouterLink></div></section></template>
