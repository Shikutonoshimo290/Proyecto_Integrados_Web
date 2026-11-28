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

La base de datos local (IndexedDB "ReservasLabDB") se crea y se carga con los datos semilla la primera vez que se abre la aplicación.
Para volver a empezar, usa el botón "Restablecer datos de prueba" de la pantalla de login.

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
- `src/db/`: esquema de Dexie y datos de prueba.
- `src/utils/`: constantes y utilidades de fechas y horas.
- `src/services/`: acceso a datos y reglas de negocio.
- `src/composables/`: sesión y estado compartido de notificaciones.
- `src/layouts/`: estructura común de los paneles por rol.
- `src/router/`: rutas y protección según el rol.
- `src/views/`: pantallas organizadas por rol y módulos compartidos.
- `src/assets/`: estilos globales con Tailwind CSS.

## Arquitectura
Se eligió la Opción B: aplicación solo en el navegador. No requiere servidor ni API y se puede ejecutar localmente con los comandos de instalación. Dexie utiliza IndexedDB para persistir datos en el navegador, y la capa `src/services` mantiene separadas las operaciones de datos de las vistas. Las contraseñas de prueba se almacenan como hashes bcrypt. Esta opción permitió avanzar dentro del tiempo disponible y facilita ejecutar el prototipo en distintos equipos.

## Base de datos
El [modelo entidad-relación](docs/modelo-er.md) describe las ocho tablas. `src/db/database.js` crea el esquema y `src/db/seed.js` carga los datos semilla al primer inicio. Para reiniciarlos, utiliza **Restablecer datos de prueba** desde el login.

## Reparto del trabajo
| Integrante | Módulos |
|---|---|
| Renato | Base, autenticación, usuarios, notificaciones y reportes |
| Luis | Laboratorios, equipos, horarios, bloqueos, calendario e incidencias |
| Mateo | Reservas, validaciones, historial y prototipo |

## Prototipo
Enlace al prototipo: (pendiente, lo agrega Mateo)
