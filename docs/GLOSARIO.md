# Glosario

| Término del negocio | Significado | Nombre en código |
|---|---|---|
| QR | Código QR: imagen de dos dimensiones que guarda un texto o enlace y se lee con la cámara. Es lo que genera la app | `generador-qr` (nombre del paquete y `<title>` de `index.html`); se dibuja con `QRCodeSVG` de `qrcode.react` |
| Link | Enlace web (URL) que el usuario ingresa en el campo de la página para convertirlo en QR. Solo es válido si empieza con http:// o https:// | `link` en `LinkForm` y `QrCard`; `generatedLink` en `App` es el link con el que se generó el QR; lo valida `isValidLink` (`src/utils/isValidLink.ts`) |
| Card | Recuadro sobre el campo Link que muestra el QR: desenfocado antes de generar, nítido después | `QrCard` (`src/components/QrCard.tsx`) |
| Mensaje de error | Texto rojo bajo el campo Link que avisa que el link no es válido: "Ingresa un link válido" | `hasError` en `LinkForm`; `<p role="alert">` |
| Botón Limpiar | Botón rojo con icono de refresh que reemplaza a Generar QR después de generar un QR; vacía el campo Link y vuelve la card al QR de ejemplo | `aria-label="Limpiar"` en `LinkForm`; se muestra con `hasQr` y avisa con `onClear` |
