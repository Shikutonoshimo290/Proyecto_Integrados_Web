import { ref, computed } from 'vue'
import { authService } from '../services/authService'
const CLAVE_SESION='sesionUsuario'
export const RUTA_INICIO={admin:'/admin',docente:'/docente',estudiante:'/estudiante'}
const usuario=ref(JSON.parse(sessionStorage.getItem(CLAVE_SESION)||'null'))
export function useAuth(){
  const estaLogueado=computed(()=>usuario.value!==null)
  async function login(correo,clave){const u=await authService.login(correo,clave);usuario.value=u;sessionStorage.setItem(CLAVE_SESION,JSON.stringify(u));return u}
  function logout(){usuario.value=null;sessionStorage.removeItem(CLAVE_SESION)}
  return {usuario,estaLogueado,login,logout}
}
