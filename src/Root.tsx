import { Composition } from "remotion";
import { Video } from "./Video";
import { VideoCartoon } from "./VideoCartoon";
import { VideoStickman3D } from "./VideoStickman3D";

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
    </>
  );
};
