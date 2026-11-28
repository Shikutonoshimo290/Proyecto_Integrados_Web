<script setup>
import { computed } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'
const props=defineProps({rol:{type:String,required:true}}),router=useRouter(),{usuario,logout}=useAuth()
const TEMAS={
 admin:{titulo:'Panel Administrador',barra:'bg-blue-700',menu:[['Inicio','/admin'],['Usuarios','/admin/usuarios'],['Laboratorios','/admin/laboratorios'],['Equipos','/admin/equipos'],['Horarios','/admin/horarios'],['Calendario','/admin/calendario'],['Reservas','/admin/reservas'],['Incidencias','/admin/incidencias'],['Reportes','/admin/reportes'],['Notificaciones','/admin/notificaciones']]},
 docente:{titulo:'Panel Docente',barra:'bg-green-700',menu:[['Inicio','/docente'],['Solicitar laboratorio','/docente/solicitar'],['Mis reservas','/docente/mis-reservas'],['Calendario','/docente/calendario'],['Reportar incidencia','/docente/incidencias'],['Notificaciones','/docente/notificaciones']]},
 estudiante:{titulo:'Panel Estudiante',barra:'bg-orange-600',menu:[['Inicio','/estudiante'],['Reservar equipo','/estudiante/reservar'],['Mis reservas','/estudiante/mis-reservas'],['Calendario','/estudiante/calendario'],['Reportar incidencia','/estudiante/incidencias'],['Notificaciones','/estudiante/notificaciones']]},
}
const tema=computed(()=>TEMAS[props.rol])
function salir(){logout();router.push('/login')}
</script>
<template><div class="min-h-screen bg-slate-100"><header :class="[tema.barra,'text-white']"><div class="px-4 py-3 flex items-center justify-between gap-2"><h1 class="text-lg font-semibold">{{ tema.titulo }}</h1><div class="flex items-center gap-3 text-sm"><span class="hidden sm:inline opacity-90">{{ usuario?.nombre }}</span><button class="bg-white/20 hover:bg-white/30 rounded px-3 py-1" @click="salir">Cerrar sesión</button></div></div><nav class="px-4 pb-2 flex gap-4 text-sm overflow-x-auto whitespace-nowrap"><RouterLink v-for="[texto,ruta] in tema.menu" :key="ruta" :to="ruta" class="py-1 hover:underline" exact-active-class="underline font-semibold">{{ texto }}</RouterLink></nav></header><main class="p-4 max-w-6xl mx-auto"><RouterView /></main></div></template>
