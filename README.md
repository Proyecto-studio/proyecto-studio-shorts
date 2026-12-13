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

## La Creación · Génesis 1 (video interactivo de 3 minutos)

Composición nueva y autónoma, construida sobre el mismo proyecto: un corto animado estilo
*Board Kings* (personajes redondos, rótulos 3D, colores brillantes) que cuenta Génesis 1
en **3:00 exactos**, con narración en español, subtítulos y reproductor interactivo.

### Ver el resultado

Abre **`out/player.html`** en el navegador. Incluye:

- reproducción con capítulos (los 6 días de la creación),
- subtítulos grandes opcionales con la tecla `C` (el video ya incluye subtítulos),
- barra de progreso con marcas de capítulo,
- quiz final de 5 preguntas,
- memoria de dónde te quedaste y capítulos vistos (localStorage).

El video también puede abrirse directamente: `out/la-creacion.mp4`.

### Composiciones

| ID | Tamaño | Uso |
|---|---|---|
| `la-creacion` | 1280×720 · 30 fps | versión principal (más rápida de renderizar) |
| `la-creacion-1080` | 1920×1080 · 30 fps | versión Full HD |

```bash
# versión 720p
npx remotion render src/index.ts la-creacion out/la-creacion.mp4 --concurrency=2 --crf=20

# versión Full HD
npx remotion render src/index.ts la-creacion-1080 out/la-creacion-1080.mp4 --concurrency=2

# previsualizar en Remotion Studio
npm run dev   # abre http://localhost:3000 y elige "la-creacion"
```

### Archivos clave

```
src/creacion/
├── timeline.json      # tiempos de escenas y frases (fuente de verdad)
├── LaCreacion.tsx     # composición maestra, tipografías, audio, crossfades
├── Escenas.tsx        # las 11 escenas
├── Personajes.tsx     # blobs (Adán, Eva) + orbe de Dios
├── Escenario.tsx      # nubes, sol, luna, mar, árboles, flores
├── Animales.tsx       # pez, ave, león, elefante, tortuga, oveja, mariposa
├── UI.tsx             # rótulos, títulos 3D, subtítulos
├── Fx.tsx             # viñeta, grano, estrellas, partículas, rayos, ondas
└── theme.ts           # colores y utilidades

scripts/
├── build_audio.py       # TTS + timeline + música + SFX + mezcla + SRT
├── make_player.py       # genera out/player.html desde el timeline
└── player-template.html # plantilla del reproductor

out/
├── la-creacion.mp4    # video final
├── player.html        # reproductor interactivo
├── LEEME.txt          # instrucciones rápidas para verlo
├── la-creacion.srt    # subtítulos
├── guion.md           # guion con timecodes
├── poster.jpg         # portada
├── master.wav         # mezcla final (voz + música + SFX)
├── voz.wav            # solo narración (stem)
├── musica.wav         # solo música (stem)
├── fotos/             # fotogramas promocionales
└── thumbs/            # miniaturas de capítulos
```

### Regenerar voz, música y tiempos

Requisitos: Python 3.10+, `ffmpeg` en el PATH y las dependencias de Python.

```bash
python -m pip install edge-tts numpy
python scripts/build_audio.py     # crea public/audio/*, out/master.wav, out/*.wav y el SRT
```

`build_audio.py` mide la duración real de cada frase y escribe `src/creacion/timeline.json`.
Si cambias un texto, vuelve a ejecutarlo y luego renderiza. Los MP3 de cada frase quedan
cacheados en `public/audio/beats/`.

### Cambiar la música

El video usa `public/audio/master.wav` (copia de `out/master.wav`). Para poner tu propia
pista sin tocar la voz:

```bash
# 1) mezcla tu música al volumen de fondo con la narración limpia
ffmpeg -i out/voz.wav -i mi-musica.wav -filter_complex \
  "[1:a]volume=0.22,afade=t=out:st=175:d=5[m];[0:a][m]amix=inputs=2:duration=first:normalize=0[a]" \
  -map "[a]" -ar 48000 -ac 2 out/master.wav

# 2) cópiala a public/ para que Remotion la use
copy out\master.wav public\audio\master.wav   # Windows
# cp out/master.wav public/audio/master.wav   # macOS / Linux

# 3) vuelve a renderizar
npx remotion render src/index.ts la-creacion out/la-creacion.mp4
```

Consejo: deja la música entre −20 y −24 dB respecto a la voz y aplica un *ducking* suave
durante las frases de Dios.

### Enviar a Telegram

El workflow **`.github/workflows/creacion-telegram.yml`** manda el video al chat configurado
en los secretos del repositorio (`TELEGRAM_BOT_TOKEN` y `TELEGRAM_CHAT_ID`).

Tres formas de dispararlo:

1. **Instantáneo:** pestaña *Actions* → *La Creación · render y envío a Telegram* →
   *Run workflow* → modo **`enviar`**. Envía `entrega/la-creacion.mp4` (el video ya
   verificado) sin renderizar nada.
2. **Al hacer push de una etiqueta:**
   ```bash
   git tag creacion-720 && git push origin creacion-720
   ```
3. **Re-render en la nube:** mismo botón, modos `render-720` o `render-1080`. Útil si
   cambias escenas o audio: GitHub renderiza (4 núcleos, ~20–40 min) y envía el resultado.

El video también queda como *artifact* del run durante 14 días. Telegram acepta videos de
hasta 50 MB por bot: la versión 720p (≈37 MB) va como video reproducible; si alguna vez
supera el límite, el workflow lo manda como documento automáticamente.

### Guion y créditos

- Guion completo con timecodes y diseño sonoro: **`guiones/la-creacion.md`**.
- Tipografías: Fredoka y Nunito (SIL OFL) en `public/fonts/`.
- Música y SFX sintetizados para este proyecto, sin regalías.
- Texto bíblico: paráfrasis libre de Génesis 1–2.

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
