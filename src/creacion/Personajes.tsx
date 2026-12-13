import React, { useId } from "react";
import { useCurrentFrame } from "remotion";
import { C } from "./theme";

/* ------------------------------------------------------------------ */
/* Personaje redondo estilo "Board Kings" (sin orejas)                 */
/* ------------------------------------------------------------------ */

export type PersonajeProps = {
  x: number;
  y: number;
  scale?: number;
  tipo?: "adam" | "eva" | "nino";
  piel?: string;
  tela?: string;
  pelo?: string;
  hablando?: boolean;
  saludo?: boolean;
  saltar?: boolean;
  mirar?: -1 | 0 | 1;
  fase?: number;
  opacidad?: number;
  triste?: boolean;
};

export const Personaje: React.FC<PersonajeProps> = ({
  x,
  y,
  scale = 1,
  tipo = "adam",
  piel = "#F6C39B",
  tela = "#FFF1CE",
  pelo = "#7A4A2B",
  hablando = false,
  saludo = false,
  saltar = false,
  mirar = 0,
  fase = 0,
  opacidad = 1,
  triste = false,
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const f = frame + fase * 53;

  const bob = Math.sin(f / 17) * 3.5;
  const tilt = Math.sin(f / 46 + fase) * 2.6;
  const swing = Math.sin(f / 14 + fase) * 8;
  const jump = saltar ? -Math.abs(Math.sin(f / 10)) * 26 : 0;

  const blinkCycle = (f + fase * 77) % 104;
  const blink = blinkCycle < 6 ? 0.12 : 1;

  const talk = hablando
    ? 0.4 + 0.6 * Math.abs(Math.sin(f / 4.2))
    : 0;
  const eyeShift = mirar * 7;

  const esEva = tipo === "eva";
  const bodyW = esEva ? 78 : 84;

  return (
    <div
      style={{
        position: "absolute",
        left: x - 160 * scale,
        top: y - 420 * scale,
        width: 320 * scale,
        height: 420 * scale,
        opacity: opacidad,
        zIndex: 20,
      }}
    >
      <svg viewBox="0 0 320 420" width="100%" height="100%" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id={`piel${uid}`} cx="34%" cy="24%" r="86%">
            <stop offset="0%" stopColor="#FFE3C6" />
            <stop offset="42%" stopColor={piel} />
            <stop offset="100%" stopColor="#DFA074" />
          </radialGradient>
          <radialGradient id={`tela${uid}`} cx="34%" cy="22%" r="90%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor={tela} />
            <stop offset="100%" stopColor="#E3C79A" />
          </radialGradient>
          <radialGradient id={`sombra${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(20,20,40,0.30)" />
            <stop offset="100%" stopColor="rgba(20,20,40,0)" />
          </radialGradient>
        </defs>

        {/* sombra en el suelo */}
        <ellipse cx={160} cy={406} rx={92} ry={20} fill={`url(#sombra${uid})`} />

        <g transform={`translate(0 ${bob + jump})`}>
          {/* piernas */}
          <rect x={121} y={312} width={30} height={72} rx={15} fill={piel} />
          <rect x={169} y={312} width={30} height={72} rx={15} fill={piel} />
          <ellipse cx={136} cy={389} rx={25} ry={14} fill="#E7A877" />
          <ellipse cx={184} cy={389} rx={25} ry={14} fill="#E7A877" />

          {/* pelo largo detrás (Eva) */}
          {esEva ? (
            <>
              <ellipse cx={160} cy={196} rx={122} ry={150} fill={pelo} />
              <rect x={44} y={186} width={44} height={150} rx={22} fill={pelo} />
              <rect x={232} y={186} width={44} height={150} rx={22} fill={pelo} />
            </>
          ) : null}

          {/* cuerpo / túnica */}
          <ellipse cx={160} cy={286} rx={bodyW} ry={78} fill={`url(#tela${uid})`} />
          <path
            d="M132 246 Q160 274 188 246"
            fill="none"
            stroke="#C79A5B"
            strokeWidth={5}
            strokeLinecap="round"
            opacity={0.8}
          />
          {tipo !== "nino" ? (
            <rect x={104} y={300} width={112} height={16} rx={8} fill="#C98A4B" opacity={0.55} />
          ) : null}

          {/* brazos */}
          <g
            transform={`translate(92 262) rotate(${14 + swing} 0 0)`}
            style={{ transformOrigin: "0px 0px" }}
          >
            <rect x={-11} y={-6} width={22} height={84} rx={11} fill={piel} />
            <circle cx={0} cy={82} r={13} fill={piel} />
          </g>
          <g
            transform={`translate(228 262) rotate(${saludo ? -152 : -14 - swing} 0 0)`}
            style={{ transformOrigin: "0px 0px" }}
          >
            <rect x={-11} y={-6} width={22} height={84} rx={11} fill={piel} />
            <circle cx={0} cy={82} r={13} fill={piel} />
          </g>

          {/* cabeza */}
          <g transform={`rotate(${tilt} 160 260)`}>
            <circle cx={160} cy={166} r={100} fill={`url(#piel${uid})`} />

            {/* pelo corto / flequillo */}
            {esEva ? (
              <path
                d="M62 150 C58 82 104 40 160 40 C216 40 262 82 258 150 C246 118 222 104 196 116 C182 124 168 112 150 116 C126 122 108 132 96 152 C88 166 74 164 62 150 Z"
                fill={pelo}
              />
            ) : (
              <path
                d="M62 152 C58 88 104 44 160 44 C216 44 262 88 258 152 C246 116 218 96 194 108 C176 118 160 100 138 110 C114 120 98 134 88 154 C82 166 70 164 62 152 Z"
                fill={pelo}
              />
            )}

            {/* brillo de la cabeza */}
            <ellipse cx={124} cy={112} rx={38} ry={23} fill="#FFFFFF" opacity={0.28} transform="rotate(-24 124 112)" />

            {/* mejillas */}
            <ellipse cx={104} cy={194} rx={22} ry={12} fill="#FF7E9D" opacity={0.42} />
            <ellipse cx={216} cy={194} rx={22} ry={12} fill="#FF7E9D" opacity={0.42} />

            {/* ojos */}
            <g transform={`translate(${eyeShift} 0)`}>
              <g transform={`translate(120 160) scale(1 ${blink})`}>
                <ellipse cx={0} cy={0} rx={18} ry={25} fill="#171326" />
                <circle cx={-6} cy={-9} r={5.2} fill="#FFFFFF" opacity={0.92} />
                <circle cx={7} cy={9} r={2.4} fill="#FFFFFF" opacity={0.5} />
              </g>
              <g transform={`translate(200 160) scale(1 ${blink})`}>
                <ellipse cx={0} cy={0} rx={18} ry={25} fill="#171326" />
                <circle cx={-6} cy={-9} r={5.2} fill="#FFFFFF" opacity={0.92} />
                <circle cx={7} cy={9} r={2.4} fill="#FFFFFF" opacity={0.5} />
              </g>
            </g>

            {/* cejas */}
            <path
              d={triste ? "M104 122 Q120 112 138 120" : "M104 124 Q120 112 138 122"}
              stroke="#5B3722"
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
              opacity={0.7}
            />
            <path
              d={triste ? "M182 120 Q200 112 216 122" : "M182 122 Q200 112 216 124"}
              stroke="#5B3722"
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
              opacity={0.7}
            />

            {/* boca */}
            {hablando ? (
              <ellipse cx={160} cy={208} rx={14} ry={5 + 9 * talk} fill="#4A2318" />
            ) : triste ? (
              <path
                d="M146 214 Q160 204 174 214"
                stroke="#4A2318"
                strokeWidth={5}
                fill="none"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M144 205 Q160 220 176 205"
                stroke="#4A2318"
                strokeWidth={5.5}
                fill="none"
                strokeLinecap="round"
              />
            )}

            {/* flor en el pelo (Eva) */}
            {esEva ? (
              <g transform="translate(238 92)">
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse
                    key={a}
                    cx={0}
                    cy={-13}
                    rx={8}
                    ry={12}
                    fill="#FF8FB1"
                    transform={`rotate(${a})`}
                  />
                ))}
                <circle cx={0} cy={0} r={7} fill="#FFD34D" />
              </g>
            ) : null}
          </g>
        </g>
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Presencia de Dios: orbe de luz (sin rostro)                         */
/* ------------------------------------------------------------------ */

export const OrbeDios: React.FC<{
  x: number;
  y: number;
  r?: number;
  t: number;
  intensity?: number;
  z?: number;
}> = ({ x, y, r = 70, t, intensity = 1, z = 12 }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const pulse = 0.94 + 0.06 * Math.sin(t * 1.7);
  const rot = t * 7;
  return (
    <div
      style={{
        position: "absolute",
        left: x - r * 2.6,
        top: y - r * 2.6,
        width: r * 5.2,
        height: r * 5.2,
        opacity: intensity,
        zIndex: z,
        pointerEvents: "none",
      }}
    >
      <svg viewBox="0 0 400 400" width="100%" height="100%">
        <defs>
          <radialGradient id={`orbe${uid}`} cx="40%" cy="34%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="42%" stopColor="#FFF6CE" />
            <stop offset="76%" stopColor="#FFD34D" />
            <stop offset="100%" stopColor="#FF9D00" />
          </radialGradient>
          <radialGradient id={`halo${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#FFE082" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFD36E" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`rayo${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF6D0" stopOpacity="0" />
            <stop offset="48%" stopColor="#FFF6D0" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#FFF6D0" stopOpacity="0" />
          </linearGradient>
        </defs>

        <circle cx={200} cy={200} r={198} fill={`url(#halo${uid})`} opacity={0.95 * intensity} />

        {/* columna de luz suave */}
        <rect x={182} y={0} width={36} height={400} fill={`url(#rayo${uid})`} opacity={0.55} />
        <rect x={166} y={0} width={68} height={400} fill={`url(#rayo${uid})`} opacity={0.25} />

        {/* anillos orbitales */}
        <g transform={`rotate(${rot * 0.5} 200 200)`} opacity={0.6}>
          <ellipse
            cx={200}
            cy={200}
            rx={146 * pulse}
            ry={42 * pulse}
            fill="none"
            stroke="#FFF3C4"
            strokeWidth={2.2}
            opacity={0.42}
            transform="rotate(-18 200 200)"
          />
          <ellipse
            cx={200}
            cy={200}
            rx={146 * pulse}
            ry={42 * pulse}
            fill="none"
            stroke="#FFE082"
            strokeWidth={1.8}
            opacity={0.26}
            transform="rotate(34 200 200)"
          />
        </g>

        <circle cx={200} cy={200} r={112 * pulse} fill="none" stroke="#FFF6D0" strokeWidth={1.6} opacity={0.28} />
        <circle cx={200} cy={200} r={86 * pulse} fill="#FFF6D0" opacity={0.16} />
        <circle cx={200} cy={200} r={54 * pulse} fill={`url(#orbe${uid})`} />
        <ellipse cx={184} cy={182} rx={17} ry={12} fill="#FFFFFF" opacity={0.85} />

        {/* motas alrededor */}
        {new Array(12).fill(0).map((_, i) => {
          const a = (i / 12) * Math.PI * 2 + t * 0.35;
          const rr = 104 + Math.sin(t * 1.2 + i) * 18;
          return (
            <circle
              key={i}
              cx={200 + Math.cos(a) * rr}
              cy={200 + Math.sin(a) * rr * 0.9}
              r={2.2 + (i % 3) * 0.9}
              fill="#FFF3C4"
              opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))}
            />
          );
        })}
      </svg>
    </div>
  );
};
