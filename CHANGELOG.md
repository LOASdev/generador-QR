# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y versionado según [SemVer](https://semver.org/lang/es/).

## [Sin publicar]

## [0.3.0] - 2026-12-07

### Agregado

- Botón Limpiar (rojo, con icono de refresh) que reemplaza a Generar QR al generar un QR: vacía el campo Link y vuelve la card al QR de ejemplo desenfocado.

## [0.2.0] - 2026-12-07

### Agregado

- Aviso "Ingresa un link válido" al presionar Generar QR con un texto que no es un link http o https.
- Límite de 2000 caracteres en el campo Link.

### Corregido

- Presionar Generar QR con un campo Link que solo tiene espacios ya no genera un QR.

## [0.1.0] - 2026-12-07

### Agregado

- Configuración inicial con React, Vite y TypeScript.
- Página con un campo para ingresar un link y un botón Generar QR.
- Card con el QR generado a partir del link, listo para escanear. Antes de generar muestra un QR de ejemplo desenfocado.
