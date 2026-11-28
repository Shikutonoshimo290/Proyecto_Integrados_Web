# Informe: parte de Renato

## 1. Justificación de la arquitectura (Opción B: solo navegador)
Se eligió la Opción B con IndexedDB mediante Dexie. No requiere servidor ni API, el proyecto se ejecuta con clonar, instalar y ejecutar, y cumple la persistencia local. La capa de acceso a datos está separada en `src/services` y las vistas no consultan la base directamente. Las contraseñas se guardan con hash bcrypt. Se eligió por rapidez de desarrollo y portabilidad dentro del tiempo del proyecto.

## 2. Proceso de desarrollo (mi parte)
Mi parte fue la base del proyecto: configuración de Vue, Vite y Tailwind; modelo entidad-relación y esquema Dexie; datos semilla; autenticación con hash y rutas protegidas por rol; layouts diferenciados por rol; CRUD de usuarios; servicio y bandeja de notificaciones; reportes y dashboard del administrador; README.

Organicé el trabajo desde los cimientos hacia las pantallas: primero dejé instaladas las dependencias y configurado Vite; después preparé el modelo, la base local y los datos de prueba; luego conecté el inicio de sesión, la sesión y las rutas por rol; finalmente completé usuarios, notificaciones, reportes y documentación. El problema más claro fue cuidar que las rutas dinámicas de los módulos compartieran bien el layout y que el proyecto siguiera compilando conforme se iban agregando vistas. También apareció una advertencia de Vite porque el login está incluido en el glob de vistas y, además, se importa directamente; no impide compilar, pero conviene limpiar esa duplicación.

## 3. Distribución del trabajo (mis issues)
No se encontró un tablero ni issues existentes en GitHub al iniciar esta carpeta de trabajo. Por eso no puedo atribuirles fechas de cierre verificadas; las fechas de la tabla quedan señaladas como pendientes hasta que se creen o actualicen los issues.

| Issue | Responsable | Fecha de cierre |
|---|---|---|
| Configurar proyecto base | Renato | Pendiente de registrar en GitHub |
| Modelo E-R y esquema Dexie | Renato | Pendiente de registrar en GitHub |
| Seed de datos de prueba | Renato | Pendiente de registrar en GitHub |
| Login, sesión y guard de rutas | Renato | Pendiente de registrar en GitHub |
| Layouts por rol (responsive) | Renato | Pendiente de registrar en GitHub |
| CRUD de usuarios | Renato | Pendiente de registrar en GitHub |
| Servicio de notificaciones | Renato | Pendiente de registrar en GitHub |
| Bandeja de notificaciones | Renato | Pendiente de registrar en GitHub |
| Reportes y dashboard del admin | Renato | Pendiente de registrar en GitHub |
| README | Renato | Pendiente de registrar en GitHub |

## 4. Declaración de uso de IA
Usé Codex (asistente de IA) para escribir el código de mi parte a partir de los pasos y requisitos que preparé, y para redactar documentación. Mi aporte fue definir el alcance, indicar cómo debía organizarse el proyecto y pedir que cada parte quedara en commits separados. Debo revisar el código y probar los flujos en el navegador antes de presentar el trabajo; las capturas y el tablero todavía son tareas de cierre que debo verificar.

Puedo explicar y modificar en vivo cualquier archivo de mi parte.

## 5. Retrospectiva individual
- **Qué hice:** Organicé la base que permite que los módulos se conecten: estructura, acceso local a datos, autenticación, usuarios, notificaciones y reportes. También dejé documentadas las decisiones y los pasos para ejecutar la aplicación.
- **Qué aprendí:** Entendí mejor cómo se relacionan las rutas, el rol de cada persona y las operaciones de una base local. También vi que separar las consultas de las pantallas hace más fácil encontrar dónde corregir un comportamiento.
- **Qué mejoraría:** Reservaría tiempo desde el inicio para probar cada flujo completo con los tres roles y para coordinar la integración con Luis y Mateo. Así podría detectar antes qué partes dependen de los módulos de los demás y cerrar las evidencias junto con cada función.
