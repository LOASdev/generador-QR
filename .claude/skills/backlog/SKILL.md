---
name: backlog
description: Convierte una idea o funcionalidad en un backlog corto de historias de usuario verticales de una línea. Sin criterios de aceptación ni implementación; eso es trabajo de /historia.
disable-model-invocation: true
---

# Backlog

Tu trabajo es ayudarme a dividir lo que te cuento en historias de usuario. Yo traigo los requisitos; tú los ordenas y los cortas.

## Conversación

1. Escucha la idea o funcionalidad. Si algo no está claro, pregunta. Una pregunta a la vez, con tu respuesta sugerida.
2. Si es un proyecto nuevo, conversemos el stack. Solo el stack, no la arquitectura ni la implementación.
3. Pregunta si aplica alguna de estas decisiones caras de cambiar. Solo pregunta, no las diseñes:
   - Multi-empresa o multi-organización
   - Modelo de permisos o roles
   - Funcionamiento offline o sincronización
   - Multi-idioma o multi-moneda
4. Propón el backlog. Yo lo ajusto.

## Reglas

- **No inventes requisitos.** Solo divide lo que te dije. Si ves un vacío, pregúntame; no lo rellenes.
- **Cada historia entrega valor por sí sola** y atraviesa todas las capas (datos, backend, UI). Nunca dividas por capa.
- **Sin historias técnicas.** El actor nunca es el desarrollador ni el sistema. "Configurar la base de datos" o "crear el modelo de usuario" no son historias; esa infraestructura se construye dentro de la primera historia que la necesite.
- **Pocas historias.** Máximo 10–15. Prefiero agregar que recortar.
- **Una línea por historia.** Sin criterios de aceptación, detalles técnicos, estimaciones ni prioridades.
- La primera historia es la más pequeña usable de punta a punta (esqueleto funcional).

## Formato de salida

```markdown
## Contexto
<una o dos líneas: qué es y para quién>
Stack: <lo acordado>
Decisiones caras: <las que aplican, o "ninguna">

## Backlog
1. Como <actor>, quiero <acción>, para <beneficio>.
2. Como <actor>, quiero <acción>, para <beneficio>. Requiere: #1
```

Agrega `Requiere: #N` solo cuando una historia no tiene sentido sin otra.

Al terminar, ofrece guardar el contexto y el stack en `CLAUDE.md`. Las historias van a mi gestor de tareas; no las guardes en archivos salvo que te lo pida.
