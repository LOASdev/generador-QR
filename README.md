# Generador de QR

Aplicación web para generar códigos QR. Funciona totalmente en el navegador, sin backend.

> Estado: en desarrollo. Por ahora solo está la base del proyecto.

## Tecnologías

- React 19
- TypeScript 7
- Vite 8
- Oxlint

## Requisitos

- Node.js 20 o superior
- npm

## Instalación

```bash
npm install
```

## Uso

```bash
npm run dev
```

Luego abrir la URL que muestra la terminal (por defecto `http://localhost:5173`).

## Scripts

| Script            | Descripción                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Servidor de desarrollo             |
| `npm run build`   | Revisa los tipos y compila         |
| `npm run preview` | Sirve el build de producción       |
| `npm run lint`    | Revisa el código con Oxlint        |
| `npx tsc -b`      | Revisa solo los tipos              |

## Estructura

```
generador-qr/
├── src/
│   ├── App.tsx      # Componente raíz
│   └── main.tsx     # Punto de entrada
├── index.html
└── vite.config.ts
```
