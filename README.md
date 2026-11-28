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
