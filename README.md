# proyecto-studio-shorts

Animaciones **stickman 2D + fondo 3D** hechas con **Remotion** y **Three.js**, renderizadas automáticamente y enviadas a **Telegram** mediante GitHub Actions.

## Tecnologías

- [Remotion](https://www.remotion.dev/) — programar videos en React.
- [Three.js](https://threejs.org/) + [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) — fondo 3D.
- [@remotion/three](https://www.remotion.dev/docs/three) — puente entre Remotion y Three.js.
- TypeScript + React 18.
- GitHub Actions — render paralelo y envío a Telegram.

## Estructura del proyecto

```
proyecto-studio-shorts/
├── .github/workflows/main.yml   # Render + envío a Telegram (ya configurado)
├── .gitignore
├── README.md
├── package.json
├── tsconfig.json
├── public/                      # Recursos estáticos (audio, imágenes)
├── guiones/                     # Guiones de los shorts
└── src/
    ├── index.ts                 # Punto de entrada de Remotion (registerRoot)
    ├── Root.tsx                 # Componente raíz con las composiciones
    ├── Video.tsx                # Composición principal: fondo + stickman
    ├── Stickman.tsx             # Stickman 2D animado con SVG
    ├── Fondo3D.tsx              # Fondo 3D con Three.js / R3F
    └── telegram.ts              # Helper opcional para enviar a Telegram desde Node
```

## Instalación

```bash
# Clona el repositorio (ya existente)
git clone https://github.com/Proyecto-studio/proyecto-studio-shorts.git
cd proyecto-studio-shorts

# Instala dependencias
npm install
```

## Ejecutar en desarrollo (Remotion Studio)

```bash
npm run dev
```

Esto abre Remotion Studio en `http://localhost:3000` donde puedes previsualizar el stickman sobre el fondo 3D frame por frame.

## Renderizar un video

```bash
npm run render
```

Por ejemplo:

```bash
npx remotion render src/index.ts Video out/video.mp4 --frames=0-119 --codec h264 --crf 24
```

## Conexión con Telegram

El workflow de GitHub Actions (`.github/workflows/main.yml`) ya se encarga de:
1. Renderizar el video en bloques paralelos.
2. Unir los bloques con `ffmpeg`.
3. Enviar el video final a tu chat de Telegram.

Para que funcione, configura estos **secrets** en tu repositorio de GitHub:
- `Settings` → `Secrets and variables` → `Actions` → `New repository secret`:
  - `TELEGRAM_BOT_TOKEN`: token de tu bot de [@BotFather](https://t.me/BotFather).
  - `TELEGRAM_CHAT_ID`: ID del chat donde quieres recibir los videos.

Puedes disparar el workflow manualmente desde la pestaña **Actions** de GitHub.

## Personalizar el stickman

Edita `src/Stickman.tsx`. El stickman está dibujado con SVG y sus movimientos se animan con `useCurrentFrame()` e `interpolate()` de Remotion. Puedes cambiar colores, grosor de trazo (`strokeWidth`) y agregar más partes (ojos, boca, accesorios).

## Personalizar el fondo 3D

Edita `src/Fondo3D.tsx`. Está construido con `@react-three/fiber` dentro de un `<Canvas>`. Puedes añadir más modelos, luces, texturas o cambiar la geometría (`icosahedronGeometry`, `boxGeometry`, `sphereGeometry`, etc.).

## Próximos pasos sugeridos

1. Agregar tus propios audios en `public/voz/` y sincronizar el stickman con el audio usando `useAudioAnalysis` o `useCurrentFrame`.
2. Crear varias composiciones (uno por short) en `src/Root.tsx`.
3. Agregar exportación automática de cada short a Telegram desde el workflow.
4. Agregar tests con `@remotion/renderer` y `ffprobe`.
