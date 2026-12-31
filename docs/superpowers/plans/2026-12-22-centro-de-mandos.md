# Centro de mandos Implementation Plan

**Goal:** página privada para dirigir agentes, y el turno diario que los hace trabajar.
**Architecture:** una página HTML (`centro-de-mandos/index.html`) sobre la capacidad `db`; el turno (`centro-de-mandos/turno.md`) es el texto de una tarea programada diaria que lee y escribe ese tablero.
**Tech Stack:** HTML/CSS/JS sin dependencias; Playwright para la prueba.
**Spec:** `docs/superpowers/specs/2026-12-22-centro-de-mandos-design.md`

## Global Constraints
- Ningún turno publica ni escribe `aprobada`. Sin datos personales en el tablero. Español. Sin scroll lateral a 360 px.

## Review Focus
- Texto con HTML en una propuesta: se muestra como texto.
- Base de datos ausente o vacía: mensaje claro, no pantalla en blanco.
- Escritura rechazada: aviso y el formulario conserva lo escrito.
- Aprobar por error: se puede deshacer.
- Pausar a un agente: sale "En pausa" y el turno lo omite.

### Task 1: Página
- [ ] `centro-de-mandos/prueba.cjs` con una `db` falsa: reclutar, pausar, dar tarea, aprobar, deshacer, comentar, HTML escapado, sin `db`, escritura fallida, ancho 360
- [ ] `centro-de-mandos/index.html`; `node centro-de-mandos/prueba.cjs` termina en `OK`
### Task 2: Publicar y sembrar
- [ ] publicar, declarar `db` con reglas de dueño, crear los 4 agentes, comprobar con `db_list`
### Task 3: Turno
- [ ] `centro-de-mandos/turno.md`, crear la tarea diaria, lanzar un turno real y comprobar `turnos`, informes y propuestas
