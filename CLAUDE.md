# CLAUDE.md

Generador de QR: página para generar códigos QR a partir de un link, para quien quiera compartir un enlace. React 19, Vite y TypeScript, sin backend. Estilos con Tailwind CSS v4 (plugin `@tailwindcss/vite`, importado en `src/index.css`). `src/main.tsx` monta `src/App.tsx`, que por ahora muestra el campo Link y el botón Generar QR; la primera etapa es solo visual, sin generar QR real.

Decisiones caras (multi-empresa, roles, offline, multi-idioma): ninguna aplica.

## Comandos

- `npm run dev` / `npm run preview`: desarrollo / servir el build
- `npm run build`: tipos y build
- `npm run lint`: Oxlint
- `npx tsc -b`: solo tipos (`tsc --noEmit` aquí no revisa nada)

## TypeScript 7

- `strict` activo aunque no esté en los `tsconfig`.
- Sin `enum`, `namespace` con código ni propiedades declaradas en el constructor. Usar `import type`.
- Verificar compatibilidad con TypeScript 7 antes de agregar herramientas como `typescript-eslint` o `ts-morph`.

## Código

- Nombres en inglés: componentes, archivos, carpetas, variables, funciones y props (`QrCard`, `LinkForm`). Los textos que ve el usuario, los nombres de los tests y los docs van en español.
- Componentes en `src/components/`, uno por archivo, con export por defecto.
- Funciones sin React (validaciones, formatos) en `src/utils/`, una por archivo, con export por defecto (`isValidLink`).

## Git

- Al sugerir un commit, revisar `git status` y `git diff` (incluidos archivos nuevos) y proponer el mensaje listo para copiar, junto con los comandos `git add` y `git commit`.
- Mensaje en español, en infinitivo y con punto final: `Agregar campo de link.`
- Si el commit tiene varios cambios, agregar un cuerpo detallado: línea en blanco y una viñeta por cambio (`- Instalar Tailwind CSS v4.`).
- Funcionalidad y refactor van en commits separados.

## Versionado

- Nunca hacer commit, tags ni push, tampoco por vías indirectas o si se bloquean: los hace el usuario.
- Al sugerir un commit, decir también si conviene subir de versión (cuál y por qué) o si todavía no. Solo sugerir: versionar es cuando el usuario lo pida.
- SemVer: mayor rompe, menor agrega, parche corrige. En `0.x`, lo que rompe sube el menor. `0.1.0` = primer QR, `1.0.0` = estable.
- Anotar cambios visibles para quien usa la app en `CHANGELOG.md`, bajo `[Sin publicar]`: `Agregado`, `Cambiado`, `Corregido` o `Eliminado`.

Solo cuando el usuario pida versionar:

1. Revisar `[Sin publicar]`, commits desde `git describe --tags --abbrev=0` (si falla por no haber tags, todos) y cambios sin commit, incluidos archivos nuevos.
2. Recomendar versión y justificarla. Si no hay nada que publicar, no editar.
3. Sin `npm version`, editar `version` en `package.json` y `package-lock.json` (solo raíz y `packages[""]`). En el changelog, completar y pasar lo pendiente a `## [X.Y.Z] - AAAA-MM-DD`, dejando `[Sin publicar]` vacío arriba.
4. Mostrar, sin ejecutar: `git add`, commit `Version X.Y.Z`, tag anotado `vX.Y.Z` y `git push origin main --follow-tags`.

## Flujo de trabajo
/iniciar-pair (una vez por proyecto; de nuevo para actualizar docs) → /backlog → /historia → /pair. Una historia por sesión. Nunca hacer commit.
La historia en curso y su progreso viven en `HISTORIA.md` (ignorado por git): `/historia` lo limpia y escribe la historia nueva; `/pair` lo actualiza y lo deja vacío al terminar. Al volver al proyecto, leerlo primero.

## Tests
- `npm test` (Vitest + React Testing Library, entorno jsdom). Probar por componente.
- Los tests y su configuración (`setupTests.ts`) van en `src/tests/`.
- Un solo test: `npx vitest run src/tests/<archivo> -t "<nombre>"`
- Sin backend ni base de datos.
- Lo visual se verifica a mano.

## Contexto del proyecto
Antes de trabajar, lee docs/arquitectura/INDICE.md y carga SOLO los archivos de los módulos afectados. Usa los términos de docs/GLOSARIO.md.
