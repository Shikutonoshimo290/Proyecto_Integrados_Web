import Dexie from 'dexie'
import bcrypt from 'bcryptjs'
import { db } from './database'
import { ROLES } from '../utils/constantes'

const hash = (clave) => bcrypt.hashSync(clave, 10).replace(/^\$2b\$/, () => '$2a$')

async function sembrarUsuarios() {
  if ((await db.usuarios.count()) > 0) return
  await db.usuarios.bulkAdd([
    { nombre: 'Administrador', correo: 'admin@lab.edu', passwordHash: hash('admin123'), rol: ROLES.ADMIN, estado: 'activo' },
    { nombre: 'Docente Prueba', correo: 'docente@lab.edu', passwordHash: hash('docente123'), rol: ROLES.DOCENTE, estado: 'activo' },
    { nombre: 'Estudiante Prueba', correo: 'estudiante@lab.edu', passwordHash: hash('estudiante123'), rol: ROLES.ESTUDIANTE, estado: 'activo' },
    { nombre: 'Estudiante Dos', correo: 'estudiante2@lab.edu', passwordHash: hash('estudiante123'), rol: ROLES.ESTUDIANTE, estado: 'activo' },
  ])
}

async function sembrarLaboratorios() {
  if ((await db.laboratorios.count()) > 0) return
  const lab1 = await db.laboratorios.add({
    nombre: 'Laboratorio de Software 1', ubicacion: 'Edificio A, piso 2', capacidad: 5,
    software: 'VS Code, Node.js, Git, XAMPP', foto: '', estado: 'disponible',
  })
  const lab2 = await db.laboratorios.add({
    nombre: 'Laboratorio de Redes', ubicacion: 'Edificio B, piso 1', capacidad: 4,
    software: 'Packet Tracer, Wireshark', foto: '', estado: 'disponible',
  })
  const lab3 = await db.laboratorios.add({
    nombre: 'Laboratorio de Hardware', ubicacion: 'Edificio B, piso 2', capacidad: 3,
    software: 'Diagnóstico de hardware', foto: '', estado: 'mantenimiento',
  })
  const equipos = []
  for (let i = 1; i <= 5; i++) equipos.push({ codigo: `LAB1-PC0${i}`, tipo: 'Computador', laboratorioId: lab1, estado: 'operativo' })
  for (let i = 1; i <= 3; i++) equipos.push({ codigo: `LAB2-PC0${i}`, tipo: 'Computador', laboratorioId: lab2, estado: 'operativo' })
  equipos.push(
    { codigo: 'LAB2-SW01', tipo: 'Switch', laboratorioId: lab2, estado: 'operativo' },
    { codigo: 'LAB3-PC01', tipo: 'Computador', laboratorioId: lab3, estado: 'dañado' },
    { codigo: 'LAB3-PC02', tipo: 'Computador', laboratorioId: lab3, estado: 'en reparación' },
    { codigo: 'LAB3-PC03', tipo: 'Computador', laboratorioId: lab3, estado: 'operativo' },
  )
  await db.equipos.bulkAdd(equipos)

  const franjas = [['07:00', '09:00'], ['09:00', '11:00'], ['11:00', '13:00'], ['14:00', '16:00']]
  const horarios = []
  for (const laboratorioId of [lab1, lab2, lab3]) {
    for (let diaSemana = 1; diaSemana <= 5; diaSemana++) {
      for (const [horaInicio, horaFin] of franjas) horarios.push({ laboratorioId, diaSemana, horaInicio, horaFin })
    }
  }
  await db.horarios.bulkAdd(horarios)
}

export async function sembrarDatos() {
  await sembrarUsuarios()
  await sembrarLaboratorios()
}

export async function restablecerDatos() {
  db.close()
  await Dexie.delete('ReservasLabDB')
  sessionStorage.clear()
  window.location.href = '/login'
}

