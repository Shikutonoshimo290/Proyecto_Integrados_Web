import bcrypt from 'bcryptjs'
import { db } from '../db/database'
const ROLES_GESTIONABLES=['docente','estudiante']
function validar({nombre,correo,rol}){if(!nombre||!nombre.trim())throw new Error('El nombre es obligatorio');if(!/^\S+@\S+\.\S+$/.test(correo||''))throw new Error('El correo no es válido');if(!ROLES_GESTIONABLES.includes(rol))throw new Error('Rol no permitido')}
export const usuarioService={
 async listar(){const todos=await db.usuarios.toArray();return todos.filter(u=>ROLES_GESTIONABLES.includes(u.rol)).map(({passwordHash,...u})=>u)},
 async crear({nombre,correo,clave,rol}){validar({nombre,correo,rol});if(!clave||clave.length<6)throw new Error('La contraseña debe tener al menos 6 caracteres');const existe=await db.usuarios.where('correo').equalsIgnoreCase(correo.trim()).first();if(existe)throw new Error('Ya existe un usuario con ese correo');return db.usuarios.add({nombre:nombre.trim(),correo:correo.trim().toLowerCase(),passwordHash:bcrypt.hashSync(clave,10),rol,estado:'activo'})},
}
