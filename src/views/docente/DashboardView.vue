<script setup>
import { RouterLink } from 'vue-router'
import { useAuth } from '../../composables/useAuth'
const { usuario } = useAuth()
</script>
<template><section class="space-y-4"><h2 class="text-xl font-bold">Bienvenido, {{ usuario?.nombre }}</h2><p class="text-slate-600">Desde aquí puedes solicitar un laboratorio completo para tu clase o práctica.</p><div class="grid gap-3 sm:grid-cols-2"><RouterLink to="/docente/solicitar" class="bg-white p-4 rounded-xl shadow">Solicitar laboratorio</RouterLink><RouterLink to="/docente/mis-reservas" class="bg-white p-4 rounded-xl shadow">Mis reservas</RouterLink></div></section></template>
