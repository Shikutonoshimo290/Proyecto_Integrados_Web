# Guion de mi parte del video (3 a 4 minutos)

1. (0:00) Me presento y digo qué desarrollé: base, autenticación, usuarios, notificaciones y reportes.
2. (0:20) Arquitectura: Opción B, IndexedDB con Dexie. Muestro `src/db/database.js` y el diagrama `docs/modelo-er.md`.
3. (0:50) Seed y hash: muestro `src/db/seed.js` y en F12 → IndexedDB los `passwordHash` que empiezan con `$2a$10$`.
4. (1:20) Autenticación y roles: inicio sesión como admin, docente y estudiante; muestro los tres paneles de colores distintos y el rebote de rutas protegidas (`router/index.js`, `beforeEach`).
5. (2:00) CRUD de usuarios: creo, edito, desactivo y elimino; muestro `usuarioService.js`.
6. (2:40) Notificaciones: contador en el menú y bandeja; muestro `notificacionService.js`.
7. (3:10) Reportes y dashboard del admin.
8. (3:40) Tablero de GitHub: muestro mis issues cerrados y mis commits.

Preparar un cambio pequeño en vivo (ejemplos): agregar un campo al formulario de usuarios, cambiar el color de un panel, añadir un enlace al menú.
