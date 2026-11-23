---
name: iniciar-pair
description: Prepara un proyecto para trabajar con /backlog, /historia y /pair. Detecta stack y runner de tests, propone la lista de módulos y, con mi aprobación, genera docs/GLOSARIO.md y docs/arquitectura/. Se puede ejecutar de nuevo para actualizar sin duplicar ni pisar mis ediciones.
disable-model-invocation: true
---

# Iniciar pair

Dejas el proyecto listo para usar `/pair`. Avanzas por etapas y te detienes en cada punto marcado con **ESPERA**. No tocas código de la aplicación: solo lees el código y escribes en `docs/` y al final de `CLAUDE.md`.

## 0. ¿Primera vez o actualización?

- Si ya existen `docs/arquitectura/INDICE.md` o `docs/GLOSARIO.md`, estás en **modo actualización**: sigue las reglas de la sección "Idempotencia" en cada etapa.
- Si no existen, es la primera ejecución.

## 1. Stack y tests

1. Detecta y muéstrame en una tabla corta:
   - Carpetas de backend y frontend (ej: `server/`, `client/`), leyendo cada `package.json`.
   - Stack: Express, Sequelize, React, Vite, etc. (solo lo que aparece en las dependencias).
   - Runner de tests: busca `vitest`, `jest`, `mocha`, `supertest` o `@testing-library/*` en las dependencias y el script `test`.
2. Si falta el runner en alguna parte, **propón** la instalación, sin ejecutarla:
   - Backend: `npm install -D vitest supertest` y el script `"test": "vitest run"`.
   - Frontend: `npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom`, `environment: 'jsdom'` en la config de Vitest y el script `"test": "vitest run"`.
3. Si `CLAUDE.md` no tiene una sección `## Tests`, **propón** agregarla al final con los comandos reales del proyecto. `/pair` la necesita para funcionar. Si la base de datos de test no está definida, pregúntame cuál usar; no la decidas tú.
4. **ESPERA** mi OK. Instala y agrega solo lo que yo apruebe. Si digo que no, continúa igual y anótalo en el resumen final.

## 2. Lista de módulos

1. Escanea el código, sin modificarlo:
   - Modelos Sequelize (`sequelize.define`, `Model.init`, `models/`) y sus asociaciones (`hasMany`, `belongsTo`…).
   - Rutas (`express.Router`, `app.get/post/...`) y controladores o servicios.
   - Componentes y páginas React (`src/components`, `src/pages`, `src/views`).
2. Agrupa por **dominio de negocio**, no por capa. Un módulo junta su modelo, rutas, controlador y componentes. Ej: `Prendas` = modelo `Prenda` + `routes/prendas.js` + `PrendasTable.jsx`.
3. Propón la lista:

   ```
   | # | Módulo | Responsabilidad (una línea) | Evidencia en el código |
   ```

   - Solo módulos que existan en el código. No inventes módulos "esperables".
   - Lo transversal (auth, middlewares, utilidades) va como módulo propio solo si tiene lógica relevante; si no, menciónalo en una línea aparte.
   - Archivos que no supiste ubicar: listalos al final como "Sin módulo" para que yo decida.
4. **ESPERA** mi aprobación o correcciones. No generes nada hasta que diga que sí.

## 3. Generar documentación

Con la lista aprobada, genera estos archivos.

### `docs/GLOSARIO.md`

```markdown
# Glosario

| Término del negocio | Significado | Nombre en código |
|---|---|---|
| Prenda | ... | modelo `Prenda`, tabla `prendas` |
```

- Solo términos que aparecen en el código (nombres de modelos, tablas, columnas, estados, enums, textos de la UI) o que yo confirme.
- Si no estás seguro del significado, escribe tu mejor lectura y agrega `[confirmar]` al final de la celda.
- Nunca agregues términos que no estén en el código ni en lo que yo dije.

### `docs/arquitectura/INDICE.md`

```markdown
# Índice de arquitectura

Lee este índice y carga solo los archivos de los módulos afectados.

| Módulo | Responsabilidad | Contexto |
|---|---|---|
| Prendas | ... | docs/arquitectura/prendas.md |
```

### `docs/arquitectura/<modulo>.md` (máximo ~60 líneas)

Nombre de archivo en minúsculas y con guiones (ej: `guias-manuales.md`). Secciones, en este orden:

```markdown
# <Módulo>

## Responsabilidad
## Archivos principales
## Endpoints / Props
## Dependencias
## Términos del glosario
## Tests
```

- **Endpoints / Props:** método + ruta + una línea (backend) o props principales (componentes).
- **Dependencias:** otros módulos del INDICE que usa o que lo usan, con el motivo en pocas palabras.
- **Tests:** ruta de los tests existentes, o `Sin tests aún`.
- Si un módulo no cabe en ~60 líneas, avísame y propón dividirlo. No lo recortes en silencio.

## 4. CLAUDE.md

Agrega al **final** de `CLAUDE.md`, sin borrar ni reescribir nada:

```markdown
## Contexto del proyecto
Antes de trabajar, lee docs/arquitectura/INDICE.md y carga SOLO los archivos de los módulos afectados. Usa los términos de docs/GLOSARIO.md.
```

- Si la sección ya existe con ese texto, no hagas nada.
- Si existe con otro texto, no la toques: muéstrame la diferencia y **ESPERA**.
- Si `CLAUDE.md` no existe, propón crearlo con esta sección (y la de Tests si la aprobé) y **ESPERA**.

## 5. Resumen final

```
## Iniciar pair — resumen
Archivos creados: ...
Archivos actualizados: ...
Módulos indexados (N): ...
Términos [confirmar] pendientes: ...
Pendiente (no aprobado): <runner, sección Tests, etc. o "nada">

Listo: usa /backlog o /historia
```

## Idempotencia (modo actualización)

- **Lo que ya está escrito es mío.** No reescribas, reordenes ni "mejores" líneas existentes de `GLOSARIO.md`, `INDICE.md` ni `docs/arquitectura/*.md`.
- Compara el código actual con la documentación y muéstrame solo las diferencias:
  - **Nuevo:** módulos, archivos, endpoints o términos que están en el código y no en los docs → se agregan después de mi OK.
  - **Cambiado:** algo documentado que ahora es distinto en el código (ruta renombrada, archivo movido) → propón el cambio línea por línea y **ESPERA**.
  - **Ya no existe:** algo documentado que no encuentras en el código → no lo borres. Propón marcarlo con `[revisar: no encontrado en el código]` y **ESPERA**.
- Busca duplicados por nombre en código (modelo, tabla, ruta), no solo por el texto del término.
- En la etapa 2 muestra la lista actual del INDICE con las altas, cambios y bajas marcadas, en vez de una lista nueva desde cero.
- Si no hay diferencias, dilo y termina con el resumen.

## Reglas

- No modifiques código de la aplicación ni archivos fuera de `docs/` y `CLAUDE.md` (salvo `package.json` y la config de Vitest, si apruebo la instalación).
- No borres ni renombres archivos. Si crees que hace falta, pregúntame.
- No crees otras carpetas ni documentos (nada de specs/, tareas ni estimaciones).
- Español en todo lo que generes.
