# Reservas de Laboratorios

Aplicación web para gestionar reservas de laboratorios y equipos, con roles Administrador, Docente y Estudiante.
Proyecto Integrador de Programación y Plataformas Web.

## Tecnologías
Vue 3 + Vite · Tailwind CSS · Vue Router · Dexie (IndexedDB, base local en el navegador) · bcryptjs

## Requisitos
Node.js 20.19 o superior y Git.

## Instalación y ejecución
1. `git clone https://github.com/Shikutonoshimo290/Proyecto_Integrados_Web.git`
2. `cd Proyecto_Integrados_Web`
3. `npm install`
4. `npm run dev`
5. Abrir http://localhost:5173

### Inicialización de la base de datos y datos semilla
La aplicación utiliza IndexedDB ("ReservasLabDB") mediante Dexie. No requiere scripts externos ni servidor:
- **Creación automática:** Al abrir la app por primera vez, `src/main.js` ejecuta `sembrarDatos()` que crea las 8 tablas definidas en `src/db/database.js` y carga los usuarios de prueba, laboratorios, equipos y horarios desde `src/db/seed.js`.
- **Restablecimiento:** Si necesitas limpiar la base y recargar los datos semilla durante el desarrollo, usa el botón **"Restablecer datos de prueba"** en la pantalla de login. Esto borra IndexedDB y sessionStorage, y redirige al login para reiniciar el seed.

## Usuarios de prueba
| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | admin@lab.edu | admin123 |
| Docente | docente@lab.edu | docente123 |
| Estudiante | estudiante@lab.edu | estudiante123 |
| Estudiante | estudiante2@lab.edu | estudiante123 |

## Roles y funcionalidades
### Administrador
Consulta el resumen del sistema, gestiona usuarios y revisa reportes.
También puede acceder a laboratorios, equipos, horarios, reservas, incidencias y notificaciones.

### Docente
Consulta su panel y puede solicitar laboratorios para clases o prácticas.
Tiene accesos a sus reservas, el calendario, incidencias y notificaciones.

### Estudiante
Consulta su panel y puede reservar equipos de laboratorio.
Tiene accesos a sus reservas, el calendario, incidencias y notificaciones.

## Estructura del proyecto
- `src/db/`: esquema de Dexie (`database.js`) y datos de prueba (`seed.js`).
- `src/utils/`: constantes del dominio y utilidades de fechas/horas.
- `src/services/`: capa de acceso a datos separada de las vistas.
- `src/composables/`: gestión de sesión y estado compartido de notificaciones.
- `src/layouts/`: estructura común de los paneles diferenciados por rol.
- `src/router/`: rutas protegidas con guards según el rol.
- `src/views/`: pantallas organizadas por rol y módulos compartidos.
- `src/assets/`: estilos globales con Tailwind CSS.
- `docs/evidencias/`: capturas de pantalla de pruebas y flujos (R01–R28).
- `docs/informe/`: documentos individuales de cada integrante y guía de usuario.

## Arquitectura
Se eligió la Opción B: aplicación solo en el navegador. No requiere servidor ni API y se puede ejecutar localmente con los comandos de instalación. Dexie utiliza IndexedDB para persistir datos en el navegador, y la capa `src/services` mantiene separadas las operaciones de datos de las vistas. Las contraseñas de prueba se almacenan como hashes bcrypt. Esta opción permitió avanzar dentro del tiempo disponible y facilita ejecutar el prototipo en distintos equipos.

## Base de datos
El [modelo entidad-relación](docs/modelo-er.md) describe las ocho tablas implementadas: usuarios, laboratorios, equipos, horarios, bloqueos, reservas, incidencias y notificaciones. Este diagrama coincide exactamente con el esquema definido en `src/db/database.js`. La creación de tablas y la carga de datos semilla están automatizadas en `src/db/seed.js`.

## Reparto del trabajo
| Integrante | Módulos |
|---|---|
| Renato | Base, autenticación, usuarios, notificaciones y reportes |
| Luis | Laboratorios, equipos, horarios, bloqueos, calendario e incidencias |
| Michael | Reservas, validaciones, historial y prototipo |

## Prototipo navegable en Figma
Puedes revisar el flujo interactivo completo (roles `Admin`, `Docente` y `Estudiante`, gestión de reservas, historial y calendario semanal) aquí:
- [Ver prototipo navegable en Figma](https://www.figma.com/design/lB51EF3XnzVHxN4vyYgBzj/Proyecto_Integrados_Web---Reservas?node-id=0-1&t=OVQFpnOGeRkBT4aV-1)

### Pantallas incluidas
- **Login:** acceso estándar y acceso rápido por rol (`Admin`, `Docente`, `Estudiante`).
- **Panel Admin — Reservas:** filtros por estado y acciones de aprobación o rechazo.
- **Docente — Solicitar laboratorio:** formulario de solicitud y aviso de validación por posible cruce de horario.
- **Estudiante — Reservar equipo:** selección de laboratorio, fecha y horario con disponibilidad y cupos por tipo de equipo.
- **Mis Reservas:** historial de solicitudes con estados por color y opción de cancelar.
- **Calendario Semanal:** vista semanal de reservas aprobadas y pendientes con acceso a nueva reserva.

## Entregables y recursos adicionales
- **Tablero Kanban:** [GitHub Projects - Reservas Laboratorios](https://github.com/Shikutonoshimo290/Proyecto_Integrados_Web/projects)
- **Evidencias visuales:** Capturas de pruebas y flujos en `docs/evidencias/` (R01–R28).
- **Informes individuales:** Detalles técnicos y retrospectivas en `docs/informe/`.
- **Video de presentación:** Grabación de 12 minutos explicando arquitectura, roles y funcionalidades desarrolladas por cada integrante.