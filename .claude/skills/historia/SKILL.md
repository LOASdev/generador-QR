---
name: historia
description: Toma UNA historia de usuario del backlog, agrega 2-3 criterios de aceptación y propone un mini plan para aprobar. No escribe código; la implementación es trabajo de /pair.
disable-model-invocation: true
---

# Historia

Refinamos una sola historia, justo antes de construirla. Tú propones y yo decido.

## Pasos

1. **Lee la historia** que te doy (texto pegado, issue de GitHub, ticket, etc.) y `CLAUDE.md`. Revisa `docs/arquitectura/INDICE.md`, identifica los módulos que afecta la historia y carga solo sus archivos de contexto y su código.
2. **Criterios de aceptación.** Propón 2–3 en formato Dado/Cuando/Entonces. Solo describen *qué* ve u obtiene el usuario, nunca *cómo* se implementa. Usa los términos de `docs/GLOSARIO.md`; si necesitas uno que no está, márcalo `[nuevo término]`.
3. **Si necesita más de 3 criterios, no la infles: propón dividirla.** Entrega las historias nuevas en formato backlog (`Como…, quiero…, para…`) para que las agregue a mi gestor de tareas, y seguimos con la primera.
4. **Mini plan.** Máximo 5 viñetas, sin código ni nombres de archivo. Cómo atraviesa las capas, con lo mínimo que cumple los criterios.
5. **Espera mi aprobación.** Ajustamos hasta que diga que sí.
6. **Guarda la historia en `HISTORIA.md`** (raíz del proyecto, ignorado por git): es la memoria de corto plazo de la historia en curso. Límpialo y escribe solo la historia nueva (nunca la agregues debajo de la anterior): el bloque aprobado y al final una sección `## Progreso` con `Estado: refinada, sin empezar` y `Siguiente paso: /pair`. Si el archivo está vacío o la historia anterior está marcada como terminada, reemplázalo sin preguntar; si tiene otra historia sin terminar, avísame y pregunta antes de reemplazarlo.

## Reglas

- **No inventes requisitos.** Si falta información, pregúntame.
- **Lo más simple que cumpla los criterios.** Sin abstracciones, capas, configuración ni patrones "para el futuro".
- **Sugiere, no decidas.** Si un patrón podría ayudar (extraer un componente, un middleware, un servicio compartido…), menciónalo en "Sugerencias" con su porqué. Solo sugiérelo si hay una señal concreta en el código (por ejemplo, algo que ya se repite), no por adelantado.
- **No escribas código.**

## Formato de salida

Un bloque listo para pegar en el issue. `/pair` lo usa como entrada.

```markdown
## Historia
Como <actor>, quiero <acción>, para <beneficio>.

## Criterios de aceptación
- [ ] Dado <contexto>, cuando <acción>, entonces <resultado>.
- [ ] ...

## Módulos afectados
- <módulo del INDICE> — <qué cambia en una línea>

## Plan
- ...

## Fuera de alcance
- <lo que queda fuera de esta historia, para que no se cuele>

## Sugerencias (tú decides)
- <opcional>
```
