import bcrypt from 'bcryptjs'
import { db } from '../db/database'

const hash = (clave) => bcrypt.hashSync(clave, 10).replace(/^\$2b\$/, () => '$2a$')
const ROLES_GESTIONABLES = ['docente', 'estudiante']

function validar({ nombre, correo, rol }) {
  if (!nombre || !nombre.trim()) throw new Error('El nombre es obligatorio')
  if (!/^\S+@\S+\.\S+$/.test(correo || '')) throw new Error('El correo no es válido')
  if (!ROLES_GESTIONABLES.includes(rol)) throw new Error('Rol no permitido')
}

export const usuarioService = {
  async listar() {
    const todos = await db.usuarios.toArray()
    return todos.filter((u) => ROLES_GESTIONABLES.includes(u.rol)).map(({ passwordHash, ...usuario }) => usuario)
  },
  async crear({ nombre, correo, clave, rol }) {
    validar({ nombre, correo, rol })
    if (!clave || clave.length < 6) throw new Error('La contraseña debe tener al menos 6 caracteres')
    const existe = await db.usuarios.where('correo').equalsIgnoreCase(correo.trim()).first()
    if (existe) throw new Error('Ya existe un usuario con ese correo')
    return db.usuarios.add({ nombre: nombre.trim(), correo: correo.trim().toLowerCase(), passwordHash: hash(clave), rol, estado: 'activo' })
  },
  async actualizar(id, { nombre, correo, clave, rol, estado }) {
    validar({ nombre, correo, rol })
    const otro = await db.usuarios.where('correo').equalsIgnoreCase(correo.trim()).first()
    if (otro && otro.id !== id) throw new Error('Ya existe un usuario con ese correo')
    const cambios = { nombre: nombre.trim(), correo: correo.trim().toLowerCase(), rol, estado }
    if (clave) {
      if (clave.length < 6) throw new Error('La contraseña debe tener al menos 6 caracteres')
      cambios.passwordHash = hash(clave)
    }
    return db.usuarios.update(id, cambios)
  },
  async eliminar(id) {
    const reservas = await db.reservas.where('usuarioId').equals(id).count()
    if (reservas > 0) throw new Error('No se puede eliminar: tiene reservas. Mejor desactívalo.')
    return db.usuarios.delete(id)
  },
}

