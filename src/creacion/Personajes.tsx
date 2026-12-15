import React, { useId } from "react";
import { useCurrentFrame } from "remotion";

/* ------------------------------------------------------------------ */
/* Personaje redondo estilo "Board Kings" (sin orejas de conejo)       */
/* Cabeza enorme tipo haba, ojos negros grandes, cuerpo mínimo         */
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
  sombra?: boolean;
  accesorio?: "ninguno" | "gafas" | "gorra" | "sombrero" | "bigote" | "lazo";
  colorAccesorio?: string;
  brazosArriba?: number;
  bocaAbierta?: boolean;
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
  sombra = true,
  accesorio = "ninguno",
  colorAccesorio = "#2E2A33",
  brazosArriba = 0,
  bocaAbierta = false,
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const f = frame + fase * 53;

  const bob = Math.sin(f / 19) * 3;
  const tilt = Math.sin(f / 54 + fase) * 1.8;
  const swing = Math.sin(f / 16 + fase) * 6;
  const jump = saltar ? -Math.abs(Math.sin(f / 10)) * 26 : 0;

  const blinkCycle = (f + fase * 77) % 108;
  const blink = blinkCycle < 6 ? 0.08 : 1;

  const talk = hablando ? 0.35 + 0.65 * Math.abs(Math.sin(f / 4.2)) : 0;
  const eyeShift = mirar * 9;

  const esEva = tipo === "eva";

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
          <radialGradient id={`piel${uid}`} cx="33%" cy="20%" r="92%">
            <stop offset="0%" stopColor="#FFEBD6" />
            <stop offset="42%" stopColor={piel} />
            <stop offset="86%" stopColor="#E3A374" />
            <stop offset="100%" stopColor="#C9825C" />
          </radialGradient>
          <linearGradient id={`tela${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="46%" stopColor={tela} />
            <stop offset="100%" stopColor="#D8BC8E" />
          </linearGradient>
          <linearGradient id={`pelo${uid}`} x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor={pelo} />
            <stop offset="72%" stopColor="#5A3419" />
            <stop offset="100%" stopColor="#43240F" />
          </linearGradient>
          <linearGradient id={`piel${uid}luz`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`sombra${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(16,18,40,0.38)" />
            <stop offset="100%" stopColor="rgba(16,18,40,0)" />
          </radialGradient>
        </defs>

        {/* sombra en el suelo */}
        {sombra ? (
          <ellipse cx={160} cy={404} rx={94} ry={16} fill={`url(#sombra${uid})`} />
        ) : null}

        <g transform={`translate(0 ${bob + jump})`}>
          {/* pelo largo detrás (Eva) */}
          {esEva ? (
            <>
              <ellipse cx={160} cy={204} rx={128} ry={154} fill={`url(#pelo${uid})`} />
              <path d="M34 156 Q18 258 32 338 Q38 356 58 352 Q74 348 70 328 Q56 252 60 168 Z" fill={pelo} />
              <path d="M286 156 Q302 258 288 338 Q282 356 262 352 Q246 348 250 328 Q264 252 260 168 Z" fill={pelo} />
            </>
          ) : null}

          {/* piernas cortas y zapatos */}
          <rect x={127} y={306} width={32} height={58} rx={16} fill={piel} />
          <rect x={161} y={306} width={32} height={58} rx={16} fill={piel} />
          <ellipse cx={140} cy={382} rx={30} ry={17} fill="#6E4429" />
          <ellipse cx={140} cy={375} rx={23} ry={10} fill="#9A6240" />
          <ellipse cx={180} cy={382} rx={30} ry={17} fill="#6E4429" />
          <ellipse cx={180} cy={375} rx={23} ry={10} fill="#9A6240" />

          {/* sombra de la cabeza sobre el cuerpo */}
          <ellipse cx={160} cy={268} rx={72} ry={14} fill="#6B3A1E" opacity={0.16} />

          {/* torso: túnica acampanada */}
          <path d="M99 258 Q160 240 221 258 L233 342 Q160 361 87 342 Z" fill={`url(#tela${uid})`} />
          <path
            d="M87 342 Q160 361 233 342 L231 352 Q160 371 89 352 Z"
            fill="#C49A62"
            opacity={0.4}
          />

          {/* mangas */}
          <ellipse cx={104} cy={276} rx={20} ry={18} fill={tela} />
          <ellipse cx={216} cy={276} rx={20} ry={18} fill={tela} />

          {/* cuello de la túnica */}
          <path
            d="M134 256 Q160 278 186 256"
            fill="none"
            stroke="#C9A26B"
            strokeWidth={5.5}
            strokeLinecap="round"
            opacity={0.85}
          />

          {/* fajín */}
          <rect x={95} y={316} width={130} height={15} rx={7.5} fill="#C98A4B" />
          <circle cx={160} cy={323} r={7} fill="#FFD34D" />
          <circle cx={160} cy={323} r={3.2} fill="#E8A93B" />

          {/* orejas humanas redondas (nunca de conejo) */}
          <circle cx={44} cy={170} r={18} fill={piel} />
          <circle cx={276} cy={170} r={18} fill={piel} />
          <circle cx={46} cy={170} r={9} fill="#DE9668" opacity={0.5} />
          <circle cx={274} cy={170} r={9} fill="#DE9668" opacity={0.5} />

          {/* cabeza tipo haba */}
          <g transform={`rotate(${tilt} 160 250)`}>
            <path
              d="M56 122 C56 60 104 26 160 26 C216 26 264 60 264 122 C264 196 220 266 160 266 C100 266 56 196 56 122 Z"
              fill={`url(#piel${uid})`}
            />

            {/* luz de borde */}
            <path
              d="M70 100 C82 56 116 32 156 30"
              stroke="#FFF7E2"
              strokeWidth={9}
              fill="none"
              strokeLinecap="round"
              opacity={0.45}
            />
            <path
              d="M258 132 C252 194 220 244 176 260"
              stroke="#FFD9A8"
              strokeWidth={8}
              fill="none"
              strokeLinecap="round"
              opacity={0.26}
            />
            <ellipse
              cx={116}
              cy={92}
              rx={34}
              ry={19}
              fill="#FFFFFF"
              opacity={0.18}
              transform="rotate(-22 116 92)"
            />

            {/* pelo */}
            {esEva ? (
              <path
                d="M48 140 C42 64 96 22 160 22 C224 22 278 64 272 140 C260 104 236 86 206 98 C188 105 174 90 154 94 C126 100 104 116 92 152 C84 168 56 162 48 140 Z"
                fill={`url(#pelo${uid})`}
              />
            ) : (
              <path
                d="M50 142 C44 66 98 24 160 24 C222 24 276 66 270 142 C256 106 230 88 200 98 C182 104 170 90 148 94 C120 100 102 116 90 154 C82 170 56 162 50 142 Z"
                fill={`url(#pelo${uid})`}
              />
            )}

            {/* mechones laterales de Eva */}
            {esEva ? (
              <>
                <path d="M52 118 Q38 200 48 292 Q52 308 66 304 Q76 300 72 286 Q62 210 70 126 Z" fill={pelo} />
                <path d="M268 118 Q282 200 272 292 Q268 308 254 304 Q244 300 248 286 Q258 210 250 126 Z" fill={pelo} />
              </>
            ) : null}

            {/* mejillas */}
            <ellipse cx={80} cy={202} rx={23} ry={12} fill="#FF7E9D" opacity={0.3} />
            <ellipse cx={240} cy={202} rx={23} ry={12} fill="#FF7E9D" opacity={0.3} />

            {/* ojos negros grandes, sin nariz */}
            <g transform={`translate(${eyeShift} 0)`}>
              <g transform={`translate(118 168) scale(1 ${blink})`}>
                <ellipse cx={0} cy={0} rx={26} ry={36} fill="#191423" />
                <circle cx={-7} cy={-11} r={5.6} fill="#FFFFFF" opacity={0.92} />
                <circle cx={8} cy={13} r={2.4} fill="#FFFFFF" opacity={0.35} />
              </g>
              <g transform={`translate(202 168) scale(1 ${blink})`}>
                <ellipse cx={0} cy={0} rx={26} ry={36} fill="#191423" />
                <circle cx={-7} cy={-11} r={5.6} fill="#FFFFFF" opacity={0.92} />
                <circle cx={8} cy={13} r={2.4} fill="#FFFFFF" opacity={0.35} />
              </g>
            </g>

            {/* cejas */}
            <path
              d={triste ? "M92 120 Q110 108 132 118" : "M94 122 Q112 110 132 118"}
              stroke="#5B3722"
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
              opacity={0.5}
            />
            <path
              d={triste ? "M188 118 Q210 108 228 120" : "M188 118 Q208 110 226 122"}
              stroke="#5B3722"
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
              opacity={0.5}
            />

            {/* boca pequeña */}
            {bocaAbierta && !hablando ? (
              <g>
                <ellipse cx={160} cy={219} rx={12} ry={13} fill="#4A2318" />
                <ellipse cx={160} cy={225} rx={8} ry={6} fill="#E9718B" opacity={0.9} />
              </g>
            ) : hablando ? (
              <ellipse cx={160} cy={218} rx={14} ry={4 + 9 * talk} fill="#4A2318" />
            ) : triste ? (
              <path
                d="M147 224 Q160 214 173 224"
                stroke="#4A2318"
                strokeWidth={5}
                fill="none"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M146 216 Q160 229 174 216"
                stroke="#4A2318"
                strokeWidth={5.5}
                fill="none"
                strokeLinecap="round"
              />
            )}

            {/* flor en el pelo (Eva) */}
            {esEva ? (
              <g transform="translate(252 78)">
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
            {/* accesorios estilo NPC */}
            {accesorio === "gafas" ? (
              <g stroke={colorAccesorio} strokeWidth={7} fill="none" strokeLinecap="round">
                <circle cx={118} cy={168} r={41} />
                <circle cx={202} cy={168} r={41} />
                <path d="M159 168 Q160 162 161 168" />
                <path d="M77 162 Q62 156 46 168" />
                <path d="M243 162 Q258 156 274 168" />
                <path d="M96 190 Q118 200 142 190" strokeWidth={4} opacity={0.35} />
                <path d="M178 190 Q202 200 224 190" strokeWidth={4} opacity={0.35} />
              </g>
            ) : null}

            {accesorio === "bigote" ? (
              <g fill={colorAccesorio}>
                <ellipse cx={143} cy={205} rx={19} ry={9} transform="rotate(-14 143 205)" />
                <ellipse cx={177} cy={205} rx={19} ry={9} transform="rotate(14 177 205)" />
              </g>
            ) : null}

            {accesorio === "gorra" ? (
              <g>
                <path d="M58 98 C58 42 104 10 160 10 C216 10 262 42 262 98 Z" fill={colorAccesorio} />
                <path
                  d="M58 98 C58 42 104 10 160 10 C216 10 262 42 262 98"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={6}
                  opacity={0.22}
                />
                <ellipse cx={160} cy={96} rx={126} ry={15} fill={colorAccesorio} />
                <ellipse cx={160} cy={92} rx={126} ry={15} fill="#FFFFFF" opacity={0.12} />
                <circle cx={160} cy={12} r={8} fill="#FFFFFF" opacity={0.3} />
              </g>
            ) : null}

            {accesorio === "sombrero" ? (
              <g>
                <rect x={96} y={-78} width={128} height={132} rx={14} fill={colorAccesorio} />
                <rect x={96} y={12} width={128} height={28} fill="#FF6B6B" />
                <rect x={96} y={-78} width={128} height={26} rx={13} fill="#FFFFFF" opacity={0.16} />
                <ellipse cx={160} cy={64} rx={126} ry={23} fill={colorAccesorio} />
                <ellipse cx={160} cy={60} rx={126} ry={23} fill="#FFFFFF" opacity={0.12} />
              </g>
            ) : null}

            {accesorio === "lazo" ? (
              <g transform="translate(240 92)">
                <path d="M0 0 L-30 -18 L-30 18 Z" fill={colorAccesorio} />
                <path d="M0 0 L30 -18 L30 18 Z" fill={colorAccesorio} />
                <circle r={9} fill="#FFFFFF" opacity={0.55} />
              </g>
            ) : null}
          </g>

          {/* brazos con manoplas, delante del cuerpo */}
          <g
            transform={`translate(${saludo ? 92 : 96} ${274 - 10 * brazosArriba}) rotate(${
              saludo ? -108 : (21 + swing) * (1 - brazosArriba) + 115 * brazosArriba
            } 0 0)`}
          >
            <rect x={-14} y={-8} width={28} height={64} rx={14} fill={piel} />
            <circle cx={0} cy={68} r={17} fill={piel} />
            <circle cx={-10} cy={60} r={8} fill={piel} />
            <circle cx={-6} cy={62} r={4.5} fill="#FFFFFF" opacity={0.18} />
          </g>
          <g
            transform={`translate(224 ${274 - 10 * brazosArriba}) rotate(${
              (-21 - swing) * (1 - brazosArriba) - 115 * brazosArriba
            } 0 0)`}
          >
            <rect x={-14} y={-8} width={28} height={64} rx={14} fill={piel} />
            <circle cx={0} cy={68} r={17} fill={piel} />
            <circle cx={10} cy={60} r={8} fill={piel} />
            <circle cx={-6} cy={62} r={4.5} fill="#FFFFFF" opacity={0.18} />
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
