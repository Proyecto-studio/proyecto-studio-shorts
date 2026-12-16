import React from "react";
import { useId } from "react";

/* ------------------------------------------------------------------ */
/* NPCs estilo Board Kings                                             */
/* Cabeza enorme en forma de huevo, ojo negro gigante, cuerpo diminuto */
/* y accesorios: sombrero de copa, corona, sombrero vaquero, gorra.    */
/* ------------------------------------------------------------------ */

export type NpcTipo = "caballero" | "rey" | "vaquera" | "arbitro";

type Paleta = {
  piel: string;
  pielSombra: string;
  traje: string;
  traje2: string;
  pelo: string;
  detalle: string;
};

const PALETAS: Record<NpcTipo, Paleta> = {
  caballero: {
    piel: "#E8B27A",
    pielSombra: "#C98A54",
    traje: "#241F33",
    traje2: "#3A3350",
    pelo: "#6B4A2E",
    detalle: "#FF4F9A",
  },
  rey: {
    piel: "#9A6640",
    pielSombra: "#7A4A2B",
    traje: "#8E2246",
    traje2: "#B8325C",
    pelo: "#3A2418",
    detalle: "#FFC53D",
  },
  vaquera: {
    piel: "#F6C39B",
    pielSombra: "#D9976A",
    traje: "#E8455F",
    traje2: "#FF6B84",
    pelo: "#FFD98A",
    detalle: "#FF9CC0",
  },
  arbitro: {
    piel: "#C98A5B",
    pielSombra: "#A56B42",
    traje: "#1E2233",
    traje2: "#FFFFFF",
    pelo: "#2E2A33",
    detalle: "#54C8FF",
  },
};

export const Npc: React.FC<{
  x: number;
  y: number;
  s?: number;
  tipo: NpcTipo;
  frame: number;
  fase?: number;
  brazos?: number; // 0 = brazos abajo, 1 = brazos arriba
  boca?: boolean;
  guino?: boolean;
}> = ({ x, y, s = 1, tipo, frame, fase = 0, brazos = 0, boca = false, guino = false }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const p = PALETAS[tipo];

  // parpadeo desfasado
  const blink = (frame + fase * 97) % 104 < 5 ? 0.08 : 1;

  // manos: de la cadera a arriba
  const hxL = 88 + (28 - 88) * brazos;
  const hyL = 342 + (304 - 342) * brazos;
  const hxR = 232 + (292 - 232) * brazos;
  const hyR = 342 + (304 - 342) * brazos;

  const cabeza = (
    <>
      {/* orejas redondas (de oso, nunca de conejo) */}
      <circle cx={76} cy={86} r={27} fill={p.pielSombra} />
      <circle cx={244} cy={86} r={27} fill={p.pielSombra} />
      <circle cx={76} cy={86} r={17} fill={p.piel} opacity={0.75} />
      <circle cx={244} cy={86} r={17} fill={p.piel} opacity={0.75} />

      {/* cabeza huevo */}
      <path
        d="M58 134 C58 62 104 24 160 24 C216 24 262 62 262 134 C262 220 216 302 160 302 C104 302 58 220 58 134 Z"
        fill={`url(#piel${uid})`}
      />
      <path
        d="M74 108 C84 62 118 36 156 32"
        stroke="#FFF6E4"
        strokeWidth={9}
        fill="none"
        strokeLinecap="round"
        opacity={0.35}
      />

      {/* pelo / calva según el tipo */}
      {tipo === "vaquera" ? (
        <>
          <path
            d="M56 140 C48 66 100 22 160 22 C220 22 272 66 264 140 C252 100 228 82 196 94 C178 100 168 88 148 92 C118 98 100 114 90 150 C82 166 58 162 56 140 Z"
            fill={`url(#pelo${uid})`}
          />
          <path d="M48 130 Q34 236 46 320 Q54 336 70 330 Q80 324 74 306 Q64 230 70 140 Z" fill={p.pelo} />
          <path d="M272 130 Q286 236 274 320 Q266 336 250 330 Q240 324 246 306 Q256 230 250 140 Z" fill={p.pelo} />
        </>
      ) : null}

      {tipo === "rey" ? (
        <path
          d="M62 148 C56 78 102 30 160 30 C218 30 264 78 258 148 C246 108 222 92 192 102 C176 108 166 96 148 100 C120 106 102 122 92 156 C84 172 64 168 62 148 Z"
          fill={p.pelo}
        />
      ) : null}

      {/* mejillas */}
      <ellipse cx={92} cy={222} rx={24} ry={12} fill="#FF7E9D" opacity={0.26} />
      <ellipse cx={228} cy={222} rx={24} ry={12} fill="#FF7E9D" opacity={0.26} />

      {/* ojos gigantes */}
      {guino && tipo === "caballero" ? (
        <>
          <ellipse cx={114} cy={184} rx={29} ry={39} fill="#16121E" />
          <circle cx={105} cy={171} r={6} fill="#FFFFFF" opacity={0.92} />
          <path
            d="M182 186 Q206 168 230 184"
            stroke="#16121E"
            strokeWidth={10}
            fill="none"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <g transform={`translate(114 184) scale(1 ${blink})`}>
            <ellipse cx={0} cy={0} rx={29} ry={39} fill="#16121E" />
            <circle cx={-8} cy={-12} r={6} fill="#FFFFFF" opacity={0.92} />
            <circle cx={9} cy={15} r={2.6} fill="#FFFFFF" opacity={0.32} />
          </g>
          <g transform={`translate(206 184) scale(1 ${blink})`}>
            <ellipse cx={0} cy={0} rx={29} ry={39} fill="#16121E" />
            <circle cx={-8} cy={-12} r={6} fill="#FFFFFF" opacity={0.92} />
            <circle cx={9} cy={15} r={2.6} fill="#FFFFFF" opacity={0.32} />
          </g>
        </>
      )}

      {/* boca */}
      {boca ? (
        <g>
          <ellipse cx={160} cy={250} rx={12} ry={13} fill="#3A1E16" />
          <ellipse cx={160} cy={256} rx={8} ry={6} fill="#E9718B" />
        </g>
      ) : (
        <path
          d="M148 246 Q160 258 172 246"
          stroke="#3A1E16"
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
        />
      )}

      {/* bigote del caballero */}
      {tipo === "caballero" ? (
        <g fill="#FFF7EC">
          <ellipse cx={140} cy={236} rx={22} ry={10} transform="rotate(-12 140 236)" />
          <ellipse cx={180} cy={236} rx={22} ry={10} transform="rotate(12 180 236)" />
        </g>
      ) : null}

      {/* barba del rey */}
      {tipo === "rey" ? (
        <g>
          <path
            d="M98 206 Q102 296 160 298 Q218 296 222 206 Q200 246 160 248 Q120 246 98 206 Z"
            fill={p.pelo}
          />
          <ellipse cx={142} cy={232} rx={20} ry={9} fill={p.pelo} transform="rotate(-12 142 232)" />
          <ellipse cx={178} cy={232} rx={20} ry={9} fill={p.pelo} transform="rotate(12 178 232)" />
          <ellipse cx={160} cy={262} rx={26} ry={16} fill="#C98A54" opacity={0.5} />
          {boca ? (
            <g>
              <ellipse cx={160} cy={254} rx={13} ry={14} fill="#3A1E16" />
              <ellipse cx={160} cy={260} rx={9} ry={7} fill="#E9718B" />
            </g>
          ) : (
            <path
              d="M146 248 Q160 264 174 248"
              stroke="#F6C39B"
              strokeWidth={5}
              fill="none"
              strokeLinecap="round"
            />
          )}
        </g>
      ) : null}

      {/* monóculo del caballero */}
      {tipo === "caballero" ? (
        <g>
          <circle cx={206} cy={184} r={46} fill="none" stroke="#FFC53D" strokeWidth={7} />
          <circle cx={206} cy={184} r={46} fill="#DFF8FF" opacity={0.12} />
          <path
            d="M250 200 Q268 236 262 286"
            stroke="#FFC53D"
            strokeWidth={4}
            fill="none"
            strokeLinecap="round"
            opacity={0.9}
          />
        </g>
      ) : null}

      {/* gafas de la árbitro */}
      {tipo === "arbitro" ? (
        <g stroke="#2E2A33" strokeWidth={7} fill="none" strokeLinecap="round">
          <rect x={70} y={144} width={86} height={78} rx={26} />
          <rect x={164} y={144} width={86} height={78} rx={26} />
          <path d="M156 178 Q160 170 164 178" />
          <path d="M70 168 L44 172" />
          <path d="M250 168 L276 172" />
        </g>
      ) : null}

      {/* sombreros */}
      {tipo === "caballero" ? (
        <g>
          <rect x={86} y={-86} width={148} height={146} rx={12} fill="#221D2E" />
          <rect x={86} y={22} width={148} height={30} fill="#3B3352" />
          <rect x={86} y={-86} width={148} height={24} rx={12} fill="#FFFFFF" opacity={0.1} />
          <ellipse cx={160} cy={56} rx={120} ry={20} fill="#221D2E" />
          <ellipse cx={160} cy={52} rx={120} ry={20} fill="#FFFFFF" opacity={0.08} />
        </g>
      ) : null}

      {tipo === "rey" ? (
        <g>
          <path
            d="M92 62 L104 0 L132 36 L160 -10 L188 36 L216 0 L228 62 Z"
            fill={`url(#oro${uid})`}
            stroke="#C97A00"
            strokeWidth={4}
          />
          <circle cx={160} cy={22} r={9} fill="#FF4F6D" />
          <circle cx={120} cy={34} r={6} fill="#54C8FF" />
          <circle cx={200} cy={34} r={6} fill="#54C8FF" />
        </g>
      ) : null}

      {tipo === "vaquera" ? (
        <g>
          <ellipse cx={160} cy={56} rx={134} ry={22} fill="#E8648C" />
          <path d="M96 54 Q98 -30 160 -32 Q222 -30 224 54 Z" fill={p.detalle} />
          <path d="M96 38 Q160 56 224 38 L224 54 Q160 72 96 54 Z" fill="#C9486F" />
          <path d="M108 26 Q160 38 212 26" stroke="#FFF0F6" strokeWidth={5} fill="none" opacity={0.4} />
          <ellipse cx={160} cy={54} rx={134} ry={22} fill="#FFFFFF" opacity={0.1} />
        </g>
      ) : null}

      {tipo === "arbitro" ? (
        <g>
          <path d="M68 66 Q68 4 160 4 Q252 4 252 66 Z" fill="#F4F4F8" />
          <path d="M104 10 Q118 4 132 4 L118 66 L92 66 Z" fill="#23283B" />
          <path d="M168 4 Q182 4 196 10 L188 66 L164 66 Z" fill="#23283B" />
          <ellipse cx={160} cy={66} rx={106} ry={16} fill="#23283B" />
          <ellipse cx={160} cy={62} rx={106} ry={16} fill="#FFFFFF" opacity={0.14} />

        </g>
      ) : null}
    </>
  );

  return (
    <div
      style={{
        position: "absolute",
        left: x - 160 * s,
        top: y - 420 * s,
        width: 320 * s,
        height: 420 * s,
      }}
    >
      <svg viewBox="0 0 320 420" width="100%" height="100%" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id={`piel${uid}`} cx="34%" cy="18%" r="92%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="26%" stopColor={p.piel} />
            <stop offset="40%" stopColor={p.piel} />
            <stop offset="86%" stopColor={p.pielSombra} />
            <stop offset="100%" stopColor={p.pielSombra} />
          </radialGradient>
          <linearGradient id={`pelo${uid}`} x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#FFEAB0" />
            <stop offset="70%" stopColor={p.pelo} />
            <stop offset="100%" stopColor="#D9A94E" />
          </linearGradient>
          <linearGradient id={`traje${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.traje2} />
            <stop offset="100%" stopColor={p.traje} />
          </linearGradient>
          <linearGradient id={`oro${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFE28A" />
            <stop offset="55%" stopColor="#FFC53D" />
            <stop offset="100%" stopColor="#E09A00" />
          </linearGradient>
        </defs>

        {/* capa del rey */}
        {tipo === "rey" ? (
          <path d="M92 300 L228 300 L250 386 L70 386 Z" fill="#5E1730" />
        ) : null}

        {/* cuerpo diminuto */}
        {tipo === "vaquera" ? (
          <>
            <path d="M110 292 Q160 284 210 292 L242 378 Q160 394 78 378 Z" fill={`url(#traje${uid})`} />
            <path d="M134 292 L160 330 L186 292" fill="#FFF6E4" />
            <circle cx={160} cy={334} r={6} fill="#FFC53D" />
          </>
        ) : tipo === "arbitro" ? (
          <>
            <path d="M112 292 Q160 284 208 292 L222 376 Q160 390 98 376 Z" fill="#F4F4F8" />
            <path d="M128 288 L144 376 L120 374 L112 292 Z" fill="#23283B" />
            <path d="M168 288 L184 376 L208 374 L214 292 Z" fill="#23283B" />
            <path d="M136 292 L160 330 L184 292" fill="#FFFFFF" />
            <path d="M148 318 L160 330 L172 318 L160 326 Z" fill="#2E2A33" />
          </>
        ) : (
          <>
            <path d="M112 292 Q160 284 208 292 L222 376 Q160 390 98 376 Z" fill={`url(#traje${uid})`} />
            <path d="M136 292 L160 332 L184 292" fill="#FFF6E4" />
            <path d="M148 296 L160 310 L172 296 L160 302 Z" fill={tipo === "caballero" ? "#FFFFFF" : p.detalle} />
            {tipo === "caballero" ? (
              <path d="M150 300 L170 300 L160 312 Z" fill="#16121E" />
            ) : null}
            <circle cx={160} cy={350} r={5} fill="#FFC53D" opacity={0.9} />
          </>
        )}

        {/* zapatos */}
        <ellipse cx={132} cy={396} rx={28} ry={15} fill="#2A2130" />
        <ellipse cx={188} cy={396} rx={28} ry={15} fill="#2A2130" />
        <ellipse cx={132} cy={390} rx={20} ry={8} fill="#4A3B52" />
        <ellipse cx={188} cy={390} rx={20} ry={8} fill="#4A3B52" />

        {cabeza}

        {/* manos por delante */}
        <line
          x1={114}
          y1={314}
          x2={hxL}
          y2={hyL}
          stroke={p.piel}
          strokeWidth={26}
          strokeLinecap="round"
        />
        <line
          x1={206}
          y1={314}
          x2={hxR}
          y2={hyR}
          stroke={p.piel}
          strokeWidth={26}
          strokeLinecap="round"
        />
        <circle cx={hxL} cy={hyL} r={18} fill={p.piel} />
        <circle cx={hxR} cy={hyR} r={18} fill={p.piel} />
        <circle cx={hxL - 6} cy={hyL - 4} r={5} fill="#FFFFFF" opacity={0.2} />
        <circle cx={hxR - 6} cy={hyR - 4} r={5} fill="#FFFFFF" opacity={0.2} />

      </svg>
    </div>
  );
};
