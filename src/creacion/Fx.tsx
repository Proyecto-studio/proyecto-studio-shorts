import React from "react";
import { Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, clamp, rnd } from "./theme";

/* ------------------------------------------------------------------ */
/* Capas atmosféricas                                                  */
/* ------------------------------------------------------------------ */

export const Vineta: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      pointerEvents: "none",
      background:
        "radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 42%, rgba(3,10,26,0.26) 100%)",
      zIndex: 80,
    }}
  />
);

export const Grano: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      pointerEvents: "none",
      opacity: 0.045,
      backgroundImage: `url(${staticFile("textures/grain.png")})`,
      backgroundSize: "256px 256px",
      zIndex: 81,
    }}
  />
);

export const Resplandor: React.FC<{
  x: number;
  y: number;
  r: number;
  color?: string;
  opacity?: number;
  z?: number;
}> = ({ x, y, r, color = "#FFE7A3", opacity = 0.55, z = 1 }) => (
  <div
    style={{
      position: "absolute",
      left: x - r,
      top: y - r,
      width: r * 2,
      height: r * 2,
      borderRadius: "50%",
      pointerEvents: "none",
      background: `radial-gradient(circle, ${color} 0%, ${color}88 32%, ${color}00 70%)`,
      opacity,
      zIndex: z,
    }}
  />
);

/* ------------------------------------------------------------------ */
/* Estrellas                                                           */
/* ------------------------------------------------------------------ */

export const Estrellas: React.FC<{
  count?: number;
  maxY?: number;
  opacity?: number;
  seed?: number;
  size?: number;
}> = ({ count = 46, maxY = 430, opacity = 1, seed = 1, size = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, opacity, zIndex: 2 }}>
      {new Array(count).fill(0).map((_, i) => {
        const x = rnd(i, seed) * 1280;
        const y = rnd(i, seed + 4.2) * maxY;
        const tw = 0.45 + 0.55 * Math.abs(Math.sin(frame / (9 + rnd(i, 9) * 20) + i));
        const r = (0.9 + rnd(i, 2) * 1.9) * size;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: r * 3,
              height: r * 3,
              marginLeft: -r * 1.5,
              marginTop: -r * 1.5,
              borderRadius: "50%",
              background: "#FFF8DC",
              opacity: tw,
              boxShadow: `0 0 ${r * 4}px rgba(255,248,220,${0.55 * tw})`,
            }}
          />
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Partículas flotantes                                                */
/* ------------------------------------------------------------------ */

export const Particulas: React.FC<{
  t: number;
  count?: number;
  x0?: number;
  x1?: number;
  y0?: number;
  y1?: number;
  speed?: number;
  color?: string;
  size?: number;
  seed?: number;
  opacity?: number;
}> = ({
  t,
  count = 26,
  x0 = 0,
  x1 = 1280,
  y0 = 0,
  y1 = 720,
  speed = 18,
  color = "#FFE9A8",
  size = 1,
  seed = 3,
  opacity = 0.8,
}) => (
  <div style={{ position: "absolute", inset: 0, opacity, zIndex: 3 }}>
    {new Array(count).fill(0).map((_, i) => {
      const px = x0 + rnd(i, seed) * (x1 - x0) + Math.sin(t * 0.5 + i) * 12;
      const span = y1 - y0;
      const py = y1 - ((t * speed + rnd(i, seed + 7) * span) % span);
      const r = (1.2 + rnd(i, seed + 2) * 2.2) * size;
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: px,
            top: py,
            width: r * 2,
            height: r * 2,
            borderRadius: "50%",
            background: color,
            boxShadow: `0 0 ${r * 5}px ${color}99`,
            opacity: 0.35 + 0.65 * Math.abs(Math.sin(t * 0.9 + i)),
          }}
        />
      );
    })}
  </div>
);

/* ------------------------------------------------------------------ */
/* Rayos de luz                                                        */
/* ------------------------------------------------------------------ */

export const Rayos: React.FC<{
  t: number;
  x: number;
  y: number;
  radio?: number;
  count?: number;
  color?: string;
  intensity?: number;
  speed?: number;
}> = ({ t, x, y, radio = 780, count = 14, color = "#FFF3C4", intensity = 0.5, speed = 1.6 }) => (
  <svg
    viewBox="0 0 1280 720"
    style={{ position: "absolute", inset: 0, zIndex: 2, mixBlendMode: "screen" }}
  >
    <g transform={`rotate(${t * speed} ${x} ${y})`} opacity={intensity}>
      {new Array(count).fill(0).map((_, i) => {
        const a = (i / count) * Math.PI * 2;
        const w = 0.035 + rnd(i, 5) * 0.05;
        const r = radio * (0.55 + rnd(i, 6) * 0.45);
        const x1 = x + Math.cos(a - w) * r;
        const y1 = y + Math.sin(a - w) * r;
        const x2 = x + Math.cos(a + w) * r;
        const y2 = y + Math.sin(a + w) * r;
        return (
          <polygon
            key={i}
            points={`${x},${y} ${x1},${y1} ${x2},${y2}`}
            fill={color}
            opacity={0.16 + rnd(i, 8) * 0.16}
          />
        );
      })}
    </g>
  </svg>
);

/* ------------------------------------------------------------------ */
/* Destello y ondas                                                    */
/* ------------------------------------------------------------------ */

export const Destello: React.FC<{
  t: number;
  at: number;
  dur?: number;
  color?: string;
  max?: number;
}> = ({ t, at, dur = 0.45, color = "#FFFDF2", max = 0.95 }) => {
  const p = (t - at) / dur;
  if (p < 0 || p > 1) return null;
  const o = Math.sin(Math.PI * p) * max;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: color,
        opacity: o,
        zIndex: 70,
        pointerEvents: "none",
      }}
    />
  );
};

export const Ondas: React.FC<{
  t: number;
  at: number;
  x: number;
  y: number;
  r0?: number;
  r1?: number;
  count?: number;
  color?: string;
  dur?: number;
  width?: number;
}> = ({ t, at, x, y, r0 = 40, r1 = 620, count = 3, color = "#FFE6A0", dur = 2.2, width = 6 }) => {
  const dt = t - at;
  if (dt < 0 || dt > dur) return null;
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 4, pointerEvents: "none" }}>
      {new Array(count).fill(0).map((_, i) => {
        const p = clamp((dt - (i * dur) / count / 1.6) / dur);
        if (p <= 0 || p >= 1) return null;
        const r = r0 + (r1 - r0) * p;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - r,
              top: y - r,
              width: r * 2,
              height: r * 2,
              borderRadius: "50%",
              border: `${width}px solid ${color}`,
              opacity: (1 - p) * 0.32,
            }}
          />
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Primer plano desenfocado (profundidad de 3 capas)                   */
/* ------------------------------------------------------------------ */

export const PrimerPlano: React.FC<{
  t: number;
  tipo?: "verde" | "agua" | "noche" | "flores";
  opacity?: number;
  z?: number;
}> = ({ t, tipo = "verde", opacity = 0.75, z = 46 }) => {
  const paleta =
    tipo === "agua"
      ? { a: "#07546F", b: "#0B7E96", luz: "#31D6C4" }
      : tipo === "noche"
        ? { a: "#0A1733", b: "#122A4E", luz: "#2D8CF0" }
        : tipo === "flores"
          ? { a: "#237A45", b: "#2F8F46", luz: "#8BE05A" }
          : { a: "#1F6B33", b: "#2F8F46", luz: "#8BE05A" };

  const hoja = (cx: number, cy: number, rx: number, ry: number, rot: number, fill: string, k: string) => (
    <ellipse key={k} cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} transform={`rotate(${rot} ${cx} ${cy})`} />
  );

  const lados = [0, 1];
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: z, pointerEvents: "none", opacity }}>
      {lados.map((lado) => {
        const espejo = lado === 1;
        const flot = Math.sin(t * 0.7 + lado * 1.7) * 6;
        return (
          <div
            key={lado}
            style={{
              position: "absolute",
              bottom: -80 + flot,
              left: espejo ? undefined : -90,
              right: espejo ? -90 : undefined,
              width: 460,
              height: 300,
              filter: "blur(6px)",
              transform: `scaleX(${espejo ? -1 : 1}) rotate(${espejo ? 4 : -4}deg)`,
              transformOrigin: "bottom center",
            }}
          >
            <svg viewBox="0 0 460 300" width="100%" height="100%">
              {hoja(90, 230, 110, 70, -18, paleta.a, "a1")}
              {hoja(190, 258, 96, 60, 12, paleta.b, "a2")}
              {hoja(292, 236, 86, 54, -8, paleta.a, "a3")}
              {hoja(370, 262, 90, 58, 16, paleta.b, "a4")}
              {hoja(150, 208, 58, 30, -28, paleta.luz, "b1")}
              {hoja(248, 214, 52, 26, 18, paleta.luz, "b2")}
              {hoja(336, 222, 44, 22, -12, paleta.luz, "b3")}
              {tipo === "flores" ? (
                <>
                  {hoja(120, 186, 16, 12, 0, "#FF7E9D", "f1")}
                  {hoja(212, 176, 14, 10, 20, "#FFC53D", "f2")}
                  {hoja(318, 190, 15, 11, -16, "#FF7E9D", "f3")}
                </>
              ) : null}
            </svg>
          </div>
        );
      })}

      {/* motas de bokeh */}
      {new Array(6).fill(0).map((_, i) => {
        const x = 90 + ((i * 227) % 1100) + Math.sin(t * 0.35 + i) * 16;
        const y = 90 + ((i * 151) % 380) + Math.cos(t * 0.28 + i * 1.3) * 14;
        const r = 10 + (i % 3) * 9;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: r * 2,
              height: r * 2,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${paleta.luz}88 0%, ${paleta.luz}00 70%)`,
              filter: "blur(2px)",
              opacity: 0.35 + 0.2 * Math.abs(Math.sin(t * 0.6 + i)),
            }}
          />
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Entrada de escena                                                   */
/* ------------------------------------------------------------------ */

export const Entrada: React.FC<{
  frame: number;
  children: React.ReactNode;
  scaleFrom?: number;
  dur?: number;
  total?: number;
  push?: number;
  grade?: boolean;
}> = ({ frame, children, scaleFrom = 1.014, dur = 18, total, push = 0.02, grade = true }) => {
  const p = interpolate(frame, [0, dur], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  // acercamiento muy lento durante toda la escena (cámara viva, sin cortes)
  const q = total
    ? interpolate(frame, [0, total], [0, 1], { extrapolateRight: "clamp" })
    : 0;
  const scale = (1 - (1 - p) * (scaleFrom - 1)) * (1 + push * q);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: p,
        transform: `scale(${scale})`,
        filter: grade ? "saturate(1.12) contrast(1.045)" : undefined,
      }}
    >
      {children}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Fondo de cielo con degradado                                        */
/* ------------------------------------------------------------------ */

export const Cielo: React.FC<{
  stops: string[];
  angle?: number;
  z?: number;
}> = ({ stops, angle = 180, z = 0 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      zIndex: z,
      background: `linear-gradient(${angle}deg, ${stops.join(", ")})`,
    }}
  />
);

export const Bruma: React.FC<{ t: number; y: number; opacity?: number; color?: string }> = ({
  t,
  y,
  opacity = 0.18,
  color = C.teal,
}) => (
  <div
    style={{
      position: "absolute",
      left: -60,
      top: y,
      width: 1400,
      height: 90,
      background: `radial-gradient(ellipse at center, ${color} 0%, ${color}00 70%)`,
      opacity,
      filter: "blur(6px)",
      transform: `translateX(${Math.sin(t * 0.25) * 26}px)`,
      zIndex: 2,
    }}
  />
);
