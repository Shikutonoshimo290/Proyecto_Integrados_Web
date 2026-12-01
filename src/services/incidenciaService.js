import { db } from '../db/database'
import { ESTADOS_INCIDENCIA, PRIORIDADES } from '../utils/constantes'
import { notificacionService } from './notificacionService'

// Estado del equipo que se aplica según el estado de la incidencia.
const ESTADO_EQUIPO_POR_INCIDENCIA = { 'en proceso': 'en reparación', resuelta: 'operativo' }

async function enriquecer(incidencias) {
  const [equipos, labs, usuarios] = await Promise.all([db.equipos.toArray(), db.laboratorios.toArray(), db.usuarios.toArray()])
  const equipoPorId = Object.fromEntries(equipos.map((e) => [e.id, e]))
  const labPorId = Object.fromEntries(labs.map((l) => [l.id, l.nombre]))
  const usuarioPorId = Object.fromEntries(usuarios.map((u) => [u.id, u.nombre]))
  return incidencias
    .map((i) => {
      const equipo = equipoPorId[i.equipoId]
      return {
        ...i,
        equipoCodigo: equipo?.codigo || '(equipo eliminado)',
        laboratorio: equipo ? labPorId[equipo.laboratorioId] || '-' : '-',
        reportadoPor: usuarioPorId[i.usuarioId] || '-',
      }
    })
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
}

export const incidenciaService = {
  async listar() { return enriquecer(await db.incidencias.toArray()) },
  async listarPorUsuario(usuarioId) { return enriquecer(await db.incidencias.where('usuarioId').equals(usuarioId).toArray()) },

  async reportar({ equipoId, usuarioId, descripcion, prioridad }) {
    equipoId = Number(equipoId)
    const equipo = equipoId ? await db.equipos.get(equipoId) : null
    if (!equipo) throw new Error('Selecciona el equipo con el problema')
    if (!descripcion || descripcion.trim().length < 10) throw new Error('Describe el problema (mínimo 10 caracteres)')
    if (!PRIORIDADES.includes(prioridad)) throw new Error('Prioridad no válida')
    const id = await db.incidencias.add({
      equipoId, usuarioId, descripcion: descripcion.trim(), prioridad,
      estado: 'abierta', comentarioAdmin: '', fecha: new Date().toISOString(),
    })
    await notificacionService.notificarAdmins(`Nueva incidencia (${prioridad}) en el equipo ${equipo.codigo}`, 'incidencia')
    return id
  },

  async actualizar(id, { estado, comentarioAdmin }) {
    if (!ESTADOS_INCIDENCIA.includes(estado)) throw new Error('Estado no válido')
    const incidencia = await db.incidencias.get(id)
    if (!incidencia) throw new Error('La incidencia ya no existe')
    await db.incidencias.update(id, { estado, comentarioAdmin: (comentarioAdmin || '').trim() })
    const nuevoEstadoEquipo = ESTADO_EQUIPO_POR_INCIDENCIA[estado]
    if (nuevoEstadoEquipo) await db.equipos.update(incidencia.equipoId, { estado: nuevoEstadoEquipo })
    if (estado !== incidencia.estado) {
      const equipo = await db.equipos.get(incidencia.equipoId)
      await notificacionService.crear({
        usuarioId: incidencia.usuarioId,
        mensaje: `Tu incidencia del equipo ${equipo?.codigo || ''} ahora está "${estado}"`,
        tipo: 'incidencia',
      })
    }
  },
}