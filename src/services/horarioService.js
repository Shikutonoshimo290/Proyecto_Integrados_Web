import { db } from '../db/database'
import { aMinutos, solapan } from '../utils/horas'

const FORMATO_HORA = /^([01]\d|2[0-3]):[0-5]\d$/

export const horarioService = {
  async listarPorLaboratorio(laboratorioId) {
    const lista = await db.horarios.where('laboratorioId').equals(Number(laboratorioId)).toArray()
    return lista.sort((a, b) => a.diaSemana - b.diaSemana || aMinutos(a.horaInicio) - aMinutos(b.horaInicio))
  },
  async crear({ laboratorioId, diaSemana, horaInicio, horaFin }) {
    laboratorioId = Number(laboratorioId)
    diaSemana = Number(diaSemana)
    if (!laboratorioId) throw new Error('Selecciona un laboratorio')
    if (!(diaSemana >= 1 && diaSemana <= 7)) throw new Error('Día no válido')
    if (!FORMATO_HORA.test(horaInicio || '') || !FORMATO_HORA.test(horaFin || '')) throw new Error('Indica hora de inicio y de fin')
    if (aMinutos(horaInicio) >= aMinutos(horaFin)) throw new Error('La hora de fin debe ser mayor que la de inicio')
    const delDia = await db.horarios.where('laboratorioId').equals(laboratorioId).filter((h) => h.diaSemana === diaSemana).toArray()
    if (delDia.some((h) => solapan(h.horaInicio, h.horaFin, horaInicio, horaFin))) throw new Error('La franja se cruza con otra existente ese día')
    return db.horarios.add({ laboratorioId, diaSemana, horaInicio, horaFin })
  },
  eliminar(id) { return db.horarios.delete(id) },
}
