import { db } from '../db/database'
import { ESTADOS_EQUIPO, TIPOS_EQUIPO } from '../utils/constantes'

async function validar({ codigo, tipo, laboratorioId, estado }, idActual = null) {
  if (!codigo || !codigo.trim()) throw new Error('El código es obligatorio')
  if (!TIPOS_EQUIPO.includes(tipo)) throw new Error('Tipo de equipo no válido')
  if (!ESTADOS_EQUIPO.includes(estado)) throw new Error('Estado no válido')
  if (!laboratorioId || !(await db.laboratorios.get(Number(laboratorioId)))) throw new Error('Selecciona un laboratorio válido')
  const otro = await db.equipos.where('codigo').equals(codigo.trim().toUpperCase()).first()
  if (otro && otro.id !== idActual) throw new Error('Ya existe un equipo con ese código')
}

const limpiar = (d) => ({
  codigo: d.codigo.trim().toUpperCase(),
  tipo: d.tipo,
  laboratorioId: Number(d.laboratorioId),
  estado: d.estado,
})

export const equipoService = {
  async listar(laboratorioId = null) {
    const lista = laboratorioId
      ? await db.equipos.where('laboratorioId').equals(Number(laboratorioId)).toArray()
      : await db.equipos.toArray()
    return lista.sort((a, b) => a.codigo.localeCompare(b.codigo))
  },
  async crear(datos) {
    await validar(datos)
    return db.equipos.add(limpiar(datos))
  },
  async actualizar(id, datos) {
    await validar(datos, id)
    return db.equipos.update(id, limpiar(datos))
  },
  async eliminar(id) {
    const [reservas, incidencias] = await Promise.all([
      db.reservas.where('equipoId').equals(id).count(),
      db.incidencias.where('equipoId').equals(id).count(),
    ])
    if (reservas > 0 || incidencias > 0) throw new Error('No se puede eliminar: tiene reservas o incidencias. Cambia su estado a "dañado" o "en reparación".')
    return db.equipos.delete(id)
  },
}