# Guion del video completo (12 minutos, 4 por cada uno)

## Renato (0:00 - 4:00)

1. (0:00) Me presento y digo qué desarrollé: base, autenticación, usuarios, notificaciones y reportes.
2. (0:20) Arquitectura: Opción B, IndexedDB con Dexie. Muestro `src/db/database.js` y el diagrama `docs/modelo-er.md`.
3. (0:50) Seed y hash: muestro `src/db/seed.js` y en F12 → IndexedDB los `passwordHash` que empiezan con `$2a$10$`.
4. (1:20) Autenticación y roles: inicio sesión como admin, docente y estudiante; muestro los tres paneles de colores distintos y el rebote de rutas protegidas (`router/index.js`, `beforeEach`).
5. (2:00) CRUD de usuarios: creo, edito, desactivo y elimino; muestro `usuarioService.js`.
6. (2:40) Notificaciones: contador en el menú y bandeja; muestro `notificacionService.js`.
7. (3:10) Reportes y dashboard del admin.
8. (3:40) Tablero de GitHub: muestro mis issues cerrados y mis commits.

## Luis (4:00 - 8:00)

1. (4:00) Se presenta y dice qué desarrolló: laboratorios, equipos, horarios, bloqueos, calendario e incidencias.
2. (4:20) Muestra `src/services/laboratorioService.js` y `equipoService.js`: CRUD con validaciones (no eliminar si tiene equipos o reservas).
3. (4:50) Muestra `src/services/horarioService.js` y `bloqueoService.js`: franjas horarias y bloqueos con validación de solapamiento.
4. (5:20) Muestra `src/services/calendarioService.js` y la vista `CalendarioView.vue`: grilla semanal con estados libre, bloqueado, reservado, pendiente y parcial.
5. (6:00) Muestra `src/services/incidenciaService.js` y las vistas `IncidenciasView.vue` y `ReportarIncidenciaView.vue`: reportar daños, gestionar incidencias y cambiar estado de equipos.
6. (6:40) Prueba en vivo: crea un laboratorio, un equipo, una franja horaria, un bloqueo, reporta una incidencia y gestiona como admin.
7. (7:20) Muestra el tablero de GitHub con sus issues cerrados y sus commits.

## Michael (8:00 - 12:00)

1. (8:00) Se presenta y dice qué desarrolló: reservas, validaciones, historial y prototipo.
2. (8:20) Muestra `src/services/reservaService.js`: validaciones completas (fecha pasada, franja existente, bloqueo, solapamiento, capacidad, equipo operativo).
3. (9:00) Muestra `SolicitarLaboratorioView.vue`: docente solicita laboratorio completo, queda Pendiente.
4. (9:30) Muestra `ReservarEquipoView.vue`: estudiante reserva equipo, se aprueba solo si hay cupo.
5. (10:00) Muestra `ReservasView.vue` (admin): aprobar o rechazar con mensaje, cancelar reservas de estudiantes cuando se aprueba laboratorio completo.
6. (10:30) Muestra `MisReservasView.vue`: historial, cancelar reservas futuras, paso automático a Finalizada.
7. (11:00) Muestra el prototipo en Figma con el enlace del README.
8. (11:30) Muestra el tablero de GitHub con sus issues cerrados y sus commits.

## Cambio en vivo (preparar uno de estos)

- Agregar un campo al formulario de usuarios (ej: teléfono).
- Cambiar el color de un panel (ej: admin de azul a morado).
- Añadir un enlace al menú (ej: "Ayuda" que lleve a una página vacía).