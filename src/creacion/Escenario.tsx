import React from "react";
import { C, FONT } from "./theme";

/* ------------------------------------------------------------------ */
/* Nubes                                                               */
/* ------------------------------------------------------------------ */

export const Nube: React.FC<{
  x: number;
  y: number;
  s?: number;
  t?: number;
  drift?: number;
  opacity?: number;
  z?: number;
  tono?: string;
}> = ({ x, y, s = 1, t = 0, drift = 6, opacity = 1, z = 4, tono = "#FFFFFF" }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: 220 * s,
      height: 110 * s,
      opacity,
      zIndex: z,
      transform: `translateX(${Math.sin(t * 0.25 + x) * drift}px)`,
    }}
  >
    <svg viewBox="0 0 220 110" width="100%" height="100%">
      <g>
        <ellipse cx={54} cy={72} rx={54} ry={30} fill={tono} />
        <ellipse cx={106} cy={52} rx={58} ry={40} fill={tono} />
        <ellipse cx={160} cy={72} rx={52} ry={28} fill={tono} />
        <ellipse cx={110} cy={84} rx={92} ry={22} fill={tono} />
        <ellipse cx={92} cy={40} rx={30} ry={22} fill="#FFFFFF" opacity={0.7} />
      </g>
    </svg>
  </div>
);

/* ------------------------------------------------------------------ */
/* Sol, luna y estrellas con carita                                    */
/* ------------------------------------------------------------------ */

export const Sol: React.FC<{ x: number; y: number; r?: number; t?: number; z?: number }> = ({
  x,
  y,
  r = 70,
  t = 0,
  z = 6,
}) => {
  const size = r * 3;
  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        zIndex: z,
      }}
    >
      <svg viewBox="0 0 300 300" width="100%" height="100%">
        <defs>
          <radialGradient id="solGrad" cx="38%" cy="34%" r="70%">
            <stop offset="0%" stopColor="#FFF6C8" />
            <stop offset="50%" stopColor="#FFD34D" />
            <stop offset="100%" stopColor="#FF9D00" />
          </radialGradient>
          <radialGradient id="solHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE082" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#FFE082" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FFE082" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform={`rotate(${t * 10} 150 150)`}>
          {new Array(12).fill(0).map((_, i) => (
            <rect
              key={i}
              x={146}
              y={6}
              width={8}
              height={38}
              rx={4}
              fill="#FFC53D"
              transform={`rotate(${i * 30} 150 150)`}
            />
          ))}
        </g>
        <circle cx={150} cy={150} r={r * 1.5} fill="url(#solHalo)" />
        <circle cx={150} cy={150} r={r} fill="url(#solGrad)" />
        <ellipse cx={122} cy={116} rx={22} ry={14} fill="#FFF9DE" opacity={0.7} />
        <ellipse cx={126} cy={150} rx={9} ry={13} fill="#7A3C00" />
        <ellipse cx={174} cy={150} rx={9} ry={13} fill="#7A3C00" />
        <circle cx={123} cy={145} r={3} fill="#FFFFFF" />
        <circle cx={171} cy={145} r={3} fill="#FFFFFF" />
        <path
          d="M134 176 Q150 192 166 176"
          stroke="#7A3C00"
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx={110} cy={176} rx={13} ry={7} fill="#FF8A5B" opacity={0.5} />
        <ellipse cx={190} cy={176} rx={13} ry={7} fill="#FF8A5B" opacity={0.5} />
      </svg>
    </div>
  );
};

export const Luna: React.FC<{ x: number; y: number; r?: number; t?: number; z?: number }> = ({
  x,
  y,
  r = 62,
  t = 0,
  z = 6,
}) => {
  const size = r * 2.6;
  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        zIndex: z,
      }}
    >
      <svg viewBox="0 0 260 260" width="100%" height="100%">
        <defs>
          <radialGradient id="lunaGrad" cx="36%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#FFF3D0" />
            <stop offset="100%" stopColor="#F5D28A" />
          </radialGradient>
          <radialGradient id="lunaHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF3D0" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#FFF3D0" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#FFF3D0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={130} cy={130} r={r * 1.55} fill="url(#lunaHalo)" />
        <circle cx={130} cy={130} r={r} fill="url(#lunaGrad)" />
        <circle cx={104} cy={100} r={11} fill="#EFD79E" opacity={0.8} />
        <circle cx={156} cy={88} r={7} fill="#EFD79E" opacity={0.7} />
        <circle cx={162} cy={158} r={9} fill="#EFD79E" opacity={0.7} />
        <path d="M104 132 Q115 120 126 132" stroke="#7A5A2A" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M138 132 Q149 120 160 132" stroke="#7A5A2A" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M124 160 Q132 168 140 160" stroke="#7A5A2A" strokeWidth={4} fill="none" strokeLinecap="round" />
        <circle cx={100} cy={150} r={7} fill="#FFB3C1" opacity={0.45} />
        <circle cx={160} cy={150} r={7} fill="#FFB3C1" opacity={0.45} />
      </svg>
    </div>
  );
};

export const EstrellaCute: React.FC<{ x: number; y: number; s?: number; t?: number; z?: number }> = ({
  x,
  y,
  s = 1,
  t = 0,
  z = 5,
}) => (
  <div
    style={{
      position: "absolute",
      left: x - 30 * s,
      top: y - 30 * s,
      width: 60 * s,
      height: 60 * s,
      zIndex: z,
      transform: `rotate(${Math.sin(t * 0.8 + x) * 6}deg) scale(${0.92 + 0.08 * Math.sin(t * 2 + y)})`,
    }}
  >
    <svg viewBox="0 0 60 60" width="100%" height="100%">
      <path
        d="M30 3l7.4 16.2L54 21l-12 11.3L45 50 30 41.2 15 50l3-17.7L6 21l16.6-1.8z"
        fill="#FFE082"
        stroke="#FFB300"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <ellipse cx={24} cy={29} rx={2.1} ry={3} fill="#5C3A00" />
      <ellipse cx={36} cy={29} rx={2.1} ry={3} fill="#5C3A00" />
      <path d="M26 35 Q30 39 34 35" stroke="#5C3A00" strokeWidth={2} fill="none" strokeLinecap="round" />
    </svg>
  </div>
);

/* ------------------------------------------------------------------ */
/* Mar                                                                 */
/* ------------------------------------------------------------------ */

const olaPath = (base: number, amp: number, wl: number) => {
  let d = `M0 ${base}`;
  for (let x = 0; x < 1600; x += wl) {
    d += ` q ${wl / 4} ${-amp} ${wl / 2} 0 q ${wl / 4} ${amp} ${wl / 2} 0`;
  }
  d += " L1600 400 L0 400 Z";
  return d;
};

export const Mar: React.FC<{
  y: number;
  t: number;
  color?: string;
  color2?: string;
  height?: number;
  amp?: number;
  speed?: number;
  z?: number;
  opacity?: number;
}> = ({
  y,
  t,
  color = "#1FA7C9",
  color2 = "#31D6C4",
  height = 220,
  amp = 9,
  speed = 22,
  z = 3,
  opacity = 1,
}) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      top: y,
      width: 1280,
      height,
      zIndex: z,
      opacity,
      overflow: "hidden",
    }}
  >
    <svg viewBox="0 0 1280 400" width="1280" height={height} preserveAspectRatio="none">
      <g transform={`translate(${(-t * speed) % 200} 0)`}>
        <path d={olaPath(26, amp, 200)} fill={color2} opacity={0.55} />
      </g>
      <g transform={`translate(${(-t * speed * 0.6) % 260 - 60} 0)`}>
        <path d={olaPath(10, amp * 0.8, 260)} fill={color} opacity={0.9} />
      </g>
    </svg>
  </div>
);

/* ------------------------------------------------------------------ */
/* Tierra                                                              */
/* ------------------------------------------------------------------ */

export const Colina: React.FC<{
  y: number;
  color?: string;
  rx?: number;
  h?: number;
  z?: number;
}> = ({ y, color = C.green, rx = 820, h = 240, z = 3 }) => (
  <div
    style={{
      position: "absolute",
      left: 640 - rx,
      top: y,
      width: rx * 2,
      height: h,
      borderRadius: `${rx}px ${rx}px 0 0`,
      background: `linear-gradient(180deg, ${color} 0%, ${color} 100%)`,
      zIndex: z,
    }}
  />
);

export const Montana: React.FC<{
  x: number;
  y: number;
  s?: number;
  color?: string;
  sombra?: string;
  z?: number;
}> = ({ x, y, s = 1, color = "#7FA86A", sombra = "#5F8A52", z = 4 }) => (
  <div
    style={{
      position: "absolute",
      left: x - 160 * s,
      top: y - 200 * s,
      width: 320 * s,
      height: 200 * s,
      zIndex: z,
    }}
  >
    <svg viewBox="0 0 320 200" width="100%" height="100%">
      <path d="M4 200 L120 34 Q150 -6 180 34 L316 200 Z" fill={color} />
      <path d="M150 0 L316 200 L196 200 Z" fill={sombra} opacity={0.5} />
      <path d="M92 70 Q120 36 148 22 Q176 36 204 70 Q178 60 160 74 Q142 60 118 74 Z" fill="#FFFFFF" opacity={0.85} />
    </svg>
  </div>
);

export const Arbol: React.FC<{
  x: number;
  y: number;
  s?: number;
  t?: number;
  crecer?: number;
  tipo?: "redondo" | "pino" | "palmera" | "fruta";
  z?: number;
}> = ({ x, y, s = 1, t = 0, crecer = 1, tipo = "redondo", z = 8 }) => {
  const sway = Math.sin(t * 0.9 + x * 0.01) * 1.8;
  const grow = Math.max(0.001, crecer);
  return (
    <div
      style={{
        position: "absolute",
        left: x - 110 * s,
        top: y - 260 * s,
        width: 220 * s,
        height: 260 * s,
        zIndex: z,
        transform: `scale(${0.92 + 0.08 * grow}) rotate(${sway}deg)`,
        transformOrigin: "bottom center",
      }}
    >
      <svg viewBox="0 0 220 260" width="100%" height="100%" style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id={`hoja${tipo}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9BE86A" />
            <stop offset="60%" stopColor={C.lime} />
            <stop offset="100%" stopColor="#3FA34D" />
          </linearGradient>
        </defs>
        <rect x={98} y={120} width={24} height={130} rx={12} fill="#9C6B3E" />
        <rect x={104} y={130} width={7} height={110} rx={4} fill="#B98050" opacity={0.7} />
        {tipo === "pino" ? (
          <g>
            <path d="M110 8 L34 122 Q30 132 44 132 L176 132 Q190 132 186 122 Z" fill="#2E8B57" />
            <path d="M110 48 L52 152 Q48 162 62 162 L158 162 Q172 162 168 152 Z" fill="#3FA34D" />
            <path d="M110 90 L68 180 Q64 190 78 190 L142 190 Q156 190 152 180 Z" fill="#4FB85C" />
          </g>
        ) : tipo === "palmera" ? (
          <g>
            <path d="M110 250 Q96 170 122 96" stroke="#A5703F" strokeWidth={16} fill="none" strokeLinecap="round" />
            {[-150, -110, -70, -30, 10, 50].map((a, i) => (
              <path
                key={i}
                d="M122 96 Q170 60 208 84 Q172 74 140 108"
                fill="#3FA34D"
                transform={`rotate(${a} 122 96)`}
              />
            ))}
            <circle cx={122} cy={96} r={12} fill="#7A4A2B" />
            <circle cx={112} cy={92} r={7} fill="#8B5E3C" />
          </g>
        ) : (
          <g>
            <circle cx={74} cy={118} r={52} fill={`url(#hoja${tipo})`} />
            <circle cx={146} cy={118} r={52} fill={`url(#hoja${tipo})`} />
            <circle cx={110} cy={74} r={60} fill={`url(#hoja${tipo})`} />
            <circle cx={110} cy={116} r={50} fill="#7ED957" opacity={0.75} />
            <circle cx={88} cy={60} r={16} fill="#D6FFB0" opacity={0.5} />
            {tipo === "fruta"
              ? [
                  [82, 90],
                  [138, 108],
                  [112, 130],
                  [64, 128],
                ].map(([fx, fy], i) => (
                  <circle key={i} cx={fx} cy={fy} r={10} fill="#FF6B6B" />
                ))
              : null}
          </g>
        )}
      </svg>
    </div>
  );
};

export const Flor: React.FC<{
  x: number;
  y: number;
  s?: number;
  color?: string;
  abrir?: number;
  z?: number;
}> = ({ x, y, s = 1, color = "#FF8FB1", abrir = 1, z = 10 }) => {
  const k = Math.max(0.001, abrir);
  return (
    <div
      style={{
        position: "absolute",
        left: x - 22 * s,
        top: y - 64 * s,
        width: 44 * s,
        height: 64 * s,
        zIndex: z,
        transform: `scale(${k})`,
        transformOrigin: "bottom center",
      }}
    >
      <svg viewBox="0 0 44 64" width="100%" height="100%">
        <path d="M22 62 L22 30" stroke="#3FA34D" strokeWidth={5} strokeLinecap="round" />
        <path d="M22 48 Q10 42 8 32 Q20 34 22 44" fill="#4FB85C" />
        <g>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              cx={22}
              cy={16}
              rx={9}
              ry={13}
              fill={color}
              transform={`rotate(${a} 22 26)`}
            />
          ))}
          <circle cx={22} cy={26} r={8} fill="#FFD34D" />
        </g>
      </svg>
    </div>
  );
};

export const Arbusto: React.FC<{ x: number; y: number; s?: number; color?: string; z?: number }> = ({
  x,
  y,
  s = 1,
  color = "#4FB85C",
  z = 9,
}) => (
  <div
    style={{
      position: "absolute",
      left: x - 60 * s,
      top: y - 70 * s,
      width: 120 * s,
      height: 70 * s,
      zIndex: z,
    }}
  >
    <svg viewBox="0 0 120 70" width="100%" height="100%">
      <ellipse cx={30} cy={50} rx={30} ry={20} fill={color} />
      <ellipse cx={62} cy={40} rx={38} ry={28} fill={color} />
      <ellipse cx={94} cy={52} rx={26} ry={18} fill={color} />
      <circle cx={50} cy={28} r={10} fill="#9BE86A" opacity={0.5} />
    </svg>
  </div>
);

export const Arcoiris: React.FC<{ x: number; y: number; s?: number; opacity?: number; z?: number }> = ({
  x,
  y,
  s = 1,
  opacity = 0.5,
  z = 2,
}) => {
  const colors = ["#FF6B6B", "#FFB84D", "#FFE066", "#8BE05A", "#54C8FF", "#8A6CFF"];
  return (
    <div
      style={{
        position: "absolute",
        left: x - 300 * s,
        top: y - 300 * s,
        width: 600 * s,
        height: 600 * s,
        opacity,
        zIndex: z,
      }}
    >
      <svg viewBox="0 0 600 600" width="100%" height="100%">
        {colors.map((c, i) => (
          <circle
            key={c}
            cx={300}
            cy={300}
            r={280 - i * 18}
            fill="none"
            stroke={c}
            strokeWidth={17}
            strokeDasharray={`${Math.PI * (280 - i * 18)} 9999`}
            transform="rotate(180 300 300)"
          />
        ))}
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Texto flotante (rótulos tipo juego)                                 */
/* ------------------------------------------------------------------ */

export const Rotulo: React.FC<{
  x: number;
  y: number;
  text: string;
  size?: number;
  color?: string;
  bg?: string;
  rotate?: number;
  opacity?: number;
  z?: number;
}> = ({ x, y, text, size = 34, color = "#4A2500", bg = "#FFD34D", rotate = -3, opacity = 1, z = 30 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
      opacity,
      zIndex: z,
      padding: `${size * 0.28}px ${size * 0.7}px`,
      borderRadius: size,
      background: bg,
      border: `${Math.max(3, size * 0.09)}px solid rgba(90,44,0,0.85)`,
      boxShadow: `0 ${size * 0.12}px 0 rgba(90,44,0,0.85), 0 ${size * 0.24}px ${size * 0.4}px rgba(0,0,0,0.25)`,
      fontFamily: FONT.display,
      fontWeight: 700,
      fontSize: size,
      color,
      letterSpacing: 0.5,
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);
