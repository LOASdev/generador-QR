# Glosario

| Término del negocio | Significado | Nombre en código |
|---|---|---|
| QR | Código QR: imagen de dos dimensiones que guarda un texto o enlace y se lee con la cámara. Es lo que genera la app | `generador-qr` (nombre del paquete y `<title>` de `index.html`); se dibuja con `QRCodeSVG` de `qrcode.react` |
| Link | Enlace web (URL) que el usuario ingresa en el campo de la página para convertirlo en QR | `link` en `LinkForm` y `QrCard`; `generatedLink` en `App` es el link con el que se generó el QR |
| Card | Recuadro sobre el campo Link que muestra el QR: desenfocado antes de generar, nítido después | `QrCard` (`src/components/QrCard.tsx`) |
