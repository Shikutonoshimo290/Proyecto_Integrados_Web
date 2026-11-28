import { ref } from 'vue'
import { useAuth } from './useAuth'
import { notificacionService } from '../services/notificacionService'
const noLeidas=ref(0)
export function useNotificaciones(){const {usuario}=useAuth();async function actualizarContador(){noLeidas.value=usuario.value?await notificacionService.contarNoLeidas(usuario.value.id):0}return {noLeidas,actualizarContador}}
