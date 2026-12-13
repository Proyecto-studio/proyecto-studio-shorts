import React from "react";
import { useCurrentFrame } from "remotion";

/* ------------------------------------------------------------------ */
/* Pez                                                                 */
/* ------------------------------------------------------------------ */

export const Pez: React.FC<{
  x: number;
  y: number;
  s?: number;
  color?: string;
  color2?: string;
  flip?: boolean;
  fase?: number;
  z?: number;
}> = ({ x, y, s = 1, color = "#FF8A5B", color2 = "#FFB84D", flip = false, fase = 0, z = 15 }) => {
  const frame = useCurrentFrame();
  const wig = Math.sin(frame / 6 + fase) * 8;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 60 * s,
        top: y - 40 * s,
        width: 120 * s,
        height: 80 * s,
        zIndex: z,
        transform: `scaleX(${flip ? -1 : 1}) rotate(${wig * 0.25}deg)`,
      }}
    >
      <svg viewBox="0 0 120 80" width="100%" height="100%">
        <g transform={`rotate(${wig} 96 40)`}>
          <path d="M96 40 L118 22 Q112 40 118 58 Z" fill={color2} />
        </g>
        <ellipse cx={56} cy={40} rx={44} ry={26} fill={color} />
        <path d="M48 16 Q66 26 66 40 Q48 38 40 22 Z" fill={color2} opacity={0.8} />
        <path d="M44 64 Q58 54 68 62 Q54 70 44 64 Z" fill={color2} opacity={0.7} />
        <ellipse cx={34} cy={33} rx={9} ry={12} fill="#20182B" />
        <circle cx={31} cy={29} r={3} fill="#FFFFFF" />
        <path d="M22 46 Q28 50 34 46" stroke="#5C2C00" strokeWidth={3} fill="none" strokeLinecap="round" />
        <circle cx={20} cy={40} r={7} fill="#FF7E9D" opacity={0.35} />
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Ave                                                                 */
/* ------------------------------------------------------------------ */

export const Ave: React.FC<{
  x: number;
  y: number;
  s?: number;
  color?: string;
  ala?: string;
  flip?: boolean;
  fase?: number;
  z?: number;
}> = ({ x, y, s = 1, color = "#54C8FF", ala = "#2D8CF0", flip = false, fase = 0, z = 16 }) => {
  const frame = useCurrentFrame();
  const flap = Math.sin(frame / 4 + fase * 2) * 34;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 50 * s,
        top: y - 40 * s,
        width: 100 * s,
        height: 80 * s,
        zIndex: z,
        transform: `scaleX(${flip ? -1 : 1})`,
      }}
    >
      <svg viewBox="0 0 100 80" width="100%" height="100%">
        <ellipse cx={52} cy={44} rx={26} ry={19} fill={color} />
        <path d="M30 40 Q6 6 20 44 Q10 52 30 50 Z" fill={ala} transform={`rotate(${flap} 30 42)`} />
        <path d="M62 36 Q78 8 82 38 Q72 46 62 44 Z" fill={ala} opacity={0.9} transform={`rotate(${-flap * 0.8} 66 40)`} />
        <circle cx={72} cy={38} r={4.5} fill="#20182B" />
        <circle cx={73} cy={36} r={1.4} fill="#FFFFFF" />
        <path d="M86 42 L98 46 L86 50 Z" fill="#FFB300" />
        <path d="M22 52 Q30 58 40 54" stroke={ala} strokeWidth={6} fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* León                                                                */
/* ------------------------------------------------------------------ */

export const Leon: React.FC<{ x: number; y: number; s?: number; z?: number }> = ({
  x,
  y,
  s = 1,
  z = 15,
}) => (
  <div
    style={{
      position: "absolute",
      left: x - 95 * s,
      top: y - 150 * s,
      width: 190 * s,
      height: 150 * s,
      zIndex: z,
    }}
  >
    <svg viewBox="0 0 190 150" width="100%" height="100%">
      <defs>
        <radialGradient id="leonCuerpo" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#FFD98A" />
          <stop offset="60%" stopColor="#F7B548" />
          <stop offset="100%" stopColor="#DA8B24" />
        </radialGradient>
      </defs>
      <rect x={38} y={100} width={20} height={42} rx={10} fill="#DA8B24" />
      <rect x={132} y={100} width={20} height={42} rx={10} fill="#DA8B24" />
      <ellipse cx={96} cy={96} rx={64} ry={44} fill="url(#leonCuerpo)" />
      <path d="M154 82 Q182 66 176 42 Q190 66 170 88" stroke="#DA8B24" strokeWidth={9} fill="none" strokeLinecap="round" />
      <circle cx={178} cy={40} r={12} fill="#B87322" />
      <g>
        {new Array(12).fill(0).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <circle
              key={i}
              cx={64 + Math.cos(a) * 44}
              cy={58 + Math.sin(a) * 40}
              r={20}
              fill="#B87322"
            />
          );
        })}
        <circle cx={64} cy={58} r={44} fill="#C98526" />
      </g>
      <circle cx={64} cy={58} r={34} fill="#FFD98A" />
      <ellipse cx={50} cy={52} rx={6} ry={8} fill="#20182B" />
      <ellipse cx={78} cy={52} rx={6} ry={8} fill="#20182B" />
      <circle cx={48} cy={49} r={2} fill="#FFFFFF" />
      <circle cx={76} cy={49} r={2} fill="#FFFFFF" />
      <path d="M56 66 Q64 72 72 66" stroke="#5C2C00" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M58 62 L64 68 L70 62" fill="#5C2C00" opacity={0.8} />
      <circle cx={40} cy={64} r={5} fill="#FF8A5B" opacity={0.5} />
      <circle cx={88} cy={64} r={5} fill="#FF8A5B" opacity={0.5} />
    </svg>
  </div>
);

/* ------------------------------------------------------------------ */
/* Elefante                                                            */
/* ------------------------------------------------------------------ */

export const Elefante: React.FC<{ x: number; y: number; s?: number; z?: number }> = ({
  x,
  y,
  s = 1,
  z = 15,
}) => (
  <div
    style={{
      position: "absolute",
      left: x - 105 * s,
      top: y - 160 * s,
      width: 210 * s,
      height: 160 * s,
      zIndex: z,
    }}
  >
    <svg viewBox="0 0 210 160" width="100%" height="100%">
      <defs>
        <radialGradient id="eleGrad" cx="35%" cy="28%" r="82%">
          <stop offset="0%" stopColor="#D7E1EE" />
          <stop offset="55%" stopColor="#A9BCD4" />
          <stop offset="100%" stopColor="#7E94B0" />
        </radialGradient>
      </defs>
      <rect x={48} y={104} width={24} height={44} rx={12} fill="#8DA2BC" />
      <rect x={104} y={104} width={24} height={44} rx={12} fill="#8DA2BC" />
      <rect x={132} y={100} width={22} height={44} rx={11} fill="#8DA2BC" />
      <ellipse cx={96} cy={96} rx={68} ry={46} fill="url(#eleGrad)" />
      <circle cx={150} cy={62} r={50} fill="url(#eleGrad)" />
      <ellipse cx={180} cy={62} rx={30} ry={38} fill="#9FB3CB" />
      <ellipse cx={180} cy={62} rx={19} ry={26} fill="#C6D4E4" opacity={0.7} />
      <ellipse cx={122} cy={58} rx={24} ry={32} fill="#9FB3CB" />
      <path
        d="M172 84 Q190 112 168 134 Q158 144 150 134"
        stroke="#A9BCD4"
        strokeWidth={22}
        fill="none"
        strokeLinecap="round"
      />
      <path d="M172 84 Q188 110 170 130" stroke="#C6D4E4" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
      <ellipse cx={136} cy={54} rx={6} ry={8} fill="#20182B" />
      <ellipse cx={158} cy={54} rx={6} ry={8} fill="#20182B" />
      <circle cx={134} cy={51} r={2} fill="#FFFFFF" />
      <circle cx={156} cy={51} r={2} fill="#FFFFFF" />
      <path d="M142 70 Q147 76 152 70" stroke="#5C6B80" strokeWidth={3} fill="none" strokeLinecap="round" />
      <circle cx={128} cy={68} r={5} fill="#FF8A5B" opacity={0.4} />
      <circle cx={164} cy={68} r={5} fill="#FF8A5B" opacity={0.4} />
      <path d="M134 92 L142 104" stroke="#FFF6E3" strokeWidth={6} strokeLinecap="round" />
    </svg>
  </div>
);

/* ------------------------------------------------------------------ */
/* Tortuga                                                             */
/* ------------------------------------------------------------------ */

export const Tortuga: React.FC<{ x: number; y: number; s?: number; z?: number }> = ({
  x,
  y,
  s = 1,
  z = 15,
}) => (
  <div
    style={{
      position: "absolute",
      left: x - 90 * s,
      top: y - 110 * s,
      width: 180 * s,
      height: 110 * s,
      zIndex: z,
    }}
  >
    <svg viewBox="0 0 180 110" width="100%" height="100%">
      <defs>
        <linearGradient id="caparazon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8BE05A" />
          <stop offset="100%" stopColor="#2F8F46" />
        </linearGradient>
      </defs>
      <ellipse cx={88} cy={90} rx={62} ry={14} fill="#1C5E33" opacity={0.35} />
      <rect x={34} y={76} width={20} height={22} rx={10} fill="#7AAE4F" />
      <rect x={122} y={76} width={20} height={22} rx={10} fill="#7AAE4F" />
      <path d="M28 82 Q22 46 62 32 Q108 18 146 44 Q166 58 158 82 Z" fill="url(#caparazon)" />
      <path d="M62 32 Q104 22 142 44" stroke="#B9F18A" strokeWidth={5} fill="none" opacity={0.6} />
      <path d="M64 60 L84 40 L104 60 L84 82 Z" fill="#2F8F46" opacity={0.55} />
      <path d="M108 58 L124 42 L138 60 L124 78 Z" fill="#2F8F46" opacity={0.4} />
      <circle cx={154} cy={74} r={26} fill="#9BD36A" />
      <ellipse cx={160} cy={70} rx={5} ry={7} fill="#20182B" />
      <circle cx={158} cy={67} r={2} fill="#FFFFFF" />
      <path d="M162 82 Q168 86 174 82" stroke="#2F5D33" strokeWidth={3} fill="none" strokeLinecap="round" />
      <circle cx={146} cy={80} r={4} fill="#FF8A5B" opacity={0.5} />
    </svg>
  </div>
);

/* ------------------------------------------------------------------ */
/* Oveja                                                               */
/* ------------------------------------------------------------------ */

export const Oveja: React.FC<{ x: number; y: number; s?: number; z?: number }> = ({
  x,
  y,
  s = 1,
  z = 15,
}) => (
  <div
    style={{
      position: "absolute",
      left: x - 85 * s,
      top: y - 130 * s,
      width: 170 * s,
      height: 130 * s,
      zIndex: z,
    }}
  >
    <svg viewBox="0 0 170 130" width="100%" height="100%">
      <rect x={44} y={96} width={16} height={30} rx={8} fill="#5B5470" />
      <rect x={108} y={96} width={16} height={30} rx={8} fill="#5B5470" />
      <g fill="#FFFDF6">
        <circle cx={58} cy={78} r={32} />
        <circle cx={96} cy={68} r={36} />
        <circle cx={128} cy={82} r={30} />
        <circle cx={84} cy={96} r={32} />
        <circle cx={114} cy={100} r={24} />
      </g>
      <circle cx={80} cy={72} r={30} fill="#EFE7DA" opacity={0.4} />
      <circle cx={58} cy={76} r={24} fill="#4D4560" />
      <ellipse cx={51} cy={72} rx={5} ry={7} fill="#FFFFFF" />
      <ellipse cx={67} cy={72} rx={5} ry={7} fill="#FFFFFF" />
      <circle cx={51} cy={72} r={2.6} fill="#20182B" />
      <circle cx={67} cy={72} r={2.6} fill="#20182B" />
      <path d="M54 86 Q60 91 66 86" stroke="#FFF6E3" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <circle cx={48} cy={84} r={4} fill="#FFB3C1" opacity={0.6} />
      <circle cx={70} cy={84} r={4} fill="#FFB3C1" opacity={0.6} />
    </svg>
  </div>
);

/* ------------------------------------------------------------------ */
/* Mariposa                                                            */
/* ------------------------------------------------------------------ */

export const Mariposa: React.FC<{
  x: number;
  y: number;
  s?: number;
  color?: string;
  fase?: number;
  z?: number;
}> = ({ x, y, s = 1, color = "#FF8FB1", fase = 0, z = 18 }) => {
  const frame = useCurrentFrame();
  const flap = 0.55 + 0.45 * Math.abs(Math.sin(frame / 5 + fase));
  return (
    <div
      style={{
        position: "absolute",
        left: x - 30 * s,
        top: y - 30 * s,
        width: 60 * s,
        height: 60 * s,
        zIndex: z,
        transform: `translate(${Math.sin(frame / 14 + fase) * 10}px, ${Math.cos(frame / 11 + fase) * 8}px)`,
      }}
    >
      <svg viewBox="0 0 60 60" width="100%" height="100%">
        <g transform={`scale(${flap} 1)`} style={{ transformOrigin: "30px 30px" }}>
          <ellipse cx={18} cy={20} rx={15} ry={18} fill={color} />
          <ellipse cx={16} cy={44} rx={11} ry={13} fill={color} opacity={0.85} />
        </g>
        <g transform={`scale(${flap} 1)`} style={{ transformOrigin: "30px 30px" }}>
          <ellipse cx={42} cy={20} rx={15} ry={18} fill={color} />
          <ellipse cx={44} cy={44} rx={11} ry={13} fill={color} opacity={0.85} />
        </g>
        <ellipse cx={30} cy={32} rx={5} ry={16} fill="#5B3722" />
        <circle cx={30} cy={16} r={3} fill="#5B3722" />
      </svg>
    </div>
  );
};
