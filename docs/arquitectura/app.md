# App

## Responsabilidad
Punto de entrada de la aplicación. `index.html` carga `src/main.tsx`, que importa los estilos globales y monta el componente raíz `App` dentro de `#root` con `StrictMode`. `App` guarda el link con el que se generó el QR (`generatedLink`) y arma la página: la card (`QrCard`) arriba y el campo Link con el botón Generar QR (`LinkForm`) abajo. Antes de generar, la card muestra un QR de ejemplo desenfocado; al presionar Generar QR con un link escrito, muestra el QR real del link, nítido y listo para escanear.

## Archivos principales
- `index.html`: página base, contiene `<div id="root">` y carga `src/main.tsx`.
- `src/main.tsx`: importa `src/index.css`, crea la raíz de React (`createRoot`) y renderiza `<App />` dentro de `StrictMode`.
- `src/index.css`: estilos globales; solo `@import "tailwindcss"` (Tailwind CSS v4 vía el plugin `@tailwindcss/vite` en `vite.config.ts`).
- `src/App.tsx`: componente raíz (exportado por defecto). Guarda `generatedLink` y compone `QrCard` y `LinkForm`; a `LinkForm` le pasa `hasQr={generatedLink !== null}` y `onClear`, que vuelve `generatedLink` a `null`.
- `src/components/QrCard.tsx`: la card con el QR (`QRCodeSVG` de `qrcode.react`, 200 px, `role="img"`). Sin link, QR de ejemplo (`https://example.com`) con `blur-sm` y nombre "QR de ejemplo"; con link, QR del link con nombre "QR de <link>".
- `src/components/LinkForm.tsx`: campo de texto con `aria-label="Link"` y `maxLength={2000}`, botón `type="button"` "Generar QR" y, debajo, el mensaje de error (`<p role="alert">`, rojo) cuando el link no es válido. En pantallas chicas campo y botón se apilan; desde `sm` quedan en fila.

## Endpoints / Props
- `App`: sin props.
- `QrCard({ link: string | null })`: con `null` muestra el QR de ejemplo desenfocado.
- `LinkForm({ hasQr: boolean, onGenerate: (link: string) => void, onClear: () => void })`: guarda el link escrito y si hay error (`hasError`). Al presionar Generar QR: con el campo vacío no hace nada; con un link no válido muestra el mensaje de error y no avisa; con un link válido quita el mensaje y llama a `onGenerate(link.trim())`. Con `hasQr` muestra el botón Limpiar (rojo, SVG de refresh, `aria-label="Limpiar"`) en lugar de Generar QR; al presionarlo vacía el campo y llama a `onClear`.

## Dependencias
- Utils: `LinkForm` usa `isValidLink` para validar el link.
- `qrcode.react` para dibujar el QR.
- Tailwind CSS para los estilos (clases utilitarias en los componentes).

## Términos del glosario
- Link: `link` en `LinkForm` y `QrCard`; `generatedLink` en `App`.
- QR: lo dibuja `QrCard` con `QRCodeSVG`; también aparece en el texto del botón "Generar QR".
- Card: `QrCard`.
- Mensaje de error: `hasError` en `LinkForm`; `<p role="alert">`.
- Botón Limpiar: `aria-label="Limpiar"` en `LinkForm`; se muestra con `hasQr` y avisa con `onClear`.

## Tests
- `src/tests/App.test.tsx`: verifica que se muestran el campo Link (rol `textbox`) y el botón Generar QR (rol `button`); que antes de generar se ve el "QR de ejemplo"; que al escribir un link y presionar Generar QR aparece el "QR de <link>" y desaparece el de ejemplo; que con el campo vacío se mantiene el de ejemplo; que el campo Link tiene `maxLength` 2000; que con un link no válido aparece el mensaje de error y se mantiene el de ejemplo; que al corregir el link se quita el mensaje y aparece el QR; que el QR se genera sin los espacios del inicio y el final; que al generar un QR válido Generar QR cambia por el botón Limpiar; que Limpiar vacía el campo, vuelve al QR de ejemplo y a Generar QR; y que con un link no válido o el campo vacío se mantiene Generar QR.
- `src/tests/setupTests.ts` carga los matchers de jest-dom y ejecuta `cleanup()` después de cada test.
- Verificación manual: desenfoque, posición de la card, escaneo con la cámara, límite de 2000 caracteres al escribir o pegar, aspecto del mensaje de error, y color, icono y tamaño del botón Limpiar.
