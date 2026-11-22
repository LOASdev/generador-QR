# CLAUDE.md

Guía para Claude Code al trabajar en este repositorio.

## Proyecto

Generador de QR con React 19, Vite y TypeScript, sin backend. Por ahora solo es la base: `src/main.tsx` monta `src/App.tsx`.

## Comandos

- `npm run dev`: servidor de desarrollo
- `npm run build`: revisa tipos y compila
- `npm run preview`: sirve el build
- `npm run lint`: revisa el código con Oxlint
- `npx tsc -b`: revisa solo los tipos

No hay tests configurados.

## A tener en cuenta

- No usar `tsc --noEmit` para revisar tipos: aquí no revisa ningún archivo.
- TypeScript 7 aplica `strict` aunque no esté en los `tsconfig`.
- No usar `enum`, `namespace` con código ni propiedades declaradas en el constructor.
- Importar los tipos con `import type`.
- Antes de agregar herramientas como `typescript-eslint` o `ts-morph`, verificar que soporten TypeScript 7.
