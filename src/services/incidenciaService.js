import { db } from '../db/database'
import { PRIORIDADES, ESTADOS_INCIDENCIA, ESTADOS_EQUIPO } from '../utils/constantes'
import { notificacionService } from './notificacionService'
import { equipoService } from './equipoService'

async function enriquecer(lista) {
  const [equipos, labs, usuarios] = await Promise.all([
    db.equipos.toArray(),
    db.laboratorios.toArray(),
    db.usuarios.toArray(),
  ])
  const eq = Object.fromEntries(equipos.map((e) => [e.id, e]))
  const lb = Object.fromEntries(labs.map((l) => [l.id, l.nombre]))
  const us = Object.fromEntries(usuarios.map((u) => [u.id, u]))
  return lista
    .map((i) => {
      const e = eq[i.equipoId]
      return {
        ...i,
        equipoCodigo: e ? e.codigo : '(equipo eliminado)',
        equipoEstado: e ? e.estado : '',
        laboratorioNombre: e ? lb[e.laboratorioId]?.nombre || '-' : '-',
        reportante: us[i.usuarioId]?.nombre || 'Usuario eliminado',
      }
    })
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
}

export const incidenciaService = {
  async crear({ equipoId, usuarioId, descripcion, prioridad }) {
    equipoId = Number(equipoId)
    if (!equipoId) throw new Error('Selecciona el equipo con el problema')
    const equipo = await db.equipos.get(equipoId)
    if (!equipo) throw new Error('El equipo no existe')
    if (!descripcion || descripcion.trim().length < 5) throw new Error('Describe el daño (mínimo 5 caracteres)')
    if (!PRIORIDADES.includes(prioridad)) throw new Error('Prioridad no válida')
    const abiertas = await db.incidencias.where('equipoId').equals(equipoId).toArray()
    if (abiertas.some((i) => String(i.usuarioId) === String(usuarioId) && i.estado !== 'resuelta')) {
      throw new Error('Ya reportaste este equipo y esa incidencia sigue abierta.')
    }
    const id = await db.incidencias.add({
      equipoId,
      usuarioId,
      descripcion: descripcion.trim(),
      prioridad,
      estado: 'abierta',
      comentarioAdmin: '',
      fecha: new Date().toISOString(),
    })
    const lab = await db.laboratorios.get(equipo.laboratorioId)
    await notificacionService.notificarAdmins(
      `Nueva incidencia (prioridad ${prioridad}) en el equipo ${equipo.codigo}${lab ? ' de ' + lab.nombre : ''}.`,
      'incidencia',
    )
    return id
  },

  async listarPorUsuario(usuarioId) {
    const lista = await db.incidencias.where('usuarioId').equals(usuarioId).toArray()
    return enriquecer(lista)
  },

  async listar(estado = 'Todas') {
    let lista = await db.incidencias.toArray()
    if (estado && estado !== 'Todas') lista = lista.filter((i) => i.estado === estado)
    return enriquecer(lista)
  },

  async actualizar(id, { estado, comentarioAdmin = '', estadoEquipo = '' }) {
    const incidencia = await db.incidencias.get(Number(id))
    if (!incidencia) throw new Error('La incidencia no existe')
    if (!ESTADOS_INCIDENCIA.includes(estado)) throw new Error('Estado de incidencia no válido')
    if (estadoEquipo && !ESTADOS_EQUIPO.includes(estadoEquipo)) throw new Error('Estado de equipo no válido')
    const equipo = await db.equipos.get(incidencia.equipoId)
    const comentario = (comentarioAdmin || '').trim()
    const cambioEquipo = Boolean(equipo && estadoEquipo && estadoEquipo !== equipo.estado)
    const hayCambios =
      estado !== incidencia.estado || comentario !== (incidencia.comentarioAdmin || '') || cambioEquipo
    await db.incidencias.update(incidencia.id, { estado, comentarioAdmin: comentario })
    if (cambioEquipo) await equipoService.cambiarEstado(equipo.id, estadoEquipo)
    if (hayCambios) {
      await notificacionService.crear({
        usuarioId: incidencia.usuarioId,
        mensaje:
          `Tu incidencia sobre ${equipo ? equipo.codigo : 'un equipo'} ahora está "${estado}".` +
          (cambioEquipo ? ` El equipo quedó "${estadoEquipo}".` : '') +
          (comentario ? ` Comentario del administrador: ${comentario}` : ''),
        tipo: 'incidencia',
      })
    }
    return db.incidencias.get(incidencia.id)
  },
}