# Guía del Módulo de Reservas y Validaciones

Documentación técnica y funcional del flujo de reservas de laboratorios y equipos, validaciones de disponibilidad y gestión de estados en el sistema.

## Arquitectura y Persistencia

- **Base de datos local:** IndexedDB gestionada mediante Dexie en `src/db/database.js`, con el almacén `reservas` indexado por `++id, usuarioId, laboratorioId, equipoId, fecha, estado` y soporte de `bloqueos` y `equipos`.
- **Servicio central:** `src/services/reservaService.js` concentra la validación, creación, consulta semanal, consulta de historial, expiración automática de reservas vencidas y transiciones de estado.
- **Vistas conectadas:**
  - `src/views/docente/SolicitarLaboratorioView.vue` (reserva de laboratorio completo).
  - `src/views/estudiante/ReservarEquipoView.vue` (reserva de equipo individual en laboratorio).
  - `src/views/admin/ReservasView.vue` (revisión, aprobación y rechazo).
  - `src/views/shared/MisReservasView.vue` (historial por usuario, filtrado por estado y cancelación).

## Reglas de Validación 

- **Campos obligatorios y rango horario:** exige `laboratorioId`, `fecha`, `horaInicio` y `horaFin`, y verifica que la hora de fin sea posterior a la hora de inicio.
- **Bloqueos:** comprueba solapamientos en `db.bloqueos` para el laboratorio y fecha indicados antes de permitir la reserva.
- **Cruces de horario y disponibilidad:**
  - **Solicitud de laboratorio (`equipoId` ausente):** rechaza si existe cualquier reserva activa (`pendiente` o `aprobada`) que se solape en ese laboratorio y fecha (sea de laboratorio completo o de equipo).
  - **Solicitud de equipo (`equipoId` presente):** rechaza si el laboratorio completo está reservado en ese horario, si el equipo no existe o no tiene estado `operativo`, o si ese mismo equipo ya tiene reserva solapada en el rango horario.
- **Expiración automática (`finalizarVencidas`):** marca como `finalizada` las reservas `aprobada` cuya fecha y `horaFin` ya ocurrieron antes de consultar el calendario o el historial.

## Flujo por Rol y Estados

- **Docente:** solicita laboratorio completo desde `SolicitarLaboratorioView.vue` (se registra en estado `pendiente` y actualiza el contador de notificaciones).
- **Estudiante:** selecciona laboratorio y equipo operativo en `ReservarEquipoView.vue` (se registra en estado `pendiente` y actualiza el contador de notificaciones).
- **Administrador:** filtra y gestiona solicitudes en `ReservasView.vue` mediante `aprobarReserva(id)` (`aprobada`) o `rechazarReserva(id)` (`rechazada`).
- **Historial y cancelación:** en `MisReservasView.vue` cada usuario consulta su historial con `listarHistorial({ usuarioId, estado })` y puede cancelar reservas `pendiente` o `aprobada` mediante `cancelarReserva(id)` (`cancelada`).

## Ejecución y Pruebas

1. Instalar dependencias: `npm install`
2. Levantar el servidor de desarrollo: `npm run dev`
3. Iniciar sesión con los usuarios de prueba (`Docente Prueba`, `Estudiante Prueba`, `Administrador`) y verificar creación, mensajes de cruce/bloqueo, aprobación/rechazo, historial y cancelación.