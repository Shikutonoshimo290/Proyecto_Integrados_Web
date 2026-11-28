<script setup>
import { RouterLink } from 'vue-router'
import { useAuth } from '../../composables/useAuth'
const { usuario } = useAuth()
</script>
<template><section class="space-y-4"><h2 class="text-xl font-bold">Bienvenido, {{ usuario?.nombre }}</h2><p class="text-slate-600">Desde aquí puedes reservar un puesto o equipo dentro de un laboratorio disponible.</p><div class="grid gap-3 sm:grid-cols-2"><RouterLink to="/estudiante/reservar" class="bg-white p-4 rounded-xl shadow">Reservar equipo</RouterLink><RouterLink to="/estudiante/mis-reservas" class="bg-white p-4 rounded-xl shadow">Mis reservas</RouterLink></div></section></template>
