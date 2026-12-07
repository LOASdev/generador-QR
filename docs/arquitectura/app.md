# App

## Responsabilidad
Punto de entrada de la aplicación. `index.html` carga `src/main.tsx`, que importa los estilos globales y monta el componente raíz `App` dentro de `#root` con `StrictMode`. `App` muestra una página centrada con un campo para ingresar el link y un botón Generar QR. Por ahora es solo visual: el botón no hace nada y no se genera ningún QR.

## Archivos principales
- `index.html`: página base, contiene `<div id="root">` y carga `src/main.tsx`.
- `src/main.tsx`: importa `src/index.css`, crea la raíz de React (`createRoot`) y renderiza `<App />` dentro de `StrictMode`.
- `src/index.css`: estilos globales; solo `@import "tailwindcss"` (Tailwind CSS v4 vía el plugin `@tailwindcss/vite` en `vite.config.ts`).
- `src/App.tsx`: componente raíz (exportado por defecto). Campo de texto con `aria-label="Link"` y botón `type="button"` con el texto "Generar QR". En pantallas chicas se apilan; desde `sm` quedan en fila.

## Endpoints / Props
- `App`: sin props, sin estado.

## Dependencias
- Ninguna con otros módulos (es el único del INDICE).
- Tailwind CSS para los estilos (clases utilitarias en `App.tsx`).

## Términos del glosario
- Link: el campo de texto (`aria-label="Link"`), sin variable ni tipo propio todavía.
- QR: aparece en el texto del botón "Generar QR".

## Tests
- `src/App.test.tsx`: verifica que se muestran el campo Link (rol `textbox`) y el botón Generar QR (rol `button`).
- `src/setupTests.ts` carga los matchers de jest-dom y ejecuta `cleanup()` después de cada test.
