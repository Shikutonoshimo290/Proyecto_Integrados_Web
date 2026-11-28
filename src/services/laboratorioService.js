import { db } from '../db/database'
import { ESTADOS_LABORATORIO } from '../utils/constantes'

function validar({ nombre, ubicacion, capacidad, estado }) {
  if (!nombre || !nombre.trim()) throw new Error('El nombre es obligatorio')
  if (!ubicacion || !ubicacion.trim()) throw new Error('La ubicación es obligatoria')
  const cap = Number(capacidad)
  if (!Number.isInteger(cap) || cap < 1) throw new Error('La capacidad debe ser un número entero mayor a 0')
  if (!ESTADOS_LABORATORIO.includes(estado)) throw new Error('Estado no válido')
}

const limpiar = (d) => ({
  nombre: d.nombre.trim(),
  ubicacion: d.ubicacion.trim(),
  capacidad: Number(d.capacidad),
  software: (d.software || '').trim(),
  foto: (d.foto || '').trim(),
  estado: d.estado,
})

async function nombreDuplicado(nombre, idActual = null) {
  const otro = await db.laboratorios.where('nombre').equalsIgnoreCase(nombre.trim()).first()
  return otro && otro.id !== idActual
}

export const laboratorioService = {
  listar() { return db.laboratorios.orderBy('nombre').toArray() },
  obtener(id) { return db.laboratorios.get(id) },
  async crear(datos) {
    validar(datos)
    if (await nombreDuplicado(datos.nombre)) throw new Error('Ya existe un laboratorio con ese nombre')
    return db.laboratorios.add(limpiar(datos))
  },
  async actualizar(id, datos) {
    validar(datos)
    if (await nombreDuplicado(datos.nombre, id)) throw new Error('Ya existe un laboratorio con ese nombre')
    return db.laboratorios.update(id, limpiar(datos))
  },
  async eliminar(id) {
    const [equipos, reservas] = await Promise.all([
      db.equipos.where('laboratorioId').equals(id).count(),
      db.reservas.where('laboratorioId').equals(id).count(),
    ])
    if (equipos > 0) throw new Error('No se puede eliminar: tiene equipos registrados. Muévelos o ponlo en mantenimiento.')
    if (reservas > 0) throw new Error('No se puede eliminar: tiene reservas. Mejor ponlo en mantenimiento.')
    await db.transaction('rw', db.laboratorios, db.horarios, db.bloqueos, async () => {
      await db.horarios.where('laboratorioId').equals(id).delete()
      await db.bloqueos.where('laboratorioId').equals(id).delete()
      await db.laboratorios.delete(id)
    })
  },
}