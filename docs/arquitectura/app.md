# App

## Responsabilidad
Punto de entrada de la aplicación. `index.html` carga `src/main.tsx`, que monta el componente raíz `App` dentro de `#root` con `StrictMode`. Por ahora `App` solo muestra "Hola mundo...".

## Archivos principales
- `index.html`: página base, contiene `<div id="root">` y carga `src/main.tsx`.
- `src/main.tsx`: crea la raíz de React (`createRoot`) y renderiza `<App />` dentro de `StrictMode`.
- `src/App.tsx`: componente raíz (exportado por defecto).

## Endpoints / Props
- `App`: sin props.

## Dependencias
- Ninguna con otros módulos (es el único del INDICE).

## Términos del glosario
- Ninguno usado en el código del módulo todavía.

## Tests
Sin tests aún.
