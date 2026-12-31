# Centro de mandos: diseño

**Para qué:** que el dueño dirija desde una página un equipo de agentes que vigilan, prueban y mejoran FrankShift (otros proyectos después), sin vigilarlo todo en persona.

**Metas:** ver a los agentes; reclutar, pausar y editar; dar tareas; que los agentes propongan y comenten entre ellos; decidir con un toque.
**No metas:** chat en vivo con agentes, agentes siempre conectados, uso por el personal.
**Sería un fracaso si:** un agente publica sin permiso, el tablero guarda datos de huéspedes o empleados, o la lista de propuestas se vuelve ruido.

## Enfoques
1. **Página privada + un turno diario que lee el tablero (elegido).** Reclutar y pausar no requieren configurar nada; un solo consumo al día.
2. Una tarea programada por agente. Más independiente, pero cada alta o pausa exige tocar la programación y gasta más.
3. Una sección dentro de FrankShift. Mezcla una herramienta privada con la app del personal y su repositorio público.

## Autonomía (decidido por el dueño)
Los agentes preparan y prueban; el dueño aprueba antes de publicar.
- Aprobar una propuesta en el tablero permite **preparar** el cambio en una rama `agentes/<id>`.
- **Publicar nunca lo hace un turno.** Lo pide el dueño en un chat, o une la rama en GitHub.

## Datos (base de datos de la página, solo el dueño)
- `agentes/{id}`: nombre, mision, proyecto, frecuencia (`diaria|semanal|tareas`), dia (0-6), activo, ultimaVez, informe, creado
- `tareas/{id}`: titulo, detalle, agente, estado (`pendiente|en-curso|hecha|bloqueada`), resultado, por, creada
- `propuestas/{id}`: titulo, porque, cambio, valor (1-5), esfuerzo (1-5), riesgo, agente, estado (`nueva|aprobada|en-preparacion|lista|publicada|rechazada`), comentarios `[{por,texto,fecha}]`, rama, pruebas, creada, decidida
- `turnos/{id}`: inicio, fin, estado (`en-curso|completo|con-problemas`), resumen

## Decisiones del constructor
Máximo 3 propuestas nuevas por turno. Orden por valor menos esfuerzo. El Probador no inicia sesión en la app en vivo ni crea datos.
