import { useCurrentFrame } from "remotion";

export type EstiloStickman = {
  piel: string;
  camisa: string;
  pantalon: string;
  gorro: string;
  gorroTipo?: "beanie" | "none";
  boca?: "sonrisa" | "hablando" | "sorpresa";
};

type Props = {
  estilo: EstiloStickman;
  phase?: number;
  ancho?: number;
  saludo?: boolean;
  voltear?: boolean;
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
 * Stickman 2D simple (cuerpo delgado, cabecita, gorro) estilo "Fannquis".
 */
export const StickmanPersonaje = ({
  estilo,
  phase = 0,
  ancho = 220,
  saludo = false,
  voltear = false,
}: Props) => {
  const frame = useCurrentFrame() + phase;
  const bob = Math.sin(frame / 15) * 2.5;
  const swing = Math.sin(frame / 10) * 10;
  const blink = frame % 110 < 5 ? 0.15 : 1;

  const hombroIzq = { x: 67, y: 112 };
  const hombroDer = { x: 93, y: 112 };
  const caderaIzq = { x: 74, y: 160 };
  const caderaDer = { x: 86, y: 160 };
  const largoBrazo = 64;
  const largoPierna = 90;

  const brazoIzq = extremo(hombroIzq.x, hombroIzq.y, -1, 20 + swing, largoBrazo);
  const brazoDer = extremo(hombroDer.x, hombroDer.y, 1, 20 - swing, largoBrazo);
  const brazoDerSaludo = extremo(hombroDer.x, hombroDer.y, 1, 150, largoBrazo);
  const brazoDerFinal = saludo ? brazoDerSaludo : brazoDer;

  const pieIzq = extremo(caderaIzq.x, caderaIzq.y, -1, 10 + swing * 0.6, largoPierna);
  const pieDer = extremo(caderaDer.x, caderaDer.y, 1, 10 - swing * 0.6, largoPierna);

  return (
    <svg
      viewBox="0 0 160 320"
      width={ancho}
      height={ancho * 2}
      style={{
        overflow: "visible",
        transform: voltear ? "scaleX(-1)" : undefined,
      }}
    >
      <g transform={`translate(0 ${bob})`}>
        {/* Piernas */}
        <line
          x1={caderaIzq.x}
          y1={caderaIzq.y}
          x2={pieIzq.x}
          y2={pieIzq.y}
          stroke={estilo.pantalon}
          strokeWidth={8}
          strokeLinecap="round"
        />
        <line
          x1={caderaDer.x}
          y1={caderaDer.y}
          x2={pieDer.x}
          y2={pieDer.y}
          stroke={estilo.pantalon}
          strokeWidth={8}
          strokeLinecap="round"
        />
        {/* Zapatos */}
        <ellipse cx={pieIzq.x} cy={pieIzq.y + 4} rx={11} ry={6} fill="#111827" />
        <ellipse cx={pieDer.x} cy={pieDer.y + 4} rx={11} ry={6} fill="#111827" />

        {/* Cuerpo */}
        <rect
          x={64}
          y={96}
          width={32}
          height={68}
          rx={16}
          fill={estilo.camisa}
          stroke="rgba(0,0,0,0.2)"
          strokeWidth={1.5}
        />

        {/* Brazos */}
        <line
          x1={hombroIzq.x}
          y1={hombroIzq.y}
          x2={brazoIzq.x}
          y2={brazoIzq.y}
          stroke={estilo.piel}
          strokeWidth={8}
          strokeLinecap="round"
        />
        <line
          x1={hombroDer.x}
          y1={hombroDer.y}
          x2={brazoDerFinal.x}
          y2={brazoDerFinal.y}
          stroke={estilo.piel}
          strokeWidth={8}
          strokeLinecap="round"
        />

        {/* Cabeza */}
        <circle
          cx={80}
          cy={66}
          r={30}
          fill={estilo.piel}
          stroke="rgba(0,0,0,0.2)"
          strokeWidth={1.5}
        />

        {/* Gorro */}
        {estilo.gorroTipo !== "none" && (
          <>
            <path
              d="M 51 54 Q 48 22 80 22 Q 112 22 109 54 Q 95 45 80 45 Q 65 45 51 54 Z"
              fill={estilo.gorro}
              stroke="rgba(0,0,0,0.2)"
              strokeWidth={1.5}
            />
            <rect
              x={49}
              y={46}
              width={62}
              height={11}
              rx={5}
              fill={estilo.gorro}
              stroke="rgba(0,0,0,0.2)"
              strokeWidth={1.5}
            />
          </>
        )}

        {/* Cejas */}
        <line x1={63} y1={57} x2={75} y2={58} stroke="#3b2a1f" strokeWidth={2} strokeLinecap="round" />
        <line x1={85} y1={58} x2={97} y2={57} stroke="#3b2a1f" strokeWidth={2} strokeLinecap="round" />

        {/* Ojos */}
        <ellipse cx={70} cy={66} rx={3.5} ry={4.5 * blink} fill="#1f2937" />
        <ellipse cx={90} cy={66} rx={3.5} ry={4.5 * blink} fill="#1f2937" />

        {/* Boca */}
        {estilo.boca === "hablando" ? (
          <ellipse cx={80} cy={81} rx={5} ry={2 + Math.abs(Math.sin(frame / 4)) * 3} fill="#7f1d1d" />
        ) : estilo.boca === "sorpresa" ? (
          <ellipse cx={80} cy={81} rx={3.5} ry={4.5} fill="#7f1d1d" />
        ) : (
          <path d="M 72 78 Q 80 85 88 78" fill="none" stroke="#7f1d1d" strokeWidth={2.5} strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
};
