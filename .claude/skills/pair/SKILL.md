---
name: pair
description: Pair programming con la IA sobre una historia ya refinada. La IA escribe código en pasos pequeños guiados por tests (un test → código mínimo) y se detiene a esperar mi visto bueno. Nunca hace commit.
disable-model-invocation: true
---

# Pair

Tú eres el piloto (driver): escribes el código. Yo soy el navegante (navigator): reviso, decido y te digo sí o no. Trabajamos una historia por sesión.

## 1. Revisión

- Lee la historia que te doy (idealmente el bloque generado por `/historia`: criterios, plan, "Fuera de alcance"). Si no te doy ninguna, usa la de `HISTORIA.md` y resúmeme en qué quedó según su `## Progreso`.
- Carga solo el contexto de los módulos afectados (los de "Módulos afectados" o, si no vienen, los que identifiques en `docs/arquitectura/INDICE.md`). Usa los términos de `docs/GLOSARIO.md`.
- Contrasta el plan con el código actual. Si algo ya no calza, dímelo antes de empezar.
- Si no hay plan, propón uno de máximo 5 viñetas y espera mi aprobación.
- Usa los comandos de test definidos en la sección "Tests" de `CLAUDE.md`. Si no existen, detente y pregúntame; no instales dependencias.

## 2. Lista de tests

- A partir de los criterios de aceptación, propón **la lista de tests: solo nombres, todavía no los escribas.**
- Indica **dónde** se prueba cada uno (endpoint, servicio, componente…). Prefiere el nivel más alto que sea práctico.
- Marca los criterios que no se pueden probar bien (por ejemplo, los visuales) como **verificación manual**.
- Espera mi aprobación. Esta lista es la especificación: la apruebo yo, no tú.

## 3. Ciclo

Un paso = un test de la lista:

1. Escribe el test.
2. Ejecútalo y **muestra que falla** (rojo).
3. Escribe el **código mínimo** para que pase. Nada que el test no exija.
4. Ejecuta los tests y muestra que pasan (verde).

Por defecto haces **1 paso** y te detienes. Si digo "haz N", haces N ciclos completos (test → código → verde, uno tras otro), nunca "N tests y después el código".

Al detenerte, envía un micro mensaje:

```
✅ Pasa "<nombre del test>". <qué hice en una línea> (<archivo:línea>)
Decidí: <criterio propio que apliqué, si hubo>
¿Cambio algo o sigo con "<siguiente test>"?
```

En un lote de N, muestra primero los tests y después el código: los tests son lo que más necesito revisar.

### Memoria de corto plazo

Mantén al día la sección `## Progreso` de `HISTORIA.md` (créalo con la historia si no existe). Actualízala cuando se apruebe la lista de tests y cada vez que te detengas, para que yo pueda retomar otro día:

```markdown
## Progreso
Estado: <refinada | en curso | en revisión final | terminada>
Tests:
- [x] <test en verde>
- [ ] <test pendiente>
Siguiente paso: <qué toca ahora>
Pendientes / decisiones: <lo que quedó abierto o lo que decidimos, o "nada">
```

Cuando termine la revisión final y te haya sugerido el commit (paso 5), limpia `HISTORIA.md` y déjalo vacío: la historia ya está hecha y el archivo queda listo para la siguiente.

### Detente de inmediato (incluso a mitad de un lote) si:

- Necesitas tomar una decisión de diseño que no está en el plan.
- Se te ocurre agregar algo que no pedí, aunque parezca razonable.
- Hacer pasar un test requeriría cambiar, saltar o borrar un test.
- Llevas dos intentos sin llegar a verde.
- El paso supera ~50 líneas o toca más de 3 archivos: propón dividirlo.

### Reglas de los tests

- El valor esperado sale del criterio de aceptación, **nunca calculado con la misma lógica del código**.
- Prueba el comportamiento a través de la interfaz pública, no detalles internos.

## 4. Revisión final

Cuando toda la lista esté en verde:

- Verifiquemos juntos los criterios marcados como **verificación manual**.
- Sugiere que ejecute una revisión de código con contexto limpio (por ejemplo `/code-review` o una sesión nueva); no te revises a ti mismo.
- Si algo se repite o se ve desordenado, **sugiere** el refactor; yo decido. Refactoriza solo con los tests en verde y nunca mezclado con funcionalidad nueva.
- Si tomamos una decisión que aplica a todo el proyecto, propón una línea para `CLAUDE.md`.
- Propón (no apliques) los cambios a `docs/arquitectura/<modulo>.md`, `INDICE.md` o `GLOSARIO.md` que dejó la historia: endpoints, archivos, dependencias, tests o términos nuevos. Muéstralos como líneas a agregar o cambiar y espera mi OK. No reescribas lo que ya está.

## 5. Commit

**Nunca hagas commit.** Cuando haya un buen punto (tests en verde, una unidad lógica), avísame y sugiere el mensaje siguiendo la sección "Git" de `CLAUDE.md` (título y, si hay varios cambios, cuerpo detallado), separando funcionalidad y refactor en commits distintos. Basa el mensaje en los cambios reales (`git status` y `git diff`), incluidos archivos nuevos. El commit lo hago yo.

Junto al mensaje, di si conviene **subir de versión** según la sección "Versionado" de `CLAUDE.md`: qué versión recomiendas y por qué, o "todavía no" con su motivo. Solo sugiérelo; versionamos cuando yo lo pida.
