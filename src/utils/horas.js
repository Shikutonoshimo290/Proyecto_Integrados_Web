export const DIAS = ['', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
export const aMinutos = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m }
export const solapan = (iniA, finA, iniB, finB) => aMinutos(iniA) < aMinutos(finB) && aMinutos(iniB) < aMinutos(finA)
const aISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const hoyISO = () => aISO(new Date())
export function sumarDias(fechaISO, n) { const d = new Date(`${fechaISO}T00:00:00`); d.setDate(d.getDate() + n); return aISO(d) }
export function diaSemanaDe(fechaISO) { const d = new Date(`${fechaISO}T00:00:00`).getDay(); return d === 0 ? 7 : d }
export const lunesDeSemana = (fechaISO) => sumarDias(fechaISO, -(diaSemanaDe(fechaISO) - 1))
export const yaOcurrio = (fechaISO, hhmm) => new Date(`${fechaISO}T${hhmm}:00`) <= new Date()
