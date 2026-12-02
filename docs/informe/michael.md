# Informe: parte de Michael

## 1. Qué me tocó hacer
Mi parte fue la más compleja del proyecto, o sea, toda la lógica de reservas. Hice el servicio de reservas con todas las validaciones, las vistas para que el docente solicite un laboratorio, para que el estudiante reserve un equipo, el historial de reservas y la vista del admin para aprobar o rechazar. También hice el prototipo en Figma y la guía de usuario.

## 2. Cómo lo fui haciendo
A ver, lo primero que hice fue el `reservaService.js` porque todo lo demás dependía de eso. Lo que yo entendí es que una reserva puede ser de dos tipos: de laboratorio completo (eso lo pide el docente y queda pendiente hasta que el admin apruebe) o de equipo (eso lo hace el estudiante y se aprueba solo si hay cupo).

Las validaciones fueron lo más difícil. Tenía que revisar un montón de cosas: que la fecha no sea pasada, que el laboratorio esté disponible, que la franja exista en los horarios de ese día, que no haya un bloqueo, que no se solape con otra reserva, que el equipo esté operativo, que haya cupo... O sea, un montón de condiciones. Lo que hice fue ponerlas todas en una función `revisar` que devuelve si es válida o no, y con un mensaje claro en español para que el usuario sepa qué pasó.

Después hice las vistas. La del docente es un formulario simple donde elige laboratorio, fecha, franja, asignatura y motivo. La del estudiante es parecida pero además elige el equipo. La del admin muestra todas las reservas pendientes con botones de aprobar y rechazar. Y la de Mis reservas es el historial con la opción de cancelar si todavía no empezó.

Lo de la finalización automática lo resolví con una función `finalizarVencidas` que revisa las reservas aprobadas y, si ya pasó la hora de fin, las pasa a Finalizada. La llamo al inicio de cada listado, así no necesito un proceso en segundo plano.

El prototipo en Figma lo hice con 6 pantallas: login, panel admin, docente solicitando, estudiante reservando, mis reservas y calendario. Usé los mismos colores que el código: azul para admin, verde para docente, naranja para estudiante.

## 3. Lo que aprendí
La verdad, lo que más me marcó fue entender cómo funcionan las validaciones en cascada. O sea, no es solo revisar una cosa, es revisar varias y en orden, porque si una falla ya no tiene sentido seguir. También aprendí a usar bien los estados de una reserva (Pendiente, Aprobada, Rechazada, Cancelada, Finalizada) y por qué cada uno existe.

También aprendí a trabajar en equipo con Git. Al principio me daba nervios hacer push porque pensaba que iba a romper algo, pero después entendí que las ramas están para eso.

## 4. Lo que haría distinto
Si tuviera que hacerlo de nuevo, empezaría antes con las validaciones porque me costó bastante hacer que todas funcionaran juntas sin contradecirse. Por ejemplo, al principio no había pensado en que cuando el admin aprueba un laboratorio completo, tenía que cancelar las reservas de equipos de los estudiantes que estaban en esa franja. Eso lo agregué después.

## 5. Declaración de uso de IA
En mi caso simplemente la use ayudarme a aprender como funciona las validaciones. Ayudandome a resolver mis dudas y para entender cómo funcionaba el solapamiento de horarios.