# Informe: parte de Luis

## 1. Qué me tocó hacer
A ver, mi parte en el proyecto fue la de gestionar todo lo que tiene que ver con los recursos físicos: laboratorios, equipos, horarios, bloqueos y el calendario semanal. También me tocó la parte de incidencias, que es donde los docentes y estudiantes reportan cuando algo está dañado.

## 2. Cómo lo fui haciendo
O sea, al principio no tenía muy claro por dónde empezar. Renato ya tenía la base armada con el login y los paneles, entonces lo que hice fue agarrar eso y construir encima.

Empecé con los servicios. Hice `laboratorioService.js` para crear, editar y eliminar laboratorios. Ahí tuve que poner validaciones, por ejemplo que no se pueda eliminar un laboratorio si ya tiene equipos adentro, porque sino se rompe todo. También hice `equipoService.js`, que es parecido pero con los equipos, y ahí agregué la función `cambiarEstado` porque las incidencias la necesitan para poner un equipo como "dañado" o "en reparación".

Después hice `horarioService.js` y `bloqueoService.js`. Lo que yo entendí de esto es que los horarios son las franjas fijas de atención (lunes a viernes de 7 a 9, de 9 a 11, etc.), y los bloqueos son cosas puntuales como un feriado o mantenimiento. El calendario usa los dos para pintar las celdas de colores.

El calendario fue lo que más me costó, la verdad. Tenía que mostrar una grilla con los días de la semana y las franjas, y cada celda tenía que saber si estaba libre, bloqueada, reservada o en mantenimiento. Usé el `calendarioService.js` que hace toda esa lógica y la vista solo pinta lo que le llega.

Para las incidencias hice `incidenciaService.js`. Lo que hace es que cuando un estudiante o docente reporta algo, se guarda la incidencia y se le avisa al admin con una notificación. El admin después puede cambiar el estado de la incidencia y, si quiere, cambiar también el estado del equipo. Si lo pone como "dañado", entonces el equipo ya no se puede reservar, eso lo valida Michael en su parte.

## 3. Lo que aprendí
Bueno, siendo honesto, al principio no entendía bien por qué teníamos que separar los services de las vistas. Pero después me di cuenta de que si todo estuviera junto sería un desastre, porque cualquier cambio en la base de datos te rompe la pantalla. Así que ahora entiendo por qué se hace así.

También aprendí a usar Git de verdad, no solo hacer commit y ya. Hacer ramas, hacer pull requests, resolver que no se pisen los cambios con los de Renato y Michael. Al principio me daba miedo tocar algo y romper lo de ellos, pero después agarré la onda.

## 4. Lo que haría distinto
Si tuviera que hacerlo de nuevo, empezaría antes con el calendario porque me quitó más tiempo del que pensé. Y también hubiera preguntado más temprano qué campos exactos necesitaba Michael para sus validaciones, porque al final tuve que agregar `buscarBloqueo` en el servicio de bloqueos para que él pudiera usarlo.

## 5. Declaración de uso de IA
La usea para ayudarme con muchas dudas que se me presentaron respecto a mi parte, sobre todo para saber como armar la estructura de los services y las vistas de Vue. Por lo tanto simplemente me apoye para resolver errores de sintaxis y para entender cómo funcionaba Dexie con los índices.