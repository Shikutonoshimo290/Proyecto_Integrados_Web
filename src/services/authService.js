import bcrypt from 'bcryptjs'
import { db } from '../db/database'
export const authService = {
  async login(correo,clave) {
    const usuario=await db.usuarios.where('correo').equalsIgnoreCase((correo||'').trim()).first()
    if (!usuario) throw new Error('Credenciales incorrectas')
    if (usuario.estado!=='activo') throw new Error('Tu usuario está inactivo')
    if (!bcrypt.compareSync(clave||'',usuario.passwordHash)) throw new Error('Credenciales incorrectas')
    const {passwordHash,...usuarioSeguro}=usuario
    return usuarioSeguro
  },
}
