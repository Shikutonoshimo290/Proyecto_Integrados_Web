import { db } from '../db/database'
import { ESTADO_RESERVA, TIPO_RESERVA } from '../utils/constantes'
import { aMinutos, solapan, sumarDias, diaSemanaDe, yaOcurrio } from '../utils/horas'

// Estados de cada celda: mantenimiento, bloqueado, reservado, pendiente, parcial, pasado, libre.
export const calendarioService = {
  async semana(laboratorioId, lunesISO) {
    laboratorioId = Number(laboratorioId)
    const domingoISO = sumarDias(lunesISO, 6)
    const [lab, horarios, bloqueos, reservas, equipos] = await Promise.all([
      db.laboratorios.get(laboratorioId),
      db.horarios.where('laboratorioId').equals(laboratorioId).toArray(),
      db.bloqueos.where('laboratorioId').equals(laboratorioId).filter((b) => b.fecha >= lunesISO && b.fecha <= domingoISO).toArray(),
      db.reservas.where('laboratorioId').equals(laboratorioId)
        .filter((r) => r.fecha >= lunesISO && r.fecha <= domingoISO && [ESTADO_RESERVA.APROBADA, ESTADO_RESERVA.PENDIENTE].includes(r.estado)).toArray(),
      db.equipos.where('laboratorioId').equals(laboratorioId).toArray(),
    ])
    const totalEquipos = equipos.filter((e) => e.estado === 'operativo').length

    const dias = Array.from({ length: 7 }, (_, i) => sumarDias(lunesISO, i))
      .map((fecha) => ({ fecha, diaSemana: diaSemanaDe(fecha) }))
      .filter((d) => horarios.some((h) => h.diaSemana === d.diaSemana))

    const clavesFranjas = [...new Set(horarios.map((h) => `${h.horaInicio}-${h.horaFin}`))]
      .sort((a, b) => aMinutos(a.split('-')[0]) - aMinutos(b.split('-')[0]))

    const filas = clavesFranjas.map((clave) => {
      const [horaInicio, horaFin] = clave.split('-')
      const celdas = dias.map((d) => {
        if (!horarios.some((h) => h.diaSemana === d.diaSemana && h.horaInicio === horaInicio && h.horaFin === horaFin)) return null
        if (lab?.estado === 'mantenimiento') return { estado: 'mantenimiento', detalle: 'Laboratorio en mantenimiento' }
        const bloqueo = bloqueos.find((b) => b.fecha === d.fecha && solapan(b.horaInicio, b.horaFin, horaInicio, horaFin))
        if (bloqueo) return { estado: 'bloqueado', detalle: `${bloqueo.tipo}${bloqueo.motivo ? ': ' + bloqueo.motivo : ''}` }
        const delTramo = reservas.filter((r) => r.fecha === d.fecha && solapan(r.horaInicio, r.horaFin, horaInicio, horaFin))
        const deLab = delTramo.filter((r) => r.tipo === TIPO_RESERVA.LABORATORIO)
        if (deLab.some((r) => r.estado === ESTADO_RESERVA.APROBADA)) return { estado: 'reservado', detalle: 'Laboratorio reservado' }
        if (deLab.length) return { estado: 'pendiente', detalle: 'Solicitud pendiente' }
        const deEquipo = delTramo.filter((r) => r.tipo === TIPO_RESERVA.EQUIPO)
        if (deEquipo.length) return { estado: 'parcial', detalle: `${deEquipo.length}/${totalEquipos} equipos reservados` }
        if (yaOcurrio(d.fecha, horaFin)) return { estado: 'pasado', detalle: 'Ya pasó' }
        return { estado: 'libre', detalle: 'Disponible' }
      })
      return { horaInicio, horaFin, celdas }
    })
    return { laboratorio: lab, dias, filas }
  },
}
