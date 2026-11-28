import Dexie from 'dexie'
export const db = new Dexie('ReservasLabDB')
db.version(1).stores({
  usuarios: '++id, &correo, rol', laboratorios: '++id, nombre, estado',
  equipos: '++id, &codigo, laboratorioId, estado', horarios: '++id, laboratorioId, diaSemana',
  bloqueos: '++id, laboratorioId, fecha', reservas: '++id, usuarioId, laboratorioId, equipoId, fecha, estado',
  incidencias: '++id, equipoId, usuarioId, estado', notificaciones: '++id, usuarioId, fecha',
})
