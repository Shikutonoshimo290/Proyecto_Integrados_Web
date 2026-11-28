import { db } from '../db/database'
import { TIPOS_BLOQUEO } from '../utils/constantes'
import { aMinutos, solapan } from '../utils/horas'

const FORMATO_HORA = /^([01]\d|2[0-3]):[0-5]\d$/
export const TODO_EL_DIA = { horaInicio: '00:00', horaFin: '23:59' }

export const bloqueoService = {
  async listarPorLaboratorio(laboratorioId) {
    const lista = await db.bloqueos.where('laboratorioId').equals(Number(laboratorioId)).toArray()
    return lista.sort((a, b) => a.fecha.localeCompare(b.fecha) || aMinutos(a.horaInicio) - aMinutos(b.horaInicio))
  },
  async crear({ laboratorioId, fecha, horaInicio, horaFin, tipo, motivo }) {
    laboratorioId = Number(laboratorioId)
    if (!laboratorioId) throw new Error('Selecciona un laboratorio')
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha || '')) throw new Error('Indica la fecha del bloqueo')
    if (!FORMATO_HORA.test(horaInicio || '') || !FORMATO_HORA.test(horaFin || '')) throw new Error('Indica hora de inicio y de fin')
    if (aMinutos(horaInicio) >= aMinutos(horaFin)) throw new Error('La hora de fin debe ser mayor que la de inicio')
    if (!TIPOS_BLOQUEO.includes(tipo)) throw new Error('Tipo de bloqueo no válido')
    return db.bloqueos.add({ laboratorioId, fecha, horaInicio, horaFin, tipo, motivo: (motivo || '').trim() })
  },
  eliminar(id) { return db.bloqueos.delete(id) },

  // Para validar reservas (Mateo): devuelve el bloqueo que se cruza o null.
  async buscarBloqueo(laboratorioId, fecha, horaInicio, horaFin) {
    const delDia = await db.bloqueos.where('laboratorioId').equals(Number(laboratorioId)).filter((b) => b.fecha === fecha).toArray()
    return delDia.find((b) => solapan(b.horaInicio, b.horaFin, horaInicio, horaFin)) || null
  },
  async estaBloqueado(laboratorioId, fecha, horaInicio, horaFin) {
    return (await bloqueoService.buscarBloqueo(laboratorioId, fecha, horaInicio, horaFin)) !== null
  },
}