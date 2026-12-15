import { Composition } from "remotion";
import { Video } from "./Video";
import { VideoCartoon } from "./VideoCartoon";
import { VideoStickman3D } from "./VideoStickman3D";
import { LaCreacion } from "./creacion/LaCreacion";
import { Saltando } from "./saltando/Saltando";
import timeline from "./creacion/timeline.json";

// Componente raíz de Remotion.
// Cada <Composition> es un video independiente que puedes renderizar por separado.
export const RootComponent = () => {
  return (
    <>
      {/* Versión simple: stickman de líneas + fondo 3D */}
      <Composition
        id="stickman-fondo-3d"
        component={Video}
        durationInFrames={120} // 4 segundos a 30 fps
        fps={30}
        width={1080}
        height={1920} // formato vertical (Shorts / Reels / TikTok)
      />

      {/* Versión cartoon: personajes con cabeza grande + plaza 3D nocturna */}
      <Composition
        id="stickman-cartoon"
        component={VideoCartoon}
        durationInFrames={150} // 5 segundos a 30 fps
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Stickman 2D delgado + calle 3D nocturna (estilo Fannquis) */}
      <Composition
        id="stickman-3d"
        component={VideoStickman3D}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* SALTANDO · personajes estilo Board Kings brincando (bucle 8 s) */}
      <Composition
        id="saltando"
        component={Saltando}
        durationInFrames={240}
        fps={30}
        width={1280}
        height={720}
      />

      {/* LA CREACIÓN · Génesis 1 (3 minutos, 16:9) */}
      <Composition
        id="la-creacion"
        component={LaCreacion}
        durationInFrames={timeline.totalFrames}
        fps={timeline.fps}
        width={timeline.width}
        height={timeline.height}
      />

      {/* Misma animación en Full HD (más lenta de renderizar) */}
      <Composition
        id="la-creacion-1080"
        component={LaCreacion}
        durationInFrames={timeline.totalFrames}
        fps={timeline.fps}
        width={1920}
        height={1080}
      />
    </>
  );
};
