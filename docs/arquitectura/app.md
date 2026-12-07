# App

## Responsabilidad
Punto de entrada de la aplicación. `index.html` carga `src/main.tsx`, que importa los estilos globales y monta el componente raíz `App` dentro de `#root` con `StrictMode`. `App` guarda el link con el que se generó el QR (`generatedLink`) y arma la página: la card (`QrCard`) arriba y el campo Link con el botón Generar QR (`LinkForm`) abajo. Antes de generar, la card muestra un QR de ejemplo desenfocado; al presionar Generar QR con un link escrito, muestra el QR real del link, nítido y listo para escanear.

## Archivos principales
- `index.html`: página base, contiene `<div id="root">` y carga `src/main.tsx`.
- `src/main.tsx`: importa `src/index.css`, crea la raíz de React (`createRoot`) y renderiza `<App />` dentro de `StrictMode`.
- `src/index.css`: estilos globales; solo `@import "tailwindcss"` (Tailwind CSS v4 vía el plugin `@tailwindcss/vite` en `vite.config.ts`).
- `src/App.tsx`: componente raíz (exportado por defecto). Guarda `generatedLink` y compone `QrCard` y `LinkForm`.
- `src/components/QrCard.tsx`: la card con el QR (`QRCodeSVG` de `qrcode.react`, 200 px, `role="img"`). Sin link, QR de ejemplo (`https://example.com`) con `blur-sm` y nombre "QR de ejemplo"; con link, QR del link con nombre "QR de <link>".
- `src/components/LinkForm.tsx`: campo de texto con `aria-label="Link"` y botón `type="button"` "Generar QR". En pantallas chicas se apilan; desde `sm` quedan en fila.

## Endpoints / Props
- `App`: sin props.
- `QrCard({ link: string | null })`: con `null` muestra el QR de ejemplo desenfocado.
- `LinkForm({ onGenerate: (link: string) => void })`: guarda el link escrito y llama a `onGenerate` al presionar Generar QR; con el campo vacío no avisa.

## Dependencias
- Ninguna con otros módulos (es el único del INDICE).
- `qrcode.react` para dibujar el QR.
- Tailwind CSS para los estilos (clases utilitarias en los componentes).

## Términos del glosario
- Link: `link` en `LinkForm` y `QrCard`; `generatedLink` en `App`.
- QR: lo dibuja `QrCard` con `QRCodeSVG`; también aparece en el texto del botón "Generar QR".
- Card: `QrCard`.

## Tests
- `src/tests/App.test.tsx`: verifica que se muestran el campo Link (rol `textbox`) y el botón Generar QR (rol `button`); que antes de generar se ve el "QR de ejemplo"; que al escribir un link y presionar Generar QR aparece el "QR de <link>" y desaparece el de ejemplo; y que con el campo vacío se mantiene el de ejemplo.
- `src/tests/setupTests.ts` carga los matchers de jest-dom y ejecuta `cleanup()` después de cada test.
- Verificación manual: desenfoque, posición de la card y escaneo con la cámara.
