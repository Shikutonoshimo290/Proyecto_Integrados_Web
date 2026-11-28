# Modelo Entidad-Relación

```mermaid
erDiagram
  USUARIOS ||--o{ RESERVAS : realiza
  USUARIOS ||--o{ INCIDENCIAS : reporta
  USUARIOS ||--o{ NOTIFICACIONES : recibe
  LABORATORIOS ||--o{ EQUIPOS : contiene
  LABORATORIOS ||--o{ HORARIOS : define
  LABORATORIOS ||--o{ BLOQUEOS : tiene
  LABORATORIOS ||--o{ RESERVAS : recibe
  EQUIPOS ||--o{ RESERVAS : se_reserva
  EQUIPOS ||--o{ INCIDENCIAS : presenta
  USUARIOS { int id PK string nombre string correo string passwordHash string rol string estado }
  LABORATORIOS { int id PK string nombre string ubicacion int capacidad string software string foto string estado }
  EQUIPOS { int id PK string codigo string tipo int laboratorioId FK string estado }
  HORARIOS { int id PK int laboratorioId FK int diaSemana string horaInicio string horaFin }
  BLOQUEOS { int id PK int laboratorioId FK string fecha string horaInicio string horaFin string tipo string motivo }
  RESERVAS { int id PK int usuarioId FK int laboratorioId FK int equipoId FK string tipo string fecha string horaInicio string horaFin string asignatura string motivo string estado string mensajeAdmin string creadoEn }
  INCIDENCIAS { int id PK int equipoId FK int usuarioId FK string descripcion string prioridad string estado string comentarioAdmin string fecha }
  NOTIFICACIONES { int id PK int usuarioId FK string mensaje string tipo boolean leida string fecha }
```
