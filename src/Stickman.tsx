import { useCurrentFrame, interpolate, style } from "remotion";

const COLOR = "#22d3ee"; // color cian del stickman
const GROSOR = 6;

/**
 * Stickman 2D dibujado con SVG y animado frame a frame con Remotion.
 * Los brazos y piernas se mueven en un ciclo de 40 frames (simulando caminar/bailar).
 */
export const Stickman = () => {
  const frame = useCurrentFrame();
  const ciclo = frame % 40; // ciclo de animación

  // Ángulos en grados para los miembros
  const anguloBrazoDerecho = interpolate(ciclo, [0, 10, 20, 30, 40], [
    0,
    35,
    0,
    -35,
    0,
  ]);
  const anguloBrazoIzquierdo = interpolate(ciclo, [0, 10, 20, 30, 40], [
    0,
    -35,
    0,
    35,
    0,
  ]);
  const anguloPiernaDerecha = interpolate(ciclo, [0, 10, 20, 30, 40], [
    0,
    -30,
    0,
    30,
    0,
  ]);
  const anguloPiernaIzquierda = interpolate(ciclo, [0, 10, 20, 30, 40], [
    0,
    30,
    0,
    -30,
    0,
  ]);

  const cx = 60; // centro X del stickman
  const centroY = 110; // centro Y del torso
  const largoBrazo = 32;
  const largoPierna = 38;

  // Helper para calcular el extremo de un miembro dado un ángulo
  const extremo = (x: number, y: number, anguloGrados: number, largo: number) => {
    const rad = (anguloGrados * Math.PI) / 180;
    return {
      x: x + Math.sin(rad) * largo,
      y: y + Math.cos(rad) * largo,
    };
  };

  const brazoD = extremo(cx, centroY - 10, anguloBrazoDerecho, largoBrazo);
  const brazoI = extremo(cx, centroY - 10, anguloBrazoIzquierdo, largoBrazo);
  const piernaD = extremo(cx, centroY + 40, anguloPiernaDerecha, largoPierna);
  const piernaI = extremo(cx, centroY + 40, anguloPiernaIzquierda, largoPierna);

  return (
    <svg
      style={style({
        position: "absolute",
        bottom: 120,
        left: "50%",
        transform: "translateX(-50%)",
        width: 140,
        height: 220,
        filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.5))",
      })}
      viewBox="0 0 140 260"
    >
      {/* Cabeza */}
      <circle
        cx={cx}
        cy={70}
        r={20}
        fill="#f59e0b"
        stroke="#92400e"
        strokeWidth={2}
      />
      {/* Ojos */}
      <circle cx={cx - 6} cy={64} r={2.5} fill="#0f172a" />
      <circle cx={cx + 6} cy={64} r={2.5} fill="#0f172a" />
      {/* Boca (sonrisa simple) */}
      <path
        d={`M ${cx - 6} 78 Q ${cx} 84 ${cx + 6} 78`}
        fill="none"
        stroke="#92400e"
        strokeWidth={2.5}
        strokeLinecap="round"
      />

      {/* Cuerpo (torso) */}
      <line
        x1={cx}
        y1={90}
        x2={cx}
        y2={130}
        stroke={COLOR}
        strokeWidth={GROSOR}
        strokeLinecap="round"
      />

      {/* Brazos */}
      <line
        x1={cx}
        y1={100}
        x2={brazoD.x}
        y2={brazoD.y}
        stroke={COLOR}
        strokeWidth={GROSOR}
        strokeLinecap="round"
      />
      <line
        x1={cx}
        y1={100}
        x2={brazoI.x}
        y2={brazoI.y}
        stroke={COLOR}
        strokeWidth={GROSOR}
        strokeLinecap="round"
      />

      {/* Piernas */}
      <line
        x1={cx}
        y1={130}
        x2={piernaD.x}
        y2={piernaD.y}
        stroke={COLOR}
        strokeWidth={GROSOR}
        strokeLinecap="round"
      />
      <line
        x1={cx}
        y1={130}
        x2={piernaI.x}
        y2={piernaI.y}
        stroke={COLOR}
        strokeWidth={GROSOR}
        strokeLinecap="round"
      />
    </svg>
  );
};
