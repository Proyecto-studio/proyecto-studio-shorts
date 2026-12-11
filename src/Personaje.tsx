import { useCurrentFrame } from "remotion";

export type EstiloPersonaje = {
  piel: string;
  camisa: string;
  pantalon: string;
  gorro: string;
  gorroTipo?: "beanie" | "ninguno";
  boca?: "sonrisa" | "hablando" | "sorpresa";
};

type Props = {
  estilo: EstiloPersonaje;
  phase?: number;
  ancho?: number;
  saludo?: boolean;
};

const extremo = (
  x: number,
  y: number,
  dir: number,
  angulo: number,
  largo: number
) => {
  const rad = (angulo * Math.PI) / 180;
  return {
    x: x + dir * Math.sin(rad) * largo,
    y: y + Math.cos(rad) * largo,
  };
};

/**
 * Personaje cartoon con cabeza grande, gorro, cara y camisa de color.
 * Se anima de forma determinista con useCurrentFrame (respiración, brazos y parpadeo).
 */
export const Personaje = ({
  estilo,
  phase = 0,
  ancho = 300,
  saludo = false,
}: Props) => {
  const frame = useCurrentFrame() + phase;
  const bob = Math.sin(frame / 14) * 3; // respiración / balanceo
  const swing = Math.sin(frame / 10) * 9; // balanceo de brazos
  const blink = frame % 100 < 5 ? 0.12 : 1; // parpadeo

  const hombroIzq = { x: 78, y: 176 };
  const hombroDer = { x: 122, y: 176 };
  const largoBrazo = 82;

  const brazoIzq = extremo(hombroIzq.x, hombroIzq.y, -1, 18 + swing, largoBrazo);
  const brazoDer = extremo(hombroDer.x, hombroDer.y, 1, 18 - swing, largoBrazo);
  const brazoDerSaludo = extremo(hombroDer.x, hombroDer.y, 1, 150, largoBrazo);
  const brazoDerFinal = saludo ? brazoDerSaludo : brazoDer;

  return (
    <svg
      viewBox="0 0 200 400"
      width={ancho}
      height={ancho * 2}
      style={{ overflow: "visible" }}
    >
      <g transform={`translate(0 ${bob})`}>
        {/* Piernas */}
        <line
          x1={88}
          y1={258}
          x2={84}
          y2={348}
          stroke={estilo.pantalon}
          strokeWidth={13}
          strokeLinecap="round"
        />
        <line
          x1={112}
          y1={258}
          x2={116}
          y2={348}
          stroke={estilo.pantalon}
          strokeWidth={13}
          strokeLinecap="round"
        />
        {/* Zapatos */}
        <ellipse cx={80} cy={354} rx={17} ry={9} fill="#111827" />
        <ellipse cx={120} cy={354} rx={17} ry={9} fill="#111827" />

        {/* Cuerpo */}
        <rect
          x={62}
          y={150}
          width={76}
          height={110}
          rx={36}
          fill={estilo.camisa}
          stroke="rgba(0,0,0,0.15)"
          strokeWidth={2}
        />

        {/* Brazos */}
        <line
          x1={hombroIzq.x}
          y1={hombroIzq.y}
          x2={brazoIzq.x}
          y2={brazoIzq.y}
          stroke={estilo.piel}
          strokeWidth={13}
          strokeLinecap="round"
        />
        <line
          x1={hombroDer.x}
          y1={hombroDer.y}
          x2={brazoDerFinal.x}
          y2={brazoDerFinal.y}
          stroke={estilo.piel}
          strokeWidth={13}
          strokeLinecap="round"
        />

        {/* Cabeza */}
        <ellipse
          cx={100}
          cy={92}
          rx={56}
          ry={62}
          fill={estilo.piel}
          stroke="rgba(0,0,0,0.15)"
          strokeWidth={2}
        />

        {/* Gorro tipo beanie */}
        {estilo.gorroTipo !== "ninguno" && (
          <>
            <path
              d="M 46 76 Q 42 24 100 24 Q 158 24 154 76 Q 128 60 100 60 Q 72 60 46 76 Z"
              fill={estilo.gorro}
              stroke="rgba(0,0,0,0.15)"
              strokeWidth={2}
            />
            <rect
              x={44}
              y={62}
              width={112}
              height={18}
              rx={9}
              fill={estilo.gorro}
              stroke="rgba(0,0,0,0.15)"
              strokeWidth={2}
            />
            <rect x={44} y={70} width={112} height={6} rx={3} fill="rgba(0,0,0,0.15)" />
          </>
        )}

        {/* Cejas */}
        <line
          x1={70}
          y1={78}
          x2={92}
          y2={80}
          stroke="#3b2a1f"
          strokeWidth={3}
          strokeLinecap="round"
        />
        <line
          x1={108}
          y1={80}
          x2={130}
          y2={78}
          stroke="#3b2a1f"
          strokeWidth={3}
          strokeLinecap="round"
        />

        {/* Ojos */}
        <ellipse cx={82} cy={94} rx={8} ry={10 * blink} fill="#1f2937" />
        <ellipse cx={118} cy={94} rx={8} ry={10 * blink} fill="#1f2937" />
        {blink === 1 && (
          <>
            <circle cx={85} cy={90} r={2.5} fill="#fff" />
            <circle cx={121} cy={90} r={2.5} fill="#fff" />
          </>
        )}

        {/* Boca */}
        {estilo.boca === "hablando" ? (
          <ellipse
            cx={100}
            cy={116}
            rx={9}
            ry={4 + Math.abs(Math.sin(frame / 4)) * 6}
            fill="#7f1d1d"
          />
        ) : estilo.boca === "sorpresa" ? (
          <ellipse cx={100} cy={116} rx={7} ry={9} fill="#7f1d1d" />
        ) : (
          <path
            d="M 88 112 Q 100 124 112 112"
            fill="none"
            stroke="#7f1d1d"
            strokeWidth={4}
            strokeLinecap="round"
          />
        )}
      </g>
    </svg>
  );
};
