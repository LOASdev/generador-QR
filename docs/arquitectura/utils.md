# Utils

## Responsabilidad
Funciones sin React que usan los componentes. Por ahora, solo la validación del link.

## Archivos principales
- `src/utils/isValidLink.ts`: `isValidLink(text: string): boolean`. Da `true` solo si el texto es una URL con protocolo `http:` o `https:` (primero `URL.canParse`, luego revisa el protocolo con `new URL`). Los espacios del inicio y del final se ignoran porque el estándar de URL los quita.

## Endpoints / Props
- `isValidLink(text: string): boolean` (export por defecto).

## Dependencias
- Ninguna con otros módulos. La usa `LinkForm` (módulo App).

## Términos del glosario
- Link: lo que valida `isValidLink`.

## Tests
- `src/tests/isValidLink.test.ts`: acepta links http y https; rechaza textos sin forma de link (`hola`, `mi-pagina.cl`, `https://`); rechaza protocolos que no son http ni https (`mailto:`, `javascript:`, `ftp:`); acepta links con espacios al inicio y al final.
