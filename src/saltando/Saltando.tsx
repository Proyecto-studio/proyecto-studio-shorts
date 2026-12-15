import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { rnd } from "../creacion/theme";
import { Personaje } from "../creacion/Personajes";
import { Leon, Oveja, Tortuga } from "../creacion/Animales";
import { Arcoiris, Arbusto, Colina, Flor, Nube, Sol } from "../creacion/Escenario";
import { Grano, Particulas, Vineta } from "../creacion/Fx";

/* ------------------------------------------------------------------ */
/* Ciclo de salto                                                      */
/* ------------------------------------------------------------------ */

const CICLO = 24; // 0.8 s a 30 fps → 10 saltos en 8 s (bucle perfecto)

type Salto = {
  h: number;
  sy: number;
  sx: number;
  pf: number;
};

const calcularSalto = (frame: number, fase: number, alto: number): Salto => {
  const pf = ((((frame + fase) % CICLO) + CICLO) % CICLO) / CICLO;
  const prep = 0.12; // agacharse antes de saltar
  const aire = 0.6; // tiempo en el aire
  let h = 0;
  let sy = 1;

  if (pf < prep) {
    const u = pf / prep;
    sy = 1 - 0.16 * Math.sin((Math.PI / 2) * u);
  } else if (pf < prep + aire) {
    const u = (pf - prep) / aire;
    h = Math.sin(Math.PI * u) * alto;
    sy = 1 + 0.13 * Math.cos(Math.PI * u);
  } else {
    const u = (pf - prep - aire) / (1 - prep - aire);
    sy = 0.87 + 0.13 * Math.sin((Math.PI / 2) * Math.min(1, u * 2.2));
  }

  return { h, sy, sx: 1 / Math.pow(sy, 0.7), pf };
};

const EnSalto: React.FC<{
  x: number;
  y: number;
  frame: number;
  fase: number;
  alto: number;
  z?: number;
  children: React.ReactNode;
}> = ({ x, y, frame, fase, alto, z = 30, children }) => {
  const { h, sy, sx } = calcularSalto(frame, fase, alto);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: z,
        transform: `translateY(${-h}px) scale(${sx}, ${sy})`,
        transformOrigin: `${x}px ${y}px`,
      }}
    >
      {children}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Sombra en el suelo                                                  */
/* ------------------------------------------------------------------ */

const SombraSuelo: React.FC<{
  x: number;
  y: number;
  s: number;
  alto: number;
  fase: number;
  frame: number;
  z?: number;
}> = ({ x, y, s, alto, fase, frame, z = 20 }) => {
  const { h } = calcularSalto(frame, fase, alto);
  const k = 1 - h / (alto * 2.6);
  const ancho = 132 * s * k;
  return (
    <div
      style={{
        position: "absolute",
        left: x - ancho / 2,
        top: y - 14 * s,
        width: ancho,
        height: 24 * s * k,
        borderRadius: "50%",
        background:
          "radial-gradient(ellipse at center, rgba(16,40,12,0.34) 0%, rgba(16,40,12,0) 72%)",
        zIndex: z,
      }}
    />
  );
};

/* ------------------------------------------------------------------ */
/* Polvo al aterrizar                                                  */
/* ------------------------------------------------------------------ */

const Polvo: React.FC<{ x: number; y: number; fase: number; frame: number; s?: number }> = ({
  x,
  y,
  fase,
  frame,
  s = 1,
}) => {
  const { pf } = calcularSalto(frame, fase, 0);
  const u = (pf - 0.72) / 0.26;
  if (u < 0 || u > 1) return null;
  const o = (1 - u) * 0.55;
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 26, pointerEvents: "none" }}>
      {[0, 1, 2].map((i) => {
        const dx = (i - 1) * 34 * s * (0.4 + u * 1.5);
        const size = 32 * s * (0.6 + u * 1.4);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + dx - size / 2,
              top: y - size / 2,
              width: size,
              height: size,
              borderRadius: "50%",
              background: `rgba(255,255,255,${o})`,
              filter: "blur(1px)",
            }}
          />
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Monedas que brotan                                                  */
/* ------------------------------------------------------------------ */

const Moneda: React.FC<{
  x: number;
  y: number;
  t: number;
  inicio: number;
  s?: number;
}> = ({ x, y, t, inicio, s = 1 }) => {
  const u = (t - inicio) / 1.05;
  if (u < 0 || u > 1) return null;
  const alto = Math.sin(Math.PI * Math.min(1, u * 1.35)) * 96;
  const pop = u < 0.16 ? u / 0.16 : 1;
  const op = u > 0.72 ? 1 - (u - 0.72) / 0.28 : 1;
  const giro = 1 - Math.abs(Math.cos(u * 9)) * 0.55;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 22 * s,
        top: y - 44 * s - alto,
        width: 44 * s,
        height: 44 * s,
        transform: `scale(${pop * giro}, ${pop})`,
        opacity: op,
        zIndex: 40,
      }}
    >
      <svg viewBox="0 0 44 44" width="100%" height="100%">
        <circle cx={22} cy={22} r={20} fill="#C97A00" />
        <circle cx={22} cy={20} r={19} fill="#FFC53D" />
        <circle cx={22} cy={20} r={14} fill="#FFDD73" />
        <path
          d="M22 11l3.1 6.6 7.2.9-5.3 5 1.4 7.1-6.4-3.5-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z"
          fill="#FFF6D8"
        />
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Camino de casillas (tablero)                                        */
/* ------------------------------------------------------------------ */

const Casillas: React.FC<{ t: number }> = ({ t }) => {
  const total = 9;
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 8 }}>
      {new Array(total).fill(0).map((_, i) => {
        const x = -46 + i * 150;
        const y = 620 + (i % 2 === 0 ? 0 : 7);
        const rot = i % 2 === 0 ? -2.2 : 1.8;
        const brillo = 0.5 + 0.5 * Math.sin(t * 1.6 + i * 0.9);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 136,
              height: 84,
              borderRadius: 22,
              background: "linear-gradient(180deg,#FFF3CE 0%,#FFE3A6 60%,#F8CE7C 100%)",
              boxShadow: "0 8px 0 #D99B3E, 0 14px 22px rgba(20,40,10,0.18)",
              transform: `rotate(${rot}deg)`,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 9,
                borderRadius: 15,
                border: "3px solid rgba(255,255,255,0.55)",
                opacity: 0.85,
              }}
            />
            {i % 3 === 0 ? (
              <div
                style={{
                  position: "absolute",
                  left: 45,
                  top: 17,
                  width: 44,
                  height: 44,
                  opacity: 0.45 + brillo * 0.35,
                }}
              >
                <svg viewBox="0 0 44 44" width="100%" height="100%">
                  <circle cx={22} cy={22} r={18} fill="#FFC53D" stroke="#D99B3E" strokeWidth={3} />
                  <path
                    d="M22 12l2.8 6 6.6.8-4.8 4.5 1.3 6.5-5.9-3.2-5.9 3.2 1.3-6.5-4.8-4.5 6.6-.8z"
                    fill="#FFF6D8"
                  />
                </svg>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Reparto                                                             */
/* ------------------------------------------------------------------ */

type Accesorio = "ninguno" | "gafas" | "gorra" | "sombrero" | "bigote" | "lazo";

type Config = {
  id: string;
  tipo: "adam" | "eva" | "nino" | "oveja" | "leon" | "tortuga";
  x: number;
  y: number;
  s: number;
  fase: number;
  alto: number;
  z: number;
  mirar?: -1 | 0 | 1;
  accesorio?: Accesorio;
  colorAccesorio?: string;
  paleta?: { piel: string; tela: string; pelo: string };
};

const personajes: Config[] = [
  { id: "oveja", tipo: "oveja", x: 118, y: 580, s: 0.52, fase: 7, alto: 56, z: 12 },
  { id: "leon", tipo: "leon", x: 1178, y: 574, s: 0.54, fase: 15, alto: 60, z: 12 },
  {
    id: "adam",
    tipo: "adam",
    x: 320,
    y: 650,
    s: 0.78,
    fase: 0,
    alto: 108,
    z: 30,
    accesorio: "gafas",
    colorAccesorio: "#2E2A33",
  },
  {
    id: "eva",
    tipo: "eva",
    x: 640,
    y: 662,
    s: 0.82,
    fase: 9,
    alto: 116,
    z: 31,
    accesorio: "lazo",
    colorAccesorio: "#FF6FA5",
    paleta: { piel: "#F8C9A5", tela: "#FFE3EC", pelo: "#6B3E22" },
  },
  {
    id: "nino",
    tipo: "nino",
    x: 952,
    y: 650,
    s: 0.76,
    fase: 4,
    alto: 104,
    z: 32,
    accesorio: "gorra",
    colorAccesorio: "#2D8CF0",
    paleta: { piel: "#E8A87C", tela: "#BFE8FF", pelo: "#2E2A33" },
  },
  { id: "tortuga", tipo: "tortuga", x: 1092, y: 700, s: 0.62, fase: 19, alto: 24, z: 34 },
];

const dibujar = (c: Config, frame: number) => {
  const { h } = calcularSalto(frame, c.fase, c.alto);
  const aire = Math.max(0, Math.min(1, h / (c.alto * 0.8)));
  const brazos = Math.min(1, Math.pow(aire, 0.55) * 1.3);
  const boca = h > c.alto * 0.32;
  switch (c.tipo) {
    case "oveja":
      return <Oveja x={c.x} y={c.y} s={c.s} z={c.z} />;
    case "leon":
      return <Leon x={c.x} y={c.y} s={c.s} z={c.z} />;
    case "tortuga":
      return <Tortuga x={c.x} y={c.y} s={c.s} z={c.z} />;
    default:
      return (
        <Personaje
          x={c.x}
          y={c.y}
          scale={c.s}
          tipo={c.tipo}
          sombra={false}
          mirar={c.mirar ?? 0}
          fase={0.2}
          brazosArriba={brazos}
          bocaAbierta={boca}
          accesorio={c.accesorio}
          colorAccesorio={c.colorAccesorio}
          piel={c.paleta?.piel}
          tela={c.paleta?.tela}
          pelo={c.paleta?.pelo}
        />
      );
  }
};

/* ------------------------------------------------------------------ */
/* Escena                                                              */
/* ------------------------------------------------------------------ */

export const Saltando: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const respiro = 1 + 0.008 * Math.sin((t / 3.2) * Math.PI * 2);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background: "linear-gradient(180deg,#3FC0F5 0%,#7FDBFF 38%,#C8F2FF 68%,#E9FBFF 100%)",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${respiro})`,
          filter: "saturate(1.1) contrast(1.03)",
        }}
      >
        {/* cielo */}
        <Sol x={1104} y={124} r={60} t={t} z={3} />
        <Nube x={78} y={70} s={1.12} t={t} z={4} />
        <Nube x={512} y={38} s={0.8} t={t} opacity={0.92} z={4} />
        <Nube x={842} y={186} s={0.6} t={t} opacity={0.8} z={4} />
        <Arcoiris x={640} y={330} s={1.2} opacity={0.26} z={2} />

        {/* colinas y césped */}
        <Colina y={430} color="#A8EC79" rx={780} h={300} z={3} />
        <Colina y={472} color="#86DE5F" rx={700} h={290} z={4} />
        <Colina y={516} color="#5CC85C" rx={760} h={300} z={5} />

        {/* línea de arbustos en el horizonte */}
        {new Array(9).fill(0).map((_, i) => (
          <Arbusto
            key={`h${i}`}
            x={40 + i * 148 + (i % 2) * 22}
            y={520 + (i % 3) * 9}
            s={0.5 + (i % 4) * 0.12}
            color={i % 2 === 0 ? "#3FA34D" : "#4FB85C"}
            z={5}
          />
        ))}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 700,
            width: "100%",
            height: 60,
            background: "linear-gradient(180deg,#57BE57 0%,#3E9B45 100%)",
            zIndex: 6,
          }}
        />
        <Arbusto x={16} y={640} s={1.2} z={7} />
        <Arbusto x={1220} y={646} s={1.3} z={7} color="#2F8F46" />

        {/* flores y matitas */}
        <Flor x={120} y={596} s={0.7} color="#FF8FB1" z={7} />
        <Flor x={268} y={610} s={0.55} color="#FFC53D" z={7} />
        <Flor x={508} y={604} s={0.62} color="#FF8FB1" z={7} />
        <Flor x={706} y={612} s={0.5} color="#8A6CFF" z={7} />
        <Flor x={820} y={596} s={0.66} color="#FFC53D" z={7} />
        <Flor x={1010} y={608} s={0.52} color="#FF8FB1" z={7} />
        <Flor x={1160} y={598} s={0.6} color="#FFC53D" z={7} />

        {/* tablero */}
        <Casillas t={t} />

        {/* sombras y personajes */}
        {personajes.map((p) => (
          <SombraSuelo
            key={`s-${p.id}`}
            x={p.x}
            y={p.y}
            s={p.s}
            alto={p.alto}
            fase={p.fase}
            frame={frame}
            z={p.z - 1}
          />
        ))}
        {personajes.map((p) => (
          <React.Fragment key={p.id}>
            <EnSalto x={p.x} y={p.y} frame={frame} fase={p.fase} alto={p.alto} z={p.z}>
              <div style={{ position: "absolute", inset: 0, zIndex: p.z }}>{dibujar(p, frame)}</div>
            </EnSalto>
            <Polvo x={p.x} y={p.y} fase={p.fase} frame={frame} s={p.s} />
          </React.Fragment>
        ))}

        {/* monedas */}
        <Moneda x={178} y={540} t={t} inicio={0.55} s={1.15} />
        <Moneda x={486} y={534} t={t} inicio={1.35} s={1.1} />
        <Moneda x={790} y={540} t={t} inicio={2.15} s={1.05} />
        <Moneda x={1078} y={532} t={t} inicio={3.0} s={1.1} />
        <Moneda x={250} y={544} t={t} inicio={3.85} s={1} />
        <Moneda x={560} y={536} t={t} inicio={4.65} s={1.1} />
        <Moneda x={880} y={542} t={t} inicio={5.5} s={1.05} />
        <Moneda x={392} y={536} t={t} inicio={6.35} s={1.1} />

        {/* chispas y confeti */}
        <Particulas
          t={t}
          count={26}
          x0={40}
          x1={1240}
          y0={90}
          y1={650}
          speed={26}
          color="#FFE28A"
          size={1.1}
          seed={7}
        />
        <Particulas
          t={t + 2.2}
          count={18}
          x0={60}
          x1={1220}
          y0={130}
          y1={640}
          speed={34}
          color="#FF9CC0"
          size={0.9}
          seed={13}
        />

        {/* destellos */}
        {new Array(7).fill(0).map((_, i) => {
          const x = 96 + i * 176;
          const y = 622 + (i % 2) * 24;
          const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.1 + i * 1.7));
          const sz = 10 + rnd(i, 3) * 8;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: sz,
                height: sz,
                opacity: 0.35 + tw * 0.45,
                zIndex: 36,
              }}
            >
              <svg viewBox="0 0 20 20" width="100%" height="100%">
                <path
                  d="M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2z"
                  fill="#FFF7D6"
                />
              </svg>
            </div>
          );
        })}

        <Vineta />
        <Grano />
      </div>
    </div>
  );
};
