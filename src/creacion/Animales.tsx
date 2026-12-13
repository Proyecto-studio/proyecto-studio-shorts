import React from "react";
import { useCurrentFrame } from "remotion";

/* ------------------------------------------------------------------ */
/* Pez                                                                 */
/* Cabeza a la DERECHA (nada hacia +x por defecto); flip = mirar izq.  */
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
  rot?: number;
}> = ({
  x,
  y,
  s = 1,
  color = "#FF8A5B",
  color2 = "#FFB84D",
  flip = false,
  fase = 0,
  z = 15,
  rot = 0,
}) => {
  const frame = useCurrentFrame();
  const wig = Math.sin(frame / 6 + fase) * 7;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 60 * s,
        top: y - 40 * s,
        width: 120 * s,
        height: 80 * s,
        zIndex: z,
        transform: `rotate(${rot}deg) scaleX(${flip ? -1 : 1})`,
      }}
    >
      <svg viewBox="0 0 120 80" width="100%" height="100%">
        {/* cola a la izquierda */}
        <g transform={`rotate(${wig} 31 40)`}>
          <path d="M31 40 L5 18 Q15 40 5 62 Z" fill={color2} />
        </g>
        {/* aleta dorsal */}
        <path d="M54 19 Q68 5 86 15 Q72 22 64 27 Z" fill={color2} opacity={0.92} />
        {/* cuerpo */}
        <ellipse cx={66} cy={41} rx={42} ry={26} fill={color} />
        {/* panza clara */}
        <ellipse cx={68} cy={51} rx={29} ry={12} fill="#FFFFFF" opacity={0.24} />
        {/* aleta pectoral */}
        <path d="M58 52 Q72 62 84 55 Q74 47 64 47 Z" fill={color2} opacity={0.85} />
        {/* ojo */}
        <ellipse cx={91} cy={33} rx={8.5} ry={11} fill="#20182B" />
        <circle cx={88} cy={29} r={3.2} fill="#FFFFFF" />
        <circle cx={94} cy={38} r={1.7} fill="#FFFFFF" opacity={0.5} />
        {/* boca */}
        <path d="M100 46 Q96 51 91 49" stroke="#5C2C00" strokeWidth={2.6} fill="none" strokeLinecap="round" />
        {/* mejilla */}
        <circle cx={80} cy={49} r={6} fill="#FF7E9D" opacity={0.35} />
        {/* brillo */}
        <ellipse cx={58} cy={30} rx={12} ry={6} fill="#FFFFFF" opacity={0.28} transform="rotate(-18 58 30)" />
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Ave                                                                 */
/* Pico a la DERECHA; vuela hacia +x por defecto.                      */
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
  rot?: number;
}> = ({
  x,
  y,
  s = 1,
  color = "#54C8FF",
  ala = "#2D8CF0",
  flip = false,
  fase = 0,
  z = 16,
  rot = 0,
}) => {
  const frame = useCurrentFrame();
  const flap = Math.sin(frame / 4 + fase * 2) * 30;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 50 * s,
        top: y - 40 * s,
        width: 100 * s,
        height: 80 * s,
        zIndex: z,
        transform: `rotate(${rot}deg) scaleX(${flip ? -1 : 1})`,
      }}
    >
      <svg viewBox="0 0 100 80" width="100%" height="100%">
        {/* cola de plumas */}
        <path d="M23 42 L2 29 L13 43 L2 49 L13 51 L5 59 L25 52 Z" fill={ala} opacity={0.95} />
        {/* cuerpo */}
        <ellipse cx={46} cy={46} rx={30} ry={21} fill={color} />
        {/* cabeza */}
        <circle cx={64} cy={30} r={19} fill={color} />
        {/* panza */}
        <ellipse cx={48} cy={54} rx={20} ry={9} fill="#FFFFFF" opacity={0.22} />
        {/* ala grande que aletea */}
        <g transform={`rotate(${flap} 46 40)`}>
          <path d="M44 38 Q25 0 63 19 Q73 27 58 42 Z" fill={ala} />
          <path d="M44 38 Q34 13 58 21" stroke="#FFFFFF" strokeWidth={4} opacity={0.2} fill="none" strokeLinecap="round" />
        </g>
        {/* copete */}
        <path d="M59 13 Q53 1 63 6" stroke={ala} strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* ojo */}
        <ellipse cx={70} cy={30} rx={6} ry={8.2} fill="#20182B" />
        <circle cx={68} cy={27} r={2.4} fill="#FFFFFF" />
        <circle cx={72} cy={34} r={1.1} fill="#FFFFFF" opacity={0.5} />
        {/* pico */}
        <path d="M80 30 L99 36 L80 42 Z" fill="#FFB300" />
        {/* mejilla */}
        <circle cx={72} cy={43} r={4.5} fill="#FF7E9D" opacity={0.45} />
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* León — de frente, estilo chibi                                      */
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
        <radialGradient id="leonCuerpo" cx="35%" cy="26%" r="82%">
          <stop offset="0%" stopColor="#FFDCA0" />
          <stop offset="58%" stopColor="#F7B548" />
          <stop offset="100%" stopColor="#D8861F" />
        </radialGradient>
        <radialGradient id="leonMelo" cx="36%" cy="26%" r="80%">
          <stop offset="0%" stopColor="#E2A455" />
          <stop offset="60%" stopColor="#C98526" />
          <stop offset="100%" stopColor="#A2651A" />
        </radialGradient>
      </defs>

      <ellipse cx={95} cy={143} rx={64} ry={9} fill="#2A1A05" opacity={0.18} />

      {/* cola */}
      <path
        d="M148 112 Q182 102 176 74"
        stroke="#D8861F"
        strokeWidth={10}
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={176} cy={70} r={9} fill="#B87322" />

      {/* patas */}
      <rect x={30} y={100} width={24} height={38} rx={12} fill="#D8861F" />
      <rect x={136} y={100} width={24} height={38} rx={12} fill="#D8861F" />

      {/* cuerpo */}
      <ellipse cx={95} cy={104} rx={60} ry={33} fill="url(#leonCuerpo)" />

      {/* patas delanteras */}
      <ellipse cx={68} cy={134} rx={22} ry={12} fill="#FFD98A" />
      <ellipse cx={122} cy={134} rx={22} ry={12} fill="#FFD98A" />

      {/* orejas */}
      <circle cx={62} cy={20} r={13} fill="#C98526" />
      <circle cx={128} cy={20} r={13} fill="#C98526" />
      <circle cx={62} cy={20} r={7} fill="#FFD98A" />
      <circle cx={128} cy={20} r={7} fill="#FFD98A" />

      {/* melena */}
      {new Array(14).fill(0).map((_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return (
          <circle
            key={i}
            cx={95 + Math.cos(a) * 37}
            cy={56 + Math.sin(a) * 37}
            r={17}
            fill="url(#leonMelo)"
          />
        );
      })}

      {/* cara */}
      <circle cx={95} cy={56} r={38} fill="url(#leonCuerpo)" />
      <ellipse cx={82} cy={54} rx={6.5} ry={9} fill="#20182B" />
      <ellipse cx={108} cy={54} rx={6.5} ry={9} fill="#20182B" />
      <circle cx={80} cy={50} r={2.4} fill="#FFFFFF" />
      <circle cx={106} cy={50} r={2.4} fill="#FFFFFF" />
      <circle cx={84} cy={58} r={1.4} fill="#FFFFFF" opacity={0.55} />
      <circle cx={110} cy={58} r={1.4} fill="#FFFFFF" opacity={0.55} />

      {/* hocico */}
      <ellipse cx={95} cy={70} rx={18} ry={12} fill="#FFF1CE" />
      <path d="M90 65 Q95 61 100 65 Q95 70 90 65 Z" fill="#8A4B22" />
      <path
        d="M95 70 L95 74 M95 74 Q88 80 84 74 M95 74 Q102 80 106 74"
        stroke="#8A4B22"
        strokeWidth={2.6}
        fill="none"
        strokeLinecap="round"
      />

      {/* bigotes y mejillas */}
      <path d="M70 68 L56 66 M70 73 L55 75 M120 68 L134 66 M120 73 L135 75" stroke="#B87322" strokeWidth={2} strokeLinecap="round" opacity={0.7} />
      <circle cx={70} cy={64} r={5.5} fill="#FF8A5B" opacity={0.45} />
      <circle cx={120} cy={64} r={5.5} fill="#FF8A5B" opacity={0.45} />

      {/* mechón */}
      <path d="M86 18 Q92 6 99 14 Q104 5 108 16" stroke="#B87322" strokeWidth={6} fill="none" strokeLinecap="round" />
    </svg>
  </div>
);

/* ------------------------------------------------------------------ */
/* Elefante — de frente                                               */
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
        <radialGradient id="eleGrad" cx="34%" cy="24%" r="84%">
          <stop offset="0%" stopColor="#E4ECF6" />
          <stop offset="55%" stopColor="#AFC2DA" />
          <stop offset="100%" stopColor="#7E94B0" />
        </radialGradient>
        <radialGradient id="eleOreja" cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#C6D4E4" />
          <stop offset="100%" stopColor="#8FA5C0" />
        </radialGradient>
      </defs>

      <ellipse cx={105} cy={150} rx={66} ry={9} fill="#1B2233" opacity={0.18} />

      {/* patas */}
      <rect x={54} y={106} width={24} height={44} rx={12} fill="#8DA2BC" />
      <rect x={84} y={112} width={24} height={40} rx={12} fill="#9FB3CB" />
      <rect x={114} y={112} width={24} height={40} rx={12} fill="#9FB3CB" />
      <rect x={144} y={106} width={24} height={44} rx={12} fill="#8DA2BC" />
      <ellipse cx={66} cy={149} rx={10} ry={5} fill="#E4ECF6" opacity={0.7} />
      <ellipse cx={96} cy={151} rx={10} ry={5} fill="#E4ECF6" opacity={0.7} />
      <ellipse cx={126} cy={151} rx={10} ry={5} fill="#E4ECF6" opacity={0.7} />
      <ellipse cx={156} cy={149} rx={10} ry={5} fill="#E4ECF6" opacity={0.7} />

      {/* cuerpo */}
      <ellipse cx={105} cy={106} rx={62} ry={34} fill="url(#eleGrad)" />

      {/* orejas */}
      <ellipse cx={54} cy={64} rx={30} ry={36} fill="url(#eleOreja)" />
      <ellipse cx={156} cy={64} rx={30} ry={36} fill="url(#eleOreja)" />
      <ellipse cx={58} cy={64} rx={18} ry={23} fill="#DCE6F2" opacity={0.55} />
      <ellipse cx={152} cy={64} rx={18} ry={23} fill="#DCE6F2" opacity={0.55} />

      {/* cabeza */}
      <ellipse cx={105} cy={62} rx={46} ry={44} fill="url(#eleGrad)" />
      <ellipse cx={88} cy={40} rx={20} ry={12} fill="#FFFFFF" opacity={0.22} transform="rotate(-20 88 40)" />

      {/* ojos */}
      <ellipse cx={90} cy={58} rx={6.5} ry={8.8} fill="#20182B" />
      <ellipse cx={120} cy={58} rx={6.5} ry={8.8} fill="#20182B" />
      <circle cx={88} cy={54} r={2.4} fill="#FFFFFF" />
      <circle cx={118} cy={54} r={2.4} fill="#FFFFFF" />
      <circle cx={92} cy={62} r={1.4} fill="#FFFFFF" opacity={0.5} />
      <circle cx={122} cy={62} r={1.4} fill="#FFFFFF" opacity={0.5} />

      {/* mejillas */}
      <circle cx={72} cy={74} r={6} fill="#FF8A5B" opacity={0.4} />
      <circle cx={138} cy={74} r={6} fill="#FF8A5B" opacity={0.4} />

      {/* colmillos */}
      <path d="M86 96 Q82 108 88 114" stroke="#FFF6E3" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M124 96 Q128 108 122 114" stroke="#FFF6E3" strokeWidth={8} fill="none" strokeLinecap="round" />

      {/* trompa */}
      <path
        d="M105 92 Q101 116 97 130 Q94 142 106 142 Q117 142 112 130"
        stroke="#A9BCD4"
        strokeWidth={26}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M104 96 Q101 116 98 128"
        stroke="#C6D4E4"
        strokeWidth={7}
        fill="none"
        strokeLinecap="round"
        opacity={0.75}
      />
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
          <stop offset="0%" stopColor="#9BE86A" />
          <stop offset="100%" stopColor="#2F8F46" />
        </linearGradient>
      </defs>

      <ellipse cx={90} cy={100} rx={64} ry={9} fill="#1C5E33" opacity={0.22} />

      {/* patas */}
      <rect x={42} y={82} width={22} height={22} rx={11} fill="#7AAE4F" />
      <rect x={114} y={82} width={22} height={22} rx={11} fill="#7AAE4F" />

      {/* rabito */}
      <path d="M24 84 Q12 86 18 92" stroke="#7AAE4F" strokeWidth={8} fill="none" strokeLinecap="round" />

      {/* caparazón */}
      <path d="M24 92 Q16 44 64 26 Q112 10 152 40 Q168 56 160 92 Z" fill="url(#caparazon)" />
      <path d="M64 26 Q112 12 150 40" stroke="#C9F7A6" strokeWidth={5} fill="none" opacity={0.7} />
      <path d="M60 62 L82 40 L104 62 L82 86 Z" fill="#2F8F46" opacity={0.5} />
      <path d="M108 58 L124 42 L140 58 L124 78 Z" fill="#2F8F46" opacity={0.38} />
      <path d="M42 78 L58 64 L74 80 L56 92 Z" fill="#2F8F46" opacity={0.3} />

      {/* cabeza grande y simpática */}
      <circle cx={158} cy={72} r={31} fill="#9BD36A" />
      <ellipse cx={154} cy={60} rx={11} ry={7} fill="#FFFFFF" opacity={0.28} />
      <ellipse cx={162} cy={68} rx={6.5} ry={9} fill="#20182B" />
      <circle cx={160} cy={64} r={2.5} fill="#FFFFFF" />
      <circle cx={164} cy={72} r={1.4} fill="#FFFFFF" opacity={0.5} />
      <path d="M160 82 Q167 88 174 82" stroke="#2F5D33" strokeWidth={3.2} fill="none" strokeLinecap="round" />
      <circle cx={146} cy={80} r={5} fill="#FF8A5B" opacity={0.5} />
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
      <ellipse cx={92} cy={124} rx={54} ry={8} fill="#2A2438" opacity={0.18} />

      {/* patas */}
      <rect x={48} y={96} width={18} height={30} rx={9} fill="#5B5470" />
      <rect x={106} y={96} width={18} height={30} rx={9} fill="#5B5470" />

      {/* lana */}
      <g fill="#FFFDF6">
        <circle cx={58} cy={76} r={34} />
        <circle cx={96} cy={66} r={38} />
        <circle cx={132} cy={82} r={30} />
        <circle cx={82} cy={98} r={33} />
        <circle cx={116} cy={102} r={24} />
        <circle cx={128} cy={52} r={20} />
      </g>
      <ellipse cx={86} cy={70} rx={26} ry={20} fill="#E8DFCE" opacity={0.35} />

      {/* orejas */}
      <ellipse cx={33} cy={68} rx={12} ry={8} fill="#4D4560" transform="rotate(-24 33 68)" />
      <ellipse cx={88} cy={64} rx={12} ry={8} fill="#4D4560" transform="rotate(24 88 64)" />

      {/* cara */}
      <circle cx={60} cy={78} r={27} fill="#4D4560" />
      <ellipse cx={52} cy={74} rx={5} ry={7} fill="#FFFFFF" />
      <ellipse cx={68} cy={74} rx={5} ry={7} fill="#FFFFFF" />
      <circle cx={52} cy={75} r={2.8} fill="#20182B" />
      <circle cx={68} cy={75} r={2.8} fill="#20182B" />
      <circle cx={51} cy={73} r={1} fill="#FFFFFF" />
      <circle cx={67} cy={73} r={1} fill="#FFFFFF" />
      <ellipse cx={60} cy={87} rx={7.5} ry={5} fill="#38324A" />
      <path d="M57 91 Q60 94 63 91" stroke="#FFF6E3" strokeWidth={2} fill="none" strokeLinecap="round" />
      <circle cx={43} cy={86} r={4.5} fill="#FFB3C1" opacity={0.65} />
      <circle cx={77} cy={86} r={4.5} fill="#FFB3C1" opacity={0.65} />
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
  const flap = 0.82 + 0.18 * Math.abs(Math.sin(frame / 8 + fase));
  return (
    <div
      style={{
        position: "absolute",
        left: x - 34 * s,
        top: y - 32 * s,
        width: 68 * s,
        height: 64 * s,
        zIndex: z,
        transform: `translate(${Math.sin(frame / 14 + fase) * 10}px, ${Math.cos(frame / 11 + fase) * 8}px) rotate(${Math.sin(frame / 9 + fase) * 9}deg)`,
      }}
    >
      <svg viewBox="0 0 68 64" width="100%" height="100%">
        <g transform={`scale(${flap} 1)`} style={{ transformOrigin: "34px 30px" }}>
          <ellipse cx={21} cy={21} rx={16} ry={14} fill={color} transform="rotate(-16 21 21)" />
          <ellipse cx={47} cy={21} rx={16} ry={14} fill={color} transform="rotate(16 47 21)" />
          <ellipse cx={23} cy={40} rx={11} ry={10} fill={color} opacity={0.85} />
          <ellipse cx={45} cy={40} rx={11} ry={10} fill={color} opacity={0.85} />
          <circle cx={21} cy={20} r={4} fill="#FFFFFF" opacity={0.35} />
          <circle cx={47} cy={20} r={4} fill="#FFFFFF" opacity={0.35} />
        </g>
        <ellipse cx={34} cy={31} rx={4} ry={15} fill="#5B3722" />
        <circle cx={34} cy={16} r={4.5} fill="#5B3722" />
        <path d="M32 13 Q26 4 21 6 M36 13 Q42 4 47 6" stroke="#5B3722" strokeWidth={2} fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
};
