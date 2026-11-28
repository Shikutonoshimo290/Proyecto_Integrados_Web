import { db } from '../db/database'
export const notificacionService = {
  crear({usuarioId,mensaje,tipo='general'}) { return db.notificaciones.add({usuarioId,mensaje,tipo,leida:false,fecha:new Date().toISOString()}) },
  async notificarAdmins(mensaje,tipo='general') { const admins=await db.usuarios.where('rol').equals('admin').toArray(); await Promise.all(admins.map(a=>notificacionService.crear({usuarioId:a.id,mensaje,tipo}))) },
  async listarPorUsuario(usuarioId) { const lista=await db.notificaciones.where('usuarioId').equals(usuarioId).toArray(); return lista.sort((a,b)=>b.fecha.localeCompare(a.fecha)) },
  contarNoLeidas(usuarioId) { return db.notificaciones.where('usuarioId').equals(usuarioId).filter(n=>!n.leida).count() },
  marcarLeida(id) { return db.notificaciones.update(id,{leida:true}) },
  marcarTodasLeidas(usuarioId) { return db.notificaciones.where('usuarioId').equals(usuarioId).modify({leida:true}) },
}
