import { db } from '../db/database'
import { ESTADO_RESERVA } from '../utils/constantes'
import { aMinutos, sumarDias, yaOcurrio } from '../utils/horas'

export const reservaService = {
  async finalizarVencidas() {
    const aprobadas = await db.reservas
      .where('estado')
      .equals(ESTADO_RESERVA.APROBADA)
      .toArray()

    const vencidasIds = aprobadas
      .filter((r) => yaOcurrio(r.fecha, r.horaFin))
      .map((r) => r.id)

    if (vencidasIds.length > 0) {
      await db.reservas
        .where('id')
        .anyOf(vencidasIds)
        .modify({ estado: ESTADO_RESERVA.FINALIZADA })
    }
  },

  async listarPorLaboratorioYSemana(laboratorioId, lunesISO) {
    await reservaService.finalizarVencidas()

    const labId = Number(laboratorioId)
    const domingoISO = sumarDias(lunesISO, 6)

    const lista = await db.reservas
      .where('laboratorioId')
      .equals(labId)
      .filter(
        (r) =>
          r.fecha >= lunesISO &&
          r.fecha <= domingoISO &&
          (r.estado === ESTADO_RESERVA.PENDIENTE ||
            r.estado === ESTADO_RESERVA.APROBADA)
      )
      .toArray()

    return lista.sort(
      (a, b) =>
        a.fecha.localeCompare(b.fecha) ||
        aMinutos(a.horaInicio) - aMinutos(b.horaInicio)
    )
  },
}