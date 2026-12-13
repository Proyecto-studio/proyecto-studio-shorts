import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  continueRender,
  delayRender,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import timeline from "./timeline.json";
import { ESCENAS } from "./Escenas";
import { Marca, ScrimSubtitulos, Subtitulos } from "./UI";
import { Grano, Vineta } from "./Fx";
import { STAGE_H, STAGE_W } from "./theme";

/* Carga de tipografías desde /public/fonts ------------------------- */
const Fonts: React.FC = () => {
  const [handle] = useState(() => delayRender("Cargando tipografías"));
  useEffect(() => {
    const anyDoc = document as Document & { fonts: FontFaceSet };
    Promise.all([
      anyDoc.fonts.load("700 100px Fredoka"),
      anyDoc.fonts.load("500 40px Fredoka"),
      anyDoc.fonts.load("700 40px Nunito"),
      anyDoc.fonts.load("800 40px Nunito"),
      anyDoc.fonts.load("900 40px Nunito"),
    ])
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);

  return (
    <style>{`
      @font-face {
        font-family: 'Fredoka';
        src: url('${staticFile("fonts/Fredoka-Bold.ttf")}') format('truetype');
        font-weight: 700;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'Fredoka';
        src: url('${staticFile("fonts/Fredoka-Medium.ttf")}') format('truetype');
        font-weight: 500;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'Nunito';
        src: url('${staticFile("fonts/Nunito-Bold.ttf")}') format('truetype');
        font-weight: 700;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'Nunito';
        src: url('${staticFile("fonts/Nunito-ExtraBold.ttf")}') format('truetype');
        font-weight: 800;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'Nunito';
        src: url('${staticFile("fonts/Nunito-Black.ttf")}') format('truetype');
        font-weight: 900;
        font-style: normal;
        font-display: block;
      }
    `}</style>
  );
};

/* Pequeño destello al entrar cada escena (muy suave) -------------- */
const Transiciones: React.FC = () => {
  const frame = useCurrentFrame();
  const activa = timeline.scenes.find(
    (s) => s.id !== "titulo" && frame >= s.startFrame && frame < s.startFrame + 12,
  );
  if (!activa) return null;
  const p = (frame - activa.startFrame) / 12;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 86,
        pointerEvents: "none",
        background: "#FFFDF2",
        opacity: 0.07 * (1 - p),
      }}
    />
  );
};

export const LaCreacion: React.FC = () => {
  const { width, height } = useVideoConfig();
  const scale = width / STAGE_W;

  return (
    <AbsoluteFill style={{ background: "#050C1E", overflow: "hidden" }}>
      <Fonts />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: STAGE_W,
          height: STAGE_H,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#050C1E" }}>
          {timeline.scenes.map((s, i) => {
            const Comp = ESCENAS[s.id];
            if (!Comp) return null;
            const next = timeline.scenes[i + 1];
            // Se solapa 18 frames con la escena siguiente para un fundido suave
            const dur = next
              ? next.startFrame - s.startFrame + 18
              : timeline.totalFrames - s.startFrame;
            return (
              <Sequence
                key={s.id}
                from={s.startFrame}
                durationInFrames={dur}
                name={s.id}
              >
                <Comp scene={s} />
              </Sequence>
            );
          })}
          <ScrimSubtitulos />
          <Marca />
          <Subtitulos />
          <Vineta />
          <Grano />
          <Transiciones />
        </div>
      </div>
      <Audio src={staticFile("audio/master.wav")} />
    </AbsoluteFill>
  );
};
