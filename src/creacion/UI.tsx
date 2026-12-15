import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import timeline from "./timeline.json";
import { C, FONT } from "./theme";

/* ------------------------------------------------------------------ */
/* Rótulo de capítulo                                                  */
/* ------------------------------------------------------------------ */

export const Etiqueta: React.FC<{
  label: string;
  sub?: string;
  tag?: string;
  delay?: number;
  dur?: number;
  icon?: "sol" | "ola" | "hoja" | "estrella" | "pez" | "corazon" | "libro";
}> = ({ label, sub, tag, delay = 4, dur, icon = "estrella" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: frame - delay,
    fps,
    config: { damping: 11, mass: 0.55, stiffness: 150 },
  });
  // se retira antes de que empiece el fundido con la escena siguiente
  const fadeOut = dur
    ? interpolate(frame, [dur * fps - 14, dur * fps - 3], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  return (
    <div
      style={{
        position: "absolute",
        left: 34,
        top: 26,
        zIndex: 55,
        opacity: Math.min(1, p * 2) * fadeOut,
        transform: `translateY(${(1 - p) * -30}px)`,
      }}
    >
      <div style={{ transform: "skewX(-9deg) rotate(-1.4deg)", transformOrigin: "left center" }}>
        {tag ? (
          <div
            style={{
              display: "inline-block",
              marginLeft: 14,
              marginBottom: 6,
              padding: "5px 16px 6px",
              background: "linear-gradient(180deg, #FFF3C4 0%, #FFC53D 100%)",
              border: "3px solid #8A4B00",
              borderRadius: 5,
              boxShadow: "0 5px 0 #8A4B00, 0 10px 18px rgba(0,0,0,0.3)",
            }}
          >
            <span
              style={{
                fontFamily: FONT.body,
                fontWeight: 900,
                fontSize: 15,
                letterSpacing: 3,
                color: "#4A1E00",
                whiteSpace: "nowrap",
              }}
            >
              {tag.toUpperCase()}
            </span>
          </div>
        ) : null}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "11px 34px 14px 18px",
            background: "linear-gradient(180deg, #FF3D6E 0%, #D3164B 100%)",
            border: "3px solid #8E0B33",
            borderRadius: 7,
            boxShadow: "0 8px 0 #7C0029, 0 20px 34px rgba(0,0,0,0.38)",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: "radial-gradient(circle at 35% 30%, #FFFFFF 0%, #FFE082 55%, #FFB300 100%)",
              border: "3px solid #8A4B00",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 3px 0 rgba(90,0,25,0.45)",
              flexShrink: 0,
            }}
          >
            <Icono tipo={icon} />
          </div>
          <span
            style={{
              fontFamily: FONT.display,
              fontWeight: 700,
              fontSize: 37,
              lineHeight: 1,
              color: "#FFFFFF",
              letterSpacing: 0.8,
              textShadow: "0 3px 0 rgba(100,0,28,0.55)",
              whiteSpace: "nowrap",
            }}
          >
            {label.toUpperCase()}
          </span>
        </div>
        {sub ? (
          <div
            style={{
              display: "inline-block",
              marginLeft: 22,
              marginTop: 7,
              padding: "3px 12px",
              background: "rgba(8,20,44,0.55)",
              borderRadius: 4,
            }}
          >
            <span
              style={{
                fontFamily: FONT.body,
                fontWeight: 900,
                fontSize: 13,
                letterSpacing: 2.6,
                color: "#FFF3C4",
                whiteSpace: "nowrap",
              }}
            >
              {sub.toUpperCase()}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
};

const Icono: React.FC<{ tipo: string }> = ({ tipo }) => {
  const common = { width: 30, height: 30 } as const;
  if (tipo === "sol")
    return (
      <svg {...common} viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="8" fill="#FF8A00" />
        <g stroke="#FF8A00" strokeWidth="3" strokeLinecap="round">
          <path d="M16 2v4M16 26v4M2 16h4M26 16h4M6 6l3 3M23 23l3 3M26 6l-3 3M9 23l-3 3" />
        </g>
      </svg>
    );
  if (tipo === "ola")
    return (
      <svg {...common} viewBox="0 0 32 32">
        <path
          d="M2 20c4-6 8-6 12-2s8 4 12-2v8H2z"
          fill="#2D8CF0"
        />
        <path d="M2 12c4-6 8-6 12-2s8 4 12-2" stroke="#54C8FF" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (tipo === "hoja")
    return (
      <svg {...common} viewBox="0 0 32 32">
        <path d="M26 5C11 5 5 13 5 21c0 3 2 6 6 6 8 0 15-6 15-22z" fill="#3FA34D" />
        <path d="M8 24C12 18 17 13 24 9" stroke="#B9F18A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (tipo === "pez")
    return (
      <svg {...common} viewBox="0 0 32 32">
        <ellipse cx="15" cy="16" rx="10" ry="7" fill="#FF8A5B" />
        <path d="M25 16l6-5v10z" fill="#FF6B6B" />
        <circle cx="11" cy="14" r="1.8" fill="#1B1B1B" />
      </svg>
    );
  if (tipo === "corazon")
    return (
      <svg {...common} viewBox="0 0 32 32">
        <path
          d="M16 27S4 19 4 11.5C4 7 8 4 11.5 4c2 0 3.6 1 4.5 2.4C16.9 5 18.5 4 20.5 4 24 4 28 7 28 11.5 28 19 16 27 16 27z"
          fill="#FF5F7E"
        />
      </svg>
    );
  if (tipo === "libro")
    return (
      <svg {...common} viewBox="0 0 32 32">
        <path d="M4 6h9c2 0 3 1 3 3v18c0-2-1-3-3-3H4z" fill="#FFF3D6" stroke="#5C2C00" strokeWidth="2" />
        <path d="M28 6h-9c-2 0-3 1-3 3v18c0-2 1-3 3-3h9z" fill="#FFE7AE" stroke="#5C2C00" strokeWidth="2" />
      </svg>
    );
  return (
    <svg {...common} viewBox="0 0 32 32">
      <path
        d="M16 3l3.6 8.4L28 13l-6.4 6 1.7 9.4L16 23.6 8.7 28.4 10.4 19 4 13l8.4-1.6z"
        fill="#FF8A00"
      />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Marca de la serie                                                   */
/* ------------------------------------------------------------------ */

export const Marca: React.FC = () => (
  <div
    style={{
      position: "absolute",
      right: 40,
      top: 40,
      zIndex: 54,
      padding: "8px 18px",
      borderRadius: 999,
      border: "2px solid rgba(255,255,255,0.35)",
      background: "rgba(8,20,44,0.35)",
      backdropFilter: "blur(2px)",
      fontFamily: FONT.body,
      fontWeight: 900,
      fontSize: 16,
      letterSpacing: 3,
      color: "#FFF6E3",
      opacity: 0.9,
    }}
  >
    GÉNESIS 1
  </div>
);

/* ------------------------------------------------------------------ */
/* Título con volumen                                                  */
/* ------------------------------------------------------------------ */

export const Titulo3D: React.FC<{
  text: string;
  size?: number;
  color?: string;
  stroke?: string;
  shadow?: string;
  letterSpacing?: number;
}> = ({
  text,
  size = 110,
  color = "#FFD34D",
  stroke = "#5B2B00",
  shadow = "rgba(0,0,0,0.4)",
  letterSpacing = 1,
}) => {
  const base: React.CSSProperties = {
    fontFamily: FONT.display,
    fontWeight: 700,
    fontSize: size,
    lineHeight: 0.94,
    letterSpacing,
    textAlign: "center",
    whiteSpace: "pre",
  };
  const strokeW = Math.max(3, size * 0.055);
  const contenido = text.normalize("NFC");

  return (
    <div style={{ ...base, position: "relative", display: "inline-block" }}>
      {/* capa inferior: contorno + extrusión 3D */}
      <span
        aria-hidden
        style={{
          ...base,
          position: "absolute",
          left: 0,
          top: 0,
          right: 0,
          color: stroke,
          WebkitTextStroke: `${strokeW}px ${stroke}`,
          textShadow: `0 ${size * 0.055}px 0 ${stroke}, 0 ${size * 0.11}px 0 ${stroke}, 0 ${size * 0.16}px ${size * 0.09}px ${shadow}`,
        }}
      >
        {contenido}
      </span>
      {/* capa superior: relleno limpio (tapa los contornos internos del glifo) */}
      <span style={{ ...base, position: "relative", color }}>{contenido}</span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Sombra inferior para que los subtítulos siempre se lean             */
/* ------------------------------------------------------------------ */

export const ScrimSubtitulos: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: 176,
      zIndex: 61,
      pointerEvents: "none",
      background:
        "linear-gradient(180deg, rgba(4,12,30,0) 0%, rgba(4,12,30,0.12) 42%, rgba(4,12,30,0.46) 100%)",
    }}
  />
);

/* ------------------------------------------------------------------ */
/* Subtítulos                                                          */
/* ------------------------------------------------------------------ */

type Beat = (typeof timeline.beats)[number];

export const Subtitulos: React.FC = () => {
  const frame = useCurrentFrame();
  const beat = [...timeline.beats]
    .reverse()
    .find(
      (b: Beat) =>
        frame >= b.startFrame - 6 &&
        frame <= b.startFrame + b.durFrame + 16,
    );

  if (!beat) return null;

  const start = beat.startFrame;
  const end = beat.startFrame + beat.durFrame + 16;
  const op = interpolate(frame, [start - 6, start + 5, end - 10, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rise = interpolate(frame, [start - 6, start + 8], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const esDios = beat.who === "dios";

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 26,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        opacity: op,
        transform: `translateY(${rise}px)`,
        zIndex: 62,
        pointerEvents: "none",
      }}
    >
      {esDios ? (
        <div
          style={{
            fontFamily: FONT.body,
            fontWeight: 900,
            fontSize: 14,
            letterSpacing: 4,
            color: "#FFE082",
            textShadow: "0 2px 8px rgba(0,0,0,0.8)",
            padding: "5px 16px",
            borderRadius: 999,
            border: "1.5px solid rgba(255,224,130,0.6)",
            background: "rgba(20,12,0,0.38)",
          }}
        >
          ✦ DIOS DIJO ✦
        </div>
      ) : null}
      <div
        style={{
          maxWidth: 1000,
          textAlign: "center",
          fontFamily: FONT.body,
          fontWeight: 800,
          fontSize: 36,
          lineHeight: 1.16,
          color: esDios ? "#FFE9A8" : "#FFFFFF",
          WebkitTextStroke: "6px rgba(6,16,38,0.92)",
          paintOrder: "stroke fill",
          textShadow: "0 6px 18px rgba(0,0,0,0.55)",
          padding: "2px 12px",
        }}
      >
        {beat.text}
      </div>
    </div>
  );
};
