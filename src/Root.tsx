import { Root } from "remotion";
import { Video } from "./Video";

// Componente raíz de Remotion.
// Dentro de <Root> defines todas las composiciones (videos) de tu proyecto.
// Cada <Video> es una composición independiente que puedes renderizar por separado.
export const RootComponent = () => (
  <Root>
    <Video
      id="stickman-fondo-3d"
      durationInFrames={120} // 4 segundos a 30 fps
      fps={30}
      width={1080}
      height={1920} // formato vertical (Shorts / Reels / TikTok)
    />
  </Root>
);
