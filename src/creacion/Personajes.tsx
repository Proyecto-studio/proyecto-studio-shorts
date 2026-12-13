import React, { useId } from "react";
import { useCurrentFrame } from "remotion";

/* ------------------------------------------------------------------ */
/* Personaje redondo estilo "Board Kings" (sin orejas de conejo)       */
/* Cabeza enorme, torso pequeño, brazos con manoplas y piernas cortas  */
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

  const bob = Math.sin(f / 18) * 3;
  const tilt = Math.sin(f / 52 + fase) * 2;
  const swing = Math.sin(f / 15 + fase) * 7;
  const jump = saltar ? -Math.abs(Math.sin(f / 10)) * 26 : 0;

  const blinkCycle = (f + fase * 77) % 108;
  const blink = blinkCycle < 6 ? 0.1 : 1;

  const talk = hablando ? 0.4 + 0.6 * Math.abs(Math.sin(f / 4.2)) : 0;
  const eyeShift = mirar * 8;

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
          <radialGradient id={`piel${uid}`} cx="34%" cy="22%" r="88%">
            <stop offset="0%" stopColor="#FFE8CE" />
            <stop offset="46%" stopColor={piel} />
            <stop offset="100%" stopColor="#D8966A" />
          </radialGradient>
          <linearGradient id={`tela${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="42%" stopColor={tela} />
            <stop offset="100%" stopColor="#D9BE92" />
          </linearGradient>
          <linearGradient id={`pelo${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={pelo} />
            <stop offset="100%" stopColor="#4E2C18" />
          </linearGradient>
          <radialGradient id={`sombra${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(20,20,40,0.32)" />
            <stop offset="100%" stopColor="rgba(20,20,40,0)" />
          </radialGradient>
        </defs>

        {/* sombra en el suelo */}
        <ellipse cx={160} cy={402} rx={88} ry={16} fill={`url(#sombra${uid})`} />

        <g transform={`translate(0 ${bob + jump})`}>
          {/* piernas cortas y zapatos */}
          <rect x={127} y={312} width={30} height={54} rx={15} fill={piel} />
          <rect x={163} y={312} width={30} height={54} rx={15} fill={piel} />
          <ellipse cx={139} cy={374} rx={26} ry={17} fill="#7C5136" />
          <ellipse cx={139} cy={368} rx={19} ry={9} fill="#96633F" />
          <ellipse cx={181} cy={374} rx={26} ry={17} fill="#7C5136" />
          <ellipse cx={181} cy={368} rx={19} ry={9} fill="#96633F" />

          {/* pelo largo detrás (Eva) */}
          {esEva ? (
            <>
              <ellipse cx={160} cy={204} rx={130} ry={158} fill={`url(#pelo${uid})`} />
              <rect x={26} y={150} width={42} height={190} rx={21} fill={pelo} />
              <rect x={252} y={150} width={42} height={190} rx={21} fill={pelo} />
            </>
          ) : null}

          {/* torso: túnica acampanada */}
          <path
            d="M105 258 Q160 240 215 258 L227 338 Q160 357 93 338 Z"
            fill={`url(#tela${uid})`}
          />
          <path
            d="M93 338 Q160 357 227 338 L225 348 Q160 367 95 348 Z"
            fill="#C9A26B"
            opacity={0.45}
          />

          {/* mangas */}
          <ellipse cx={110} cy={272} rx={19} ry={17} fill={tela} />
          <ellipse cx={210} cy={272} rx={19} ry={17} fill={tela} />

          {/* cuello de la túnica */}
          <path
            d="M135 256 Q160 277 185 256"
            fill="none"
            stroke="#C9A26B"
            strokeWidth={5.5}
            strokeLinecap="round"
            opacity={0.9}
          />

          {/* fajín */}
          <rect x={99} y={317} width={122} height={14} rx={7} fill="#C98A4B" />
          <circle cx={160} cy={324} r={6.5} fill="#FFD34D" />
          <circle cx={160} cy={324} r={3} fill="#E8A93B" />

          {/* cabeza */}
          <g transform={`rotate(${tilt} 160 250)`}>
            {/* orejas (humanas, redondas) */}
            <circle cx={52} cy={166} r={18} fill={piel} />
            <circle cx={268} cy={166} r={18} fill={piel} />
            <circle cx={54} cy={166} r={9} fill="#E09B70" opacity={0.55} />
            <circle cx={266} cy={166} r={9} fill="#E09B70" opacity={0.55} />

            {/* cara */}
            <ellipse cx={160} cy={152} rx={112} ry={107} fill={`url(#piel${uid})`} />

            {/* brillo de la cabeza */}
            <ellipse
              cx={116}
              cy={98}
              rx={36}
              ry={21}
              fill="#FFFFFF"
              opacity={0.26}
              transform="rotate(-22 116 98)"
            />

            {/* pelo */}
            {esEva ? (
              <path
                d="M47 150 C43 74 96 30 160 30 C224 30 277 74 273 150 C262 112 238 92 208 104 C190 112 178 96 158 100 C130 106 108 120 96 158 C88 174 58 172 47 150 Z"
                fill={`url(#pelo${uid})`}
              />
            ) : (
              <path
                d="M49 152 C45 78 98 32 160 32 C222 32 275 78 271 152 C258 112 232 92 202 102 C184 108 172 94 150 98 C122 104 104 118 92 156 C84 172 58 172 49 152 Z"
                fill={`url(#pelo${uid})`}
              />
            )}

            {/* mechones laterales de Eva, delante de las orejas */}
            {esEva ? (
              <>
                <path d="M48 132 Q36 214 54 300 Q68 304 76 292 Q60 214 68 136 Z" fill={pelo} />
                <path d="M272 132 Q284 214 266 300 Q252 304 244 292 Q260 214 252 136 Z" fill={pelo} />
              </>
            ) : null}

            {/* mejillas */}
            <ellipse cx={100} cy={186} rx={23} ry={12} fill="#FF7E9D" opacity={0.34} />
            <ellipse cx={220} cy={186} rx={23} ry={12} fill="#FF7E9D" opacity={0.34} />

            {/* ojos negros grandes */}
            <g transform={`translate(${eyeShift} 0)`}>
              <g transform={`translate(122 156) scale(1 ${blink})`}>
                <ellipse cx={0} cy={0} rx={17.5} ry={26} fill="#221A33" />
                <circle cx={-5.5} cy={-9} r={5.4} fill="#FFFFFF" opacity={0.95} />
                <circle cx={6.5} cy={9} r={2.5} fill="#FFFFFF" opacity={0.5} />
              </g>
              <g transform={`translate(198 156) scale(1 ${blink})`}>
                <ellipse cx={0} cy={0} rx={17.5} ry={26} fill="#221A33" />
                <circle cx={-5.5} cy={-9} r={5.4} fill="#FFFFFF" opacity={0.95} />
                <circle cx={6.5} cy={9} r={2.5} fill="#FFFFFF" opacity={0.5} />
              </g>
            </g>

            {/* cejas */}
            <path
              d={triste ? "M106 120 Q122 110 140 118" : "M106 122 Q122 110 140 119"}
              stroke="#5B3722"
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
              opacity={0.65}
            />
            <path
              d={triste ? "M180 118 Q198 110 214 120" : "M180 119 Q198 110 214 122"}
              stroke="#5B3722"
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
              opacity={0.65}
            />

            {/* naricita */}
            <ellipse cx={160} cy={181} rx={7.5} ry={5.5} fill="#E0A47A" opacity={0.85} />

            {/* boca */}
            {hablando ? (
              <ellipse cx={160} cy={202} rx={13} ry={4 + 9 * talk} fill="#4A2318" />
            ) : triste ? (
              <path
                d="M147 208 Q160 198 173 208"
                stroke="#4A2318"
                strokeWidth={5}
                fill="none"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M145 199 Q160 214 175 199"
                stroke="#4A2318"
                strokeWidth={5.5}
                fill="none"
                strokeLinecap="round"
              />
            )}

            {/* flor en el pelo (Eva) */}
            {esEva ? (
              <g transform="translate(252 82)">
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

          {/* brazos con manoplas (delante del cuerpo) */}
          <g transform={`translate(${saludo ? 96 : 108} 270) rotate(${saludo ? -96 : 16 + swing} 0 0)`}>
            <rect x={-12} y={-4} width={24} height={66} rx={12} fill={piel} />
            <circle cx={0} cy={70} r={15} fill={piel} />
            <circle cx={-4} cy={66} r={4} fill="#FFFFFF" opacity={0.18} />
          </g>
          <g transform={`translate(212 270) rotate(${-16 - swing} 0 0)`}>
            <rect x={-12} y={-4} width={24} height={66} rx={12} fill={piel} />
            <circle cx={0} cy={70} r={15} fill={piel} />
            <circle cx={-4} cy={66} r={4} fill="#FFFFFF" opacity={0.18} />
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
