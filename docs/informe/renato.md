# Informe: parte de Renato

## 1. Justificación de la arquitectura (Opción B: solo navegador)
Se eligió la Opción B con IndexedDB mediante Dexie. No requiere servidor ni API, el proyecto se ejecuta con clonar, instalar y ejecutar, y cumple la persistencia local. La capa de acceso a datos está separada en `src/services` y las vistas no consultan la base directamente. Las contraseñas se guardan con hash bcrypt. Se eligió por rapidez de desarrollo y portabilidad dentro del tiempo del proyecto.

## 2. Proceso de desarrollo (mi parte)
Mi parte comprende la base del proyecto (Vue, Vite y Tailwind), el modelo entidad-relación y el esquema Dexie, los datos semilla, la autenticación y las rutas por rol, los layouts, la gestión de usuarios, las notificaciones, los reportes, el dashboard del administrador y el README. El código lo implementé con apoyo de Codex.

Armé el repositorio, repartí los roles y las partes de cada integrante, preparé las carpetas y archivos para mis compañeros e indiqué qué necesitaba de ellos y qué le tocaba completar a cada uno.

Me costó entender cómo activar las notificaciones y otros detalles que necesitaba el programa, así como el uso del tablero (Board).

## 3. Distribución del trabajo (mis issues)
El tablero y los issues los registré al final, cuando estas partes ya estaban desarrolladas. Por eso la fecha de cierre es la del registro en GitHub y no la fecha en que se hizo cada parte.

| Issue | Responsable | Fecha de cierre en GitHub |
|---|---|---|
| Configuración base del proyecto | Renato | 2026-11-23 |
| Modelo entidad-relación | Renato | 2026-11-23 |
| Base de datos y datos semilla | Renato | 2026-11-23 |
| Inicio de sesión | Renato | 2026-11-24 |
| Layouts y rutas protegidas | Renato | 2026-11-24 |
| Gestión de usuarios | Renato | 2026-11-24 |
| Servicio de notificaciones | Renato | 2026-11-26 |
| Bandeja de notificaciones | Renato | 2026-11-26 |
| Reportes y dashboard | Renato | 2026-11-27 |
| README | Renato | 2026-11-27 |

Pendientes al registrar el tablero: informe, video, integración y pruebas cruzadas, y revisión responsive.

## 4. Declaración de uso de IA
- **Codex:** esta IA me ayudo a resolver algo interno para resolver errores técnicos, por ejemplo con los hashes `$2a$10$`, que no sabía cómo hacer.
- **Gemini y NotebookLM:** los usé para consultar qué herramientas eran más fáciles (base de datos y framework), resolver errores y dudas, y tener claro qué hacer.

## 5. Retrospectiva individual
- **Qué hice:** Armé el repositorio, repartí roles y partes, preparé carpetas y archivos para mis compañeros y les indiqué qué les tocaba.
- **Qué me costó:** Entender cómo activar las notificaciones, otros detalles del programa y el uso del tablero.
- **Qué aprendí:** A partir de los errores aprendí cómo están armadas las partes, cómo funcionan, para qué se necesitan y por qué las usé.
- **Qué haría distinto:** Repartiría mejor el trabajo desde el inicio. Mateo se incorporó casi al final y eso obligó a reorganizar la parte de Luis y otros detalles del proyecto.