import { db } from '../db/database'
import { ESTADO_RESERVA } from '../utils/constantes'
import { aMinutos, sumarDias, yaOcurrio } from '../utils/horas'

function haySolapamiento(inicioA, finA, inicioB, finB) {
  const a0 = aMinutos(inicioA)
  const a1 = aMinutos(finA)
  const b0 = aMinutos(inicioB)
  const b1 = aMinutos(finB)
  return a0 < b1 && a1 > b0
}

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

  async validarReserva(datos) {
    const {
      laboratorioId,
      equipoId = null,
      fecha,
      horaInicio,
      horaFin,
      excluirReservaId = null,
    } = datos

    if (!laboratorioId || !fecha || !horaInicio || !horaFin) {
      return { valida: false, motivo: 'Completa laboratorio, fecha y horario.' }
    }

    if (aMinutos(horaFin) <= aMinutos(horaInicio)) {
      return {
        valida: false,
        motivo: 'La hora de fin debe ser posterior a la hora de inicio.',
      }
    }

    const labId = Number(laboratorioId)

    if (db.bloqueos) {
      const bloqueos = await db.bloqueos
        .where('laboratorioId')
        .equals(labId)
        .toArray()
      const bloqueado = bloqueos.some(
        (b) =>
          b.fecha === fecha &&
          haySolapamiento(horaInicio, horaFin, b.horaInicio, b.horaFin)
      )
      if (bloqueado) {
        return {
          valida: false,
          motivo: 'El laboratorio o franja horaria se encuentra bloqueada.',
        }
      }
    }

    const reservasDia = await db.reservas
      .where('laboratorioId')
      .equals(labId)
      .filter(
        (r) =>
          r.id !== excluirReservaId &&
          r.fecha === fecha &&
          (r.estado === ESTADO_RESERVA.PENDIENTE ||
            r.estado === ESTADO_RESERVA.APROBADA)
      )
      .toArray()

    const cruces = reservasDia.filter((r) =>
      haySolapamiento(horaInicio, horaFin, r.horaInicio, r.horaFin)
    )

    if (!equipoId) {
      if (cruces.length > 0) {
        return {
          valida: false,
          motivo: 'Existe un cruce de horario con otra reserva en el laboratorio.',
        }
      }
      return { valida: true, motivo: '' }
    }

    const hayReservaLabCompleto = cruces.some((r) => !r.equipoId)
    if (hayReservaLabCompleto) {
      return {
        valida: false,
        motivo: 'El laboratorio completo está reservado en ese horario.',
      }
    }

    const eqId = Number(equipoId)
    const equipo = await db.equipos.get(eqId)
    if (!equipo || equipo.estado !== 'operativo') {
      return {
        valida: false,
        motivo: 'El equipo seleccionado no está operativo.',
      }
    }

    const equipoOcupado = cruces.some((r) => Number(r.equipoId) === eqId)
    if (equipoOcupado) {
      return {
        valida: false,
        motivo: 'Este equipo ya está reservado en el horario elegido.',
      }
    }

    return { valida: true, motivo: '' }
  },

  async crearReserva(datos) {
    await reservaService.finalizarVencidas()

    const validacion = await reservaService.validarReserva(datos)
    if (!validacion.valida) {
      throw new Error(validacion.motivo)
    }

    const nuevaReserva = {
      laboratorioId: Number(datos.laboratorioId),
      equipoId: datos.equipoId ? Number(datos.equipoId) : null,
      usuarioId: datos.usuarioId ?? null,
      solicitante: datos.solicitante || 'Usuario',
      rol: datos.rol || 'Estudiante',
      motivo: (datos.motivo || '').trim(),
      fecha: datos.fecha,
      horaInicio: datos.horaInicio,
      horaFin: datos.horaFin,
      estado: datos.estado || ESTADO_RESERVA.PENDIENTE,
      creadaEn: new Date().toISOString(),
    }

    const id = await db.reservas.add(nuevaReserva)
    return { id, ...nuevaReserva }
  },

  async listarHistorial(filtros = {}) {
    await reservaService.finalizarVencidas()

    let lista = await db.reservas.toArray()

    if (filtros.usuarioId !== undefined && filtros.usuarioId !== null) {
      lista = lista.filter((r) => String(r.usuarioId) === String(filtros.usuarioId))
    }

    if (filtros.laboratorioId) {
      lista = lista.filter(
        (r) => Number(r.laboratorioId) === Number(filtros.laboratorioId)
      )
    }

    if (filtros.estado && filtros.estado !== 'Todas') {
      lista = lista.filter((r) => r.estado === filtros.estado)
    }

    return lista.sort(
      (a, b) =>
        b.fecha.localeCompare(a.fecha) ||
        aMinutos(b.horaInicio) - aMinutos(a.horaInicio)
    )
  },

  async cambiarEstado(id, nuevoEstado) {
    const reservaId = Number(id)
    await db.reservas.update(reservaId, { estado: nuevoEstado })
    return db.reservas.get(reservaId)
  },

  async aprobarReserva(id) {
    return reservaService.cambiarEstado(id, ESTADO_RESERVA.APROBADA)
  },

  async rechazarReserva(id) {
    return reservaService.cambiarEstado(id, ESTADO_RESERVA.RECHAZADA)
  },

  async cancelarReserva(id) {
    return reservaService.cambiarEstado(id, ESTADO_RESERVA.CANCELADA)
  },
}