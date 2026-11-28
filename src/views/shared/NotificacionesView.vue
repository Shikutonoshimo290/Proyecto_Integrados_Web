<script setup>
import { ref,onMounted } from 'vue'
import { useAuth } from '../../composables/useAuth'
import { useNotificaciones } from '../../composables/useNotificaciones'
import { notificacionService } from '../../services/notificacionService'
const {usuario}=useAuth(),{actualizarContador}=useNotificaciones(),notificaciones=ref([])
const etiquetas={solicitud:'Solicitud',reserva:'Reserva',incidencia:'Incidencia',general:'General'},formatear=iso=>new Date(iso).toLocaleString('es-EC',{dateStyle:'medium',timeStyle:'short'})
async function cargar(){notificaciones.value=await notificacionService.listarPorUsuario(usuario.value.id);await actualizarContador()}
onMounted(cargar)
async function marcarLeida(n){await notificacionService.marcarLeida(n.id);await cargar()}
async function marcarTodas(){await notificacionService.marcarTodasLeidas(usuario.value.id);await cargar()}
</script>
<template><section class="space-y-4"><div class="flex items-center justify-between"><h2 class="text-xl font-bold">Notificaciones</h2><button class="text-sm text-blue-700 hover:underline" @click="marcarTodas">Marcar todas como leídas</button></div><ul class="space-y-2"><li v-for="n in notificaciones" :key="n.id" :class="['p-4 rounded-xl shadow flex items-start justify-between gap-3',n.leida?'bg-white':'bg-blue-50 border-l-4 border-blue-600']"><div><p class="text-xs text-slate-500">{{etiquetas[n.tipo]||'General'}} · {{formatear(n.fecha)}}</p><p>{{n.mensaje}}</p></div><button v-if="!n.leida" class="text-sm text-blue-700 hover:underline whitespace-nowrap" @click="marcarLeida(n)">Marcar leída</button></li><li v-if="!notificaciones.length" class="bg-white p-4 rounded-xl shadow text-center text-slate-500">No tienes notificaciones</li></ul></section></template>
