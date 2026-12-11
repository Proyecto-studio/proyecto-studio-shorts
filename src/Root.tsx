import { Composition } from "remotion";
import { Video } from "./Video";

// Componente raíz de Remotion.
// Dentro de <Composition> defines cada video de tu proyecto.
// Cada <Composition> es un video independiente que puedes renderizar por separado.
export const RootComponent = () => {
  return (
    <Composition
      id="stickman-fondo-3d"
      component={Video}
      durationInFrames={120} // 4 segundos a 30 fps
      fps={30}
      width={1080}
      height={1920} // formato vertical (Shorts / Reels / TikTok)
    />
  );
};
