import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import timeline from "./timeline.json";
import { C, clamp, lerp, rnd } from "./theme";
import { Entrada, Estrellas, Particulas, Rayos, Destello, Ondas, Vineta, Resplandor, Bruma, PrimerPlano } from "./Fx";
import { Arbol, Arcoiris, Arbusto, Colina, Flor, Luna, Mar, Montana, Nube, Rotulo, Sol, EstrellaCute } from "./Escenario";
import { Ave, Elefante, Leon, Mariposa, Oveja, Pez, Tortuga } from "./Animales";
import { OrbeDios, Personaje } from "./Personajes";
import { Etiqueta, Marca, Subtitulos, Titulo3D } from "./UI";

type EscenaMeta = {
  id: string;
  title: string;
  label: string;
  start: number;
  end: number;
  dur: number;
  startFrame: number;
  durFrame: number;
};

type Beat = (typeof timeline.beats)[number];
const BEATS: Record<string, Beat> = Object.fromEntries(
  (timeline.beats as Beat[]).map((b) => [b.id, b]),
);
const B = (id: string): Beat => BEATS[id];

type Props = { scene: EscenaMeta };

const pop = (frame: number, fps: number, delay: number, damping = 11) =>
  frame < delay
    ? 0
    : spring({
        frame: frame - delay,
        fps,
        config: { damping, mass: 0.7, stiffness: 150 },
      });

/* ================================================================== */
/* 1. TÍTULO                                                          */
/* ================================================================== */

export const EscenaTitulo: React.FC<Props> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = scene.start + frame / fps;
  const letters = "LA CREACIÓN".normalize("NFC").split("");

  return (
    <Entrada frame={frame} total={scene.dur * fps} scaleFrom={1.06}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 18%, #1D3C74 0%, #0C1B3A 52%, #050C1E 100%)",
        }}
      />
      {/* auroras */}
      <div
        style={{
          position: "absolute",
          left: -140,
          top: 120,
          width: 700,
          height: 500,
          background: "radial-gradient(circle, rgba(49,214,196,0.30) 0%, rgba(49,214,196,0) 68%)",
          transform: `translate(${Math.sin(t * 0.3) * 40}px, ${Math.cos(t * 0.24) * 24}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -120,
          top: 60,
          width: 720,
          height: 520,
          background: "radial-gradient(circle, rgba(138,108,255,0.28) 0%, rgba(138,108,255,0) 68%)",
          transform: `translate(${Math.cos(t * 0.26) * 36}px, ${Math.sin(t * 0.32) * 26}px)`,
        }}
      />
      <Estrellas count={54} maxY={520} seed={12} />
      <Particulas t={t} count={22} speed={12} color="#FFE9A8" />

      <OrbeDios x={1010} y={190} r={48} t={t} intensity={0.9} />

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 236,
          display: "flex",
          justifyContent: "center",
          gap: 2,
          zIndex: 20,
        }}
      >
        {letters.map((ch, i) => {
          const p = pop(frame, fps, 8 + i * 2, 10);
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                transform: `translateY(${(1 - p) * -70}px) scale(${0.55 + 0.45 * p}) rotate(${(1 - p) * -10}deg)`,
                opacity: Math.min(1, p * 1.6),
              }}
            >
              <Titulo3D
                text={ch === " " ? "\u00A0" : ch}
                size={128}
                color={i > 2 ? "#FFD34D" : "#FFF6E3"}
                stroke="#4A2100"
                shadow="rgba(0,0,0,0.5)"
                letterSpacing={2}
              />
            </span>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 400,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          zIndex: 20,
          opacity: interpolate(frame, [40, 56], [0, 1], { extrapolateRight: "clamp" }),
          transform: `translateY(${interpolate(frame, [40, 56], [16, 0], { extrapolateRight: "clamp" })}px)`,
        }}
      >
        <div
          style={{
            padding: "10px 30px",
            borderRadius: 999,
            border: "3px solid rgba(255,211,77,0.55)",
            background: "rgba(255,211,77,0.14)",
            fontFamily: "Nunito",
            fontWeight: 900,
            fontSize: 22,
            letterSpacing: 6,
            color: "#FFE082",
          }}
        >
          GÉNESIS 1 · EPISODIO 1
        </div>
        <div
          style={{
            fontFamily: "Nunito",
            fontWeight: 700,
            fontSize: 25,
            letterSpacing: 1.5,
            color: "rgba(255,246,227,0.82)",
          }}
        >
          El principio de todo
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 40,
          textAlign: "center",
          fontFamily: "Nunito",
          fontWeight: 900,
          fontSize: 14,
          letterSpacing: 6,
          color: "rgba(255,246,227,0.55)",
          zIndex: 20,
        }}
      >
        UNA HISTORIA DE LA BIBLIA
      </div>
    </Entrada>
  );
};

/* ================================================================== */
/* 2. VACÍO                                                           */
/* ================================================================== */

export const EscenaVacio: React.FC<Props> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = scene.start + frame / fps;
  const breathe = Math.sin(t * 0.7) * 22;

  return (
    <Entrada frame={frame} total={scene.dur * fps}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #06101F 0%, #081A33 42%, #0B2C4C 72%, #062238 100%)",
        }}
      />
      <Resplandor x={640} y={360} r={430} color="#0E5C74" opacity={0.5} />
      <Estrellas count={22} maxY={330} opacity={0.35} seed={31} />

      <Mar y={470} t={t} color="#062A44" color2="#0A3E5C" height={300} opacity={0.95} z={3} />
      <Bruma t={t} y={440} opacity={0.22} color="#31D6C4" />
      <Bruma t={t} y={540} opacity={0.16} color="#54C8FF" />

      {/* reflejo */}
      <div
        style={{
          position: "absolute",
          left: 640 - 190,
          top: 380,
          width: 380,
          height: 240,
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(255,211,77,0.28) 0%, rgba(255,211,77,0) 68%)",
          transform: `scaleY(${1 + Math.sin(t * 1.1) * 0.06})`,
          zIndex: 4,
        }}
      />

      <OrbeDios x={640 + Math.sin(t * 0.55) * 30} y={300 + breathe * 0.4} r={62} t={t} intensity={1} />

      <Particulas t={t} count={26} y0={250} y1={720} speed={16} color="#7FF3E4" size={0.9} seed={9} opacity={0.55} />
      <Particulas t={t} count={14} x0={200} x1={1080} y0={80} y1={420} speed={8} color="#FFE9A8" size={0.8} seed={14} opacity={0.4} />

      <PrimerPlano t={t} tipo="noche" opacity={0.5} />
      <Etiqueta dur={scene.dur} label={scene.label} sub="TODO ESTABA EN SILENCIO" icon="libro" />
    </Entrada>
  );
};

/* ================================================================== */
/* 3. LUZ                                                             */
/* ================================================================== */

export const EscenaLuz: React.FC<Props> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = scene.start + frame / fps;
  const luzAt = B("b04").start;
  const dt = t - luzAt;
  const on = clamp(dt / 0.7);
  const dayIn = clamp((dt - 0.35) / 1.2);
  const solP = pop(frame, fps, Math.round((luzAt - scene.start) * fps) + 8, 12);
  const nomP = pop(frame, fps, Math.round((B("b06").start - scene.start) * fps), 12);

  return (
    <Entrada frame={frame} total={scene.dur * fps} scaleFrom={1.04}>
      {/* noche base */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(160deg, #04091A 0%, #08224A 46%, #0B3A6B 100%)",
        }}
      />
      <Estrellas count={40} maxY={420} opacity={0.75} seed={7} />

      {/* día que aparece a la derecha */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: on,
          clipPath: "inset(0 0 0 48%)",
          background:
            "linear-gradient(160deg, #1E9BFF 0%, #5FDBFF 36%, #FFD86B 74%, #FFAE3D 100%)",
        }}
      />
      <Resplandor x={900} y={250} r={430} color="#FFE082" opacity={on * 0.5} />

      {/* sello de luz */}
      <div
        style={{
          position: "absolute",
          left: 640 - 120,
          top: 0,
          width: 240,
          height: 720,
          background:
            "linear-gradient(90deg, rgba(255,236,160,0) 0%, rgba(255,236,160,0.55) 48%, rgba(255,236,160,0.9) 50%, rgba(255,236,160,0.25) 60%, rgba(255,236,160,0) 100%)",
          opacity: on,
          zIndex: 4,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 640 - 3,
          top: 0,
          width: 6,
          height: 720,
          background:
            "linear-gradient(180deg, rgba(255,243,196,0) 0%, rgba(255,243,196,0.95) 40%, rgba(255,243,196,0.95) 62%, rgba(255,243,196,0) 100%)",
          opacity: on * 0.9,
          zIndex: 5,
        }}
      />

      <div style={{ position: "absolute", inset: 0, zIndex: 2, clipPath: "inset(0 0 0 48%)" }}>
        <Rayos t={t} x={860} y={290} intensity={on * 0.42} radio={860} count={13} color="#FFE082" />
      </div>
      <Destello t={t} at={luzAt} dur={0.55} max={0.95} />
      <Ondas t={t} at={luzAt} x={640} y={330} r0={60} r1={700} color="#FFE6A0" count={3} dur={2.4} />

      <Sol x={950} y={280} r={62} t={t} z={6} />

      <Luna x={290} y={250} r={58} t={t} z={6} />

      <Nube x={760} y={420} s={0.8} t={t} opacity={0.7 * on} z={7} />
      <Nube x={1030} y={510} s={0.55} t={t} opacity={0.6 * on} z={7} />

      <OrbeDios x={560} y={330} r={50} t={t} intensity={1} />

      <Rotulo
        x={960}
        y={470}
        text="DÍA"
        size={40}
        bg="#FFD34D"
        opacity={nomP}
        rotate={4}
      />
      <Rotulo
        x={300}
        y={450}
        text="NOCHE"
        size={40}
        bg="#8A6CFF"
        color="#FFF6E3"
        opacity={nomP}
        rotate={-4}
      />

      <Etiqueta dur={scene.dur} tag={scene.label} label="LA LUZ Y LAS TINIEBLAS" icon="sol" />
    </Entrada>
  );
};

/* ================================================================== */
/* 4. FIRMAMENTO                                                      */
/* ================================================================== */

export const EscenaCielo: React.FC<Props> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = scene.start + frame / fps;
  const b7 = B("b07").start - scene.start;
  const riseStart = B("b08").start - scene.start;

  return (
    <Entrada frame={frame} total={scene.dur * fps}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #1E8BE0 0%, #6FD4FF 46%, #CFF6FF 72%, #B6EEFF 100%)",
        }}
      />
      <Resplandor x={640} y={150} r={420} color="#DFF8FF" opacity={0.55} />
      <Particulas t={t} count={16} y0={80} y1={460} speed={9} color="#FFFFFF" size={0.9} seed={5} opacity={0.5} />

      {/* océano inferior */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 500,
          width: 1280,
          height: 220,
          background: "linear-gradient(180deg, #2BA3C4 0%, #0B5F80 100%)",
          zIndex: 3,
        }}
      />
      <Mar y={492} t={t} color="#1B8FAE" color2="#7FE7F2" height={130} opacity={0.95} z={4} />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 512,
          width: 1280,
          height: 26,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.32)",
          zIndex: 5,
        }}
      />

      {/* cúpula / firmamento */}
      <svg
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, zIndex: 4 }}
      >
        <defs>
          <linearGradient id="domo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path
          d="M24 510 Q640 -60 1256 510 L1256 720 L24 720 Z"
          fill="url(#domo)"
        />
        <path
          d="M24 510 Q640 -60 1256 510"
          fill="none"
          stroke="rgba(255,255,255,0.62)"
          strokeWidth={7}
          strokeLinecap="round"
        />
        <path
          d="M60 510 Q640 10 1220 510"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth={3}
          strokeLinecap="round"
        />
      </svg>
      <Ondas t={t} at={B("b07").start} x={640} y={190} r0={30} r1={560} color="#FFFFFF" count={3} dur={2.6} />

      <OrbeDios x={640} y={170} r={52} t={t} intensity={1} />

      {/* nubes que suben al separarse las aguas */}
      {[
        { x: 220, y0: 760, y1: 300, s: 0.9, d: 0 },
        { x: 560, y0: 800, y1: 250, s: 1.15, d: 0.4 },
        { x: 940, y0: 770, y1: 320, s: 0.8, d: 0.8 },
        { x: 1140, y0: 820, y1: 380, s: 0.6, d: 1.2 },
      ].map((c, i) => {
        const p = clamp((t - B("b08").start - c.d) / 2.2);
        const y = lerp(c.y0, c.y1, Easing.out(Easing.cubic)(p));
        return <Nube key={i} x={c.x} y={y} s={c.s} t={t} drift={8} opacity={0.95} z={8} />;
      })}

      {/* nubes altas */}
      <Nube x={60} y={90} s={0.7} t={t} opacity={0.75} z={5} />
      <Nube x={980} y={70} s={0.85} t={t} opacity={0.8} z={5} />

      {/* reflejos en el agua */}
      <Particulas t={t} count={18} y0={540} y1={720} speed={10} color="#C9F7FF" size={0.8} seed={8} opacity={0.6} />

      <Etiqueta dur={scene.dur} tag={scene.label} label="AGUAS ARRIBA Y ABAJO" icon="ola" />
    </Entrada>
  );
};

/* ================================================================== */
/* 5. TIERRA Y MAR                                                    */
/* ================================================================== */

export const EscenaTierra: React.FC<Props> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = scene.start + frame / fps;
  const b9 = B("b09").start - scene.start;
  const rise = spring({
    frame: frame - Math.round((b9 + 0.8) * fps),
    fps,
    config: { damping: 15, mass: 1.1, stiffness: 55 },
  });
  const landY = (1 - rise) * 320;
  const montP = pop(frame, fps, Math.round((b9 + 2.2) * fps), 10);
  const montP2 = pop(frame, fps, Math.round((b9 + 2.8) * fps), 10);

  return (
    <Entrada frame={frame} total={scene.dur * fps}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #2C8FE0 0%, #7ED7FF 44%, #E9FBFF 66%, #D8F6FF 100%)",
        }}
      />
      <Nube x={90} y={80} s={0.85} t={t} opacity={0.9} z={4} />
      <Nube x={900} y={110} s={1.05} t={t} opacity={0.85} z={4} />
      <Nube x={520} y={50} s={0.6} t={t} opacity={0.7} z={4} />
      <Resplandor x={640} y={120} r={360} color="#FFFFFF" opacity={0.4} />

      <Mar y={430} t={t} color="#127FA6" color2="#31D6C4" height={300} z={3} />

      <OrbeDios x={640} y={130} r={48} t={t} intensity={1} />
      <Ondas t={t} at={B("b09").start} x={640} y={300} r0={40} r1={620} color="#FFF3C4" count={3} dur={2.4} />

      {/* tierra que emerge */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1280,
          height: 720,
          transform: `translateY(${landY}px)`,
          zIndex: 8,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 640 - 660,
            top: 556,
            width: 1320,
            height: 300,
            borderRadius: "50% 50% 0 0 / 26% 26% 0 0",
            background: "linear-gradient(180deg, #FFE1A3 0%, #FFCE73 26%, #9BE86A 30%, #4FB85C 100%)",
            boxShadow: "0 -10px 30px rgba(0,0,0,0.08)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 640 - 640,
            top: 592,
            width: 1280,
            height: 240,
            borderRadius: "50% 50% 0 0 / 30% 30% 0 0",
            background: "linear-gradient(180deg, #7ED957 0%, #3FA34D 100%)",
          }}
        />
        <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720 }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `scale(${montP})`, transformOrigin: "240px 620px", opacity: montP }}>
            <Montana x={270} y={585} s={1.05} color="#7FA86A" sombra="#5F8A52" />
          </div>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `scale(${montP2})`, transformOrigin: "1010px 620px", opacity: montP2 }}>
            <Montana x={1010} y={595} s={0.85} color="#8FB77A" sombra="#6B9560" />
          </div>
        </div>
        <Arbusto x={600} y={588} s={0.55} />
        <Arbusto x={760} y={600} s={0.45} />
        <Arbusto x={430} y={612} s={0.4} />
      </div>

      {/* espuma en la orilla */}
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 90 + i * 300,
            top: 550 - (1 - rise) * 40,
            width: 150,
            height: 14,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.75)",
            opacity: rise * 0.85,
            transform: `scaleX(${1 + Math.sin(t * 2 + i) * 0.08})`,
            zIndex: 9,
          }}
        />
      ))}

      <PrimerPlano t={t} tipo="agua" opacity={0.6} />
      <Etiqueta dur={scene.dur} tag={scene.label} label="LAS AGUAS SE RETIRAN" icon="ola" />
    </Entrada>
  );
};

/* ================================================================== */
/* 6. PLANTAS                                                         */
/* ================================================================== */

export const EscenaPlantas: React.FC<Props> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = scene.start + frame / fps;
  const b11 = B("b11").start - scene.start;
  const b12 = B("b12").start - scene.start;

  const arboles = [
    { x: 210, y: 566, s: 0.55, tipo: "redondo" as const, d: 0.5 },
    { x: 470, y: 558, s: 0.5, tipo: "pino" as const, d: 0.7 },
    { x: 760, y: 562, s: 0.56, tipo: "fruta" as const, d: 0.9 },
    { x: 1000, y: 566, s: 0.5, tipo: "redondo" as const, d: 1.1 },
    { x: 110, y: 630, s: 0.92, tipo: "fruta" as const, d: 1.0 },
    { x: 355, y: 618, s: 0.78, tipo: "pino" as const, d: 1.25 },
    { x: 900, y: 622, s: 0.86, tipo: "redondo" as const, d: 1.45 },
    { x: 1170, y: 632, s: 0.98, tipo: "palmera" as const, d: 1.65 },
    { x: 640, y: 618, s: 0.55, tipo: "fruta" as const, d: 1.85 },
  ];

  const flores = [
    { x: 250, y: 592, c: "#FF8FB1", d: 0.15 },
    { x: 325, y: 600, c: "#FFD34D", d: 0.3 },
    { x: 480, y: 596, c: "#FF6B6B", d: 0.45 },
    { x: 558, y: 604, c: "#8A6CFF", d: 0.6 },
    { x: 700, y: 604, c: "#FF8FB1", d: 0.75 },
    { x: 788, y: 596, c: "#FFFFFF", d: 0.9 },
    { x: 958, y: 600, c: "#FFD34D", d: 1.05 },
    { x: 1038, y: 592, c: "#FF6B6B", d: 1.2 },
    { x: 1168, y: 600, c: "#8A6CFF", d: 1.35 },
  ];

  const zoom = 1 + 0.045 * clamp((t - scene.start) / scene.dur);

  return (
    <Entrada frame={frame} total={scene.dur * fps}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "50% 70%" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, #2C8FE0 0%, #8FE3FF 42%, #DFFFF4 62%, #E9FFF8 100%)",
          }}
        />
        <Nube x={120} y={70} s={0.9} t={t} z={3} />
        <Nube x={860} y={100} s={1.0} t={t} z={3} />
        <Nube x={520} y={40} s={0.6} t={t} opacity={0.75} z={3} />
        <Resplandor x={640} y={140} r={420} color="#FFFFFF" opacity={0.5} />

        <Colina y={470} color="#A6E86F" rx={940} h={260} z={4} />
        <Colina y={535} color="#7ED957" rx={850} h={230} z={5} />
        <Colina y={608} color="#4FB85C" rx={780} h={200} z={6} />
        <Montana x={1150} y={560} s={0.7} color="#9DBF86" sombra="#7A9E68" z={4} />

        <OrbeDios x={640} y={118} r={42} t={t} intensity={1} />

        {arboles.map((a, i) => {
          const p = pop(frame, fps, Math.round((b11 + a.d) / (1 / fps)), 11);
          return (
            <div key={i} style={{ position: "absolute", inset: 0, opacity: Math.min(1, p * 1.4) }}>
              <Arbol
                x={a.x}
                y={a.y}
                s={a.s * (0.35 + 0.65 * p)}
                t={t}
                crecer={p}
                tipo={a.tipo}
                z={8}
              />
            </div>
          );
        })}

        {flores.map((f, i) => {
          const p = pop(frame, fps, Math.round((b12 + f.d) / (1 / fps)), 12);
          return (
            <div key={i} style={{ position: "absolute", inset: 0, opacity: Math.min(1, p * 1.5) }}>
              <Flor x={f.x} y={f.y} s={0.8} color={f.c} abrir={p} />
            </div>
          );
        })}

        <Arbusto x={1140} y={620} s={0.6} />
        <Arbusto x={70} y={628} s={0.55} />

        <Mariposa x={420 + Math.sin(t * 0.9) * 40} y={430 + Math.cos(t * 1.3) * 26} s={1.15} color="#FF8FB1" fase={1} />
        <Mariposa x={840 + Math.cos(t * 0.8) * 46} y={380 + Math.sin(t * 1.1) * 30} s={1.0} color="#FFD34D" fase={2.4} />
        <Mariposa x={640 + Math.sin(t * 1.1) * 60} y={470 + Math.cos(t * 0.9) * 24} s={0.9} color="#8A6CFF" fase={3.7} />

        <Particulas t={t} count={18} y0={300} y1={680} speed={12} color="#FFF3C4" size={0.9} seed={21} opacity={0.6} />
      </div>

      <PrimerPlano t={t} tipo="flores" opacity={0.7} />
      <Etiqueta dur={scene.dur} tag={scene.label} label="HIERBA, FLORES Y FRUTOS" icon="hoja" />
    </Entrada>
  );
};

/* ================================================================== */
/* 7. LUMBRERAS                                                       */
/* ================================================================== */

export const EscenaLumbreras: React.FC<Props> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = scene.start + frame / fps;
  const b13 = B("b13").start;
  const sunY = lerp(560, 300, clamp((t - b13) / 4.5));
  const moonY = lerp(200, 250, clamp((t - b13) / 5));
  const starsOn = clamp((t - b13 - 0.6) / 1.4);

  return (
    <Entrada frame={frame} total={scene.dur * fps}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #2B1B5A 0%, #6B3F86 34%, #E8735E 64%, #FFC46B 82%, #FFE9A8 100%)",
        }}
      />
      <Estrellas count={46} maxY={380} opacity={starsOn} seed={17} />

      <Sol x={330} y={sunY} r={62} t={t} z={6} />
      <Luna x={940} y={moonY} r={54} t={t} z={6} />

      <EstrellaCute x={560} y={150} s={1.1} t={t} z={7} />
      <EstrellaCute x={720} y={110} s={0.8} t={t} z={7} />
      <EstrellaCute x={1120} y={160} s={0.9} t={t} z={7} />
      <EstrellaCute x={180} y={190} s={0.7} t={t} z={7} />

      <Nube x={-40} y={520} s={1.3} t={t} opacity={0.35} tono="#FFD9C2" z={5} />
      <Nube x={980} y={520} s={1.2} t={t} opacity={0.3} tono="#FFD9C2" z={5} />
      <Nube x={420} y={560} s={0.9} t={t} opacity={0.25} tono="#FFC2B0" z={5} />

      <Colina y={620} color="#4B2E63" rx={900} h={180} z={6} />
      <Colina y={670} color="#35204B" rx={820} h={160} z={7} />

      <Particulas t={t} count={20} y0={200} y1={600} speed={8} color="#FFE9A8" size={0.8} seed={23} opacity={0.5} />

      <PrimerPlano t={t} tipo="noche" opacity={0.55} />
      <Etiqueta dur={scene.dur} tag={scene.label} label="SOL, LUNA Y ESTRELLAS" icon="estrella" />
    </Entrada>
  );
};

/* ================================================================== */
/* 8. PECES Y AVES                                                    */
/* ================================================================== */

export const EscenaPeces: React.FC<Props> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = scene.start + frame / fps;
  const b16 = B("b16").start;

  // izquierda -> derecha (los peces y aves están dibujados mirando a la derecha)
  const swim = (offset: number, speed: number) => ((t * speed + offset) % 1500) - 160;
  // derecha -> izquierda, para las especies que cruzan al revés
  const swimIzq = (offset: number, speed: number) => 1440 - ((t * speed + offset) % 1600);
  const jumpP = clamp((t - b16 - 0.6) / 1.6);
  const jumpX = lerp(780, 980, jumpP);
  const jumpY = 350 - Math.sin(Math.PI * jumpP) * 190;

  return (
    <Entrada frame={frame} total={scene.dur * fps}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #2C8FE0 0%, #7ED7FF 40%, #BFF2FF 55%)" }} />
      <Resplandor x={640} y={90} r={380} color="#FFFFFF" opacity={0.5} />
      <Nube x={70} y={60} s={0.9} t={t} z={4} />
      <Nube x={900} y={80} s={1.1} t={t} z={4} />
      <Nube x={540} y={40} s={0.6} t={t} opacity={0.7} z={4} />

      {/* aves */}
      {[
        { y: 170, off: 0, s: 0.85, c: "#FFD34D", a: "#FF8A5B" },
        { y: 230, off: 300, s: 0.7, c: "#54C8FF", a: "#2D8CF0" },
        { y: 140, off: 640, s: 0.6, c: "#FF8FB1", a: "#E85A8A" },
        { y: 280, off: 900, s: 0.55, c: "#8BE05A", a: "#3FA34D" },
      ].map((b, i) => (
        <Ave
          key={i}
          x={swim(b.off, 55)}
          y={b.y + Math.sin(t * 1.4 + i) * 18}
          s={b.s}
          color={b.c}
          ala={b.a}
          fase={i}
        />
      ))}

      {/* agua */}
      <div style={{ position: "absolute", left: 0, top: 330, width: 1280, height: 390, background: "linear-gradient(180deg, #31D6C4 0%, #0E8FB3 34%, #064E70 100%)", zIndex: 3, overflow: "hidden" }}>
        <Rayos t={t} x={640} y={330} intensity={0.28} radio={600} count={9} color="#C9F7FF" />
        <Particulas t={t} count={26} y0={10} y1={390} speed={22} color="#C9F7FF" size={0.7} seed={33} opacity={0.5} />

        {/* algas */}
        {[120, 240, 1080, 1180].map((x, i) => (
          <svg key={i} viewBox="0 0 120 260" width={120} height={260} style={{ position: "absolute", left: x, top: 140 + (i % 2) * 40 }}>
            <path
              d={`M60 260 Q${30 + Math.sin(t * 1.3 + i) * 24} 180 60 100 Q${90 + Math.sin(t * 1.1 + i) * 20} 60 70 10`}
              stroke={i % 2 ? "#2F8F46" : "#3FA34D"}
              strokeWidth={16}
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        ))}

        {/* corales */}
        <svg viewBox="0 0 160 120" width={160} height={120} style={{ position: "absolute", left: 390, top: 235 }}>
          <path d="M80 120 L80 60 M80 90 Q50 70 46 40 M80 96 Q112 74 118 46 M64 60 Q56 36 62 20" stroke="#FF7E9D" strokeWidth={12} fill="none" strokeLinecap="round" />
          <circle cx={46} cy={38} r={9} fill="#FF9CC0" />
          <circle cx={118} cy={44} r={9} fill="#FF9CC0" />
        </svg>
        <svg viewBox="0 0 160 120" width={160} height={120} style={{ position: "absolute", left: 880, top: 260 }}>
          <path d="M80 120 L80 70 M80 100 Q48 82 40 52 M80 104 Q116 84 126 58" stroke="#FFB84D" strokeWidth={11} fill="none" strokeLinecap="round" />
          <circle cx={40} cy={50} r={8} fill="#FFD34D" />
          <circle cx={126} cy={56} r={8} fill="#FFD34D" />
        </svg>

        {/* peces */}
        <Pez x={swim(100, 46)} y={115} s={0.95} color="#FF8A5B" color2="#FFB84D" fase={1} />
        <Pez x={swimIzq(620, 34)} y={190} s={0.8} color="#FFD34D" color2="#FF8A00" flip fase={2} />
        <Pez x={swim(950, 58)} y={250} s={1.05} color="#8A6CFF" color2="#B9A6FF" fase={3} />
        <Pez x={swimIzq(1240, 40)} y={160} s={0.7} color="#54C8FF" color2="#2D8CF0" flip fase={4} />

        <Mar y={-10} t={t} color="#54C8FF" color2="#C9F7FF" height={80} z={6} opacity={0.9} />
      </div>

      {/* pez saltando: gira sobre sí mismo siguiendo el arco */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 12,
          opacity: jumpP > 0 && jumpP < 1 ? 1 : 0,
        }}
      >
        <Pez
          x={jumpX}
          y={jumpY}
          s={1.05}
          rot={lerp(-48, 56, jumpP)}
          color="#FF8A5B"
          color2="#FFD34D"
          fase={5}
        />
      </div>

      {/* destellos del agua */}
      <Particulas t={t} count={14} y0={326} y1={334} speed={0} color="#FFFFFF" size={0.9} seed={44} opacity={0.8} />

      <PrimerPlano t={t} tipo="agua" opacity={0.7} />
      <Etiqueta dur={scene.dur} tag={scene.label} label="VIDA EN EL MAR Y EN EL CIELO" icon="pez" />
    </Entrada>
  );
};

/* ================================================================== */
/* 9. ANIMALES                                                        */
/* ================================================================== */

export const EscenaAnimales: React.FC<Props> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = scene.start + frame / fps;
  const b18 = B("b18").start;

  const animals = [
    { delay: 0.4, node: (s: number, hop: number) => <Leon x={240} y={586 - hop} s={0.85 * s} /> },
    { delay: 1.6, node: (s: number, hop: number) => <Elefante x={580} y={590 - hop} s={0.8 * s} /> },
    { delay: 2.9, node: (s: number, hop: number) => <Tortuga x={840} y={596 - hop} s={0.9 * s} /> },
    { delay: 4.1, node: (s: number, hop: number) => <Oveja x={1030} y={586 - hop} s={0.8 * s} /> },
  ];

  return (
    <Entrada frame={frame} total={scene.dur * fps}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #2C8FE0 0%, #8FE3FF 38%, #E7FFF6 58%, #F3FFF9 100%)",
        }}
      />
      <Sol x={1120} y={196} r={44} t={t} z={4} />
      <Nube x={80} y={90} s={0.9} t={t} z={4} />
      <Nube x={380} y={40} s={0.7} t={t} opacity={0.85} z={4} />
      <Nube x={820} y={130} s={0.6} t={t} opacity={0.7} z={4} />

      <Colina y={460} color="#A6E86F" rx={940} h={280} z={4} />
      <Colina y={525} color="#7ED957" rx={860} h={240} z={5} />
      <Colina y={602} color="#4FB85C" rx={790} h={200} z={6} />
      <Montana x={150} y={560} s={0.7} color="#9DBF86" sombra="#7A9E68" z={4} />

      <Arbol x={1170} y={612} s={0.78} t={t} tipo="fruta" z={6} />
      <Arbusto x={60} y={610} s={0.6} />

      <OrbeDios x={640} y={130} r={40} t={t} intensity={0.95} />
      <Ondas t={t} at={b18} x={640} y={200} r0={30} r1={520} color="#FFF3C4" count={2} dur={2.2} />

      {animals.map((a, i) => {
        const p = pop(frame, fps, Math.round((b18 - scene.start + a.delay) / (1 / fps)), 10);
        const hop = Math.sin(clamp((t - (b18 + a.delay)) / 1.6) * Math.PI) * 22;
        return (
          <div key={i} style={{ position: "absolute", inset: 0, zIndex: 8, opacity: Math.min(1, p * 1.5) }}>
            {a.node(0.3 + 0.7 * p, hop)}
          </div>
        );
      })}

      <Mariposa x={470 + Math.sin(t * 1.0) * 40} y={390 + Math.cos(t * 1.2) * 22} s={1.0} color="#FFD34D" fase={1} />
      <Mariposa x={760 + Math.cos(t * 0.9) * 44} y={430 + Math.sin(t * 1.3) * 24} s={0.9} color="#FF8FB1" fase={2} />

      <Particulas t={t} count={14} y0={300} y1={600} speed={10} color="#FFF3C4" size={0.8} seed={26} opacity={0.45} />

      <PrimerPlano t={t} tipo="verde" opacity={0.65} />
      <Etiqueta dur={scene.dur} tag={scene.label} label="SERES VIVIENTES DE TODA ESPECIE" icon="corazon" />
    </Entrada>
  );
};

/* ================================================================== */
/* 10. EL HOMBRE Y LA MUJER                                           */
/* ================================================================== */

export const EscenaHombre: React.FC<Props> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = scene.start + frame / fps;
  const b21 = B("b21").start;
  const b22 = B("b22").start;

  const adamAt = b21 + 2.3;
  const evaAt = b22 + 1.4;
  const adamP = pop(frame, fps, Math.round((adamAt - scene.start) / (1 / fps)), 10);
  const evaP = pop(frame, fps, Math.round((evaAt - scene.start) / (1 / fps)), 9);
  const dustP = clamp((t - b21) / 2.2);

  return (
    <Entrada frame={frame} total={scene.dur * fps}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #2C8FE0 0%, #8FE3FF 32%, #FFF3C4 58%, #7ED957 100%)",
        }}
      />

      {/* rayos de Eden */}
      <Rayos t={t} x={640} y={120} intensity={0.35} radio={900} count={12} color="#FFF6D0" speed={0.5} />

      <Nube x={80} y={70} s={0.8} t={t} opacity={0.8} z={4} />
      <Nube x={920} y={90} s={0.9} t={t} opacity={0.8} z={4} />

      <Colina y={450} color="#A6E86F" rx={950} h={280} z={4} />
      <Colina y={515} color="#7ED957" rx={870} h={240} z={5} />
      <Colina y={588} color="#4FB85C" rx={800} h={210} z={6} />

      {/* árboles enmarcando */}
      <Arbol x={90} y={590} s={1.15} t={t} tipo="redondo" z={7} />
      <Arbol x={1200} y={600} s={1.28} t={t} tipo="fruta" z={7} />
      <Arbol x={250} y={555} s={0.62} t={t} tipo="pino" z={6} />
      <Arbol x={1040} y={562} s={0.68} t={t} tipo="palmera" z={6} />

      <Arbusto x={190} y={640} s={0.75} />
      <Arbusto x={1110} y={650} s={0.8} />
      <Flor x={360} y={690} s={1.1} color="#FF8FB1" />
      <Flor x={930} y={690} s={1.1} color="#FFD34D" />
      <Flor x={760} y={706} s={0.9} color="#8A6CFF" />

      <OrbeDios x={640} y={120} r={58} t={t} intensity={1} />
      <Ondas t={t} at={B("b20").start} x={640} y={180} r0={40} r1={700} color="#FFF3C4" count={3} dur={2.6} />

      {/* haz de vida */}
      <div
        style={{
          position: "absolute",
          left: 520 - 40,
          top: 170,
          width: 80,
          height: 430,
          background:
            "linear-gradient(180deg, rgba(255,243,196,0.7) 0%, rgba(255,243,196,0.22) 70%, rgba(255,243,196,0) 100%)",
          clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0% 100%)",
          opacity: t > b21 && t < b21 + 4 ? 0.9 : 0,
          zIndex: 9,
        }}
      />

      {/* polvo que se reúne */}
      {new Array(26).fill(0).map((_, i) => {
        const sx = 300 + rnd(i, 5) * 600;
        const sy = 380 + rnd(i, 6) * 220;
        const pr = Easing.out(Easing.cubic)(dustP);
        const x = lerp(sx, 520 + (rnd(i, 7) - 0.5) * 90, pr);
        const y = lerp(sy, 610 + (rnd(i, 8) - 0.5) * 60, pr);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#FFE9A8",
              boxShadow: "0 0 12px #FFD34D",
              opacity: (1 - pr) * 0.9 + 0.1,
              zIndex: 10,
            }}
          />
        );
      })}

      {/* Adán */}
      <Personaje
        x={520}
        y={596}
        scale={0.84 * adamP}
        tipo="adam"
        tela="#FFF1CE"
        hablando={t > adamAt + 0.4 && t < adamAt + 3}
        mirar={t > evaAt ? 1 : 0}
        fase={1}
      />

      {/* Eva */}
      {evaP > 0 ? (
        <Personaje
          x={790}
          y={600}
          scale={0.82 * evaP}
          tipo="eva"
          tela="#DFF6D0"
          pelo="#8E4B2A"
          hablando={t > evaAt + 0.6 && t < evaAt + 4}
          mirar={-1}
          fase={2.3}
        />
      ) : null}

      {/* corazones */}
      {t > evaAt ? (
        <div style={{ position: "absolute", inset: 0, zIndex: 22 }}>
          {new Array(7).fill(0).map((_, i) => {
            const life = (t - evaAt + i * 0.35) % 2.6;
            if (life < 0) return null;
            const x = 620 + Math.sin(i * 1.7 + t) * 110 + i * 12;
            const y = 520 - life * 55;
            return (
              <svg
                key={i}
                viewBox="0 0 32 32"
                width={22 + (i % 3) * 6}
                height={22 + (i % 3) * 6}
                style={{ position: "absolute", left: x, top: y, opacity: clamp(1 - life / 2.6) * 0.9 }}
              >
                <path
                  d="M16 27S4 19 4 11.5C4 7 8 4 11.5 4c2 0 3.6 1 4.5 2.4C16.9 5 18.5 4 20.5 4 24 4 28 7 28 11.5 28 19 16 27 16 27z"
                  fill="#FF5F7E"
                />
              </svg>
            );
          })}
        </div>
      ) : null}

      <Particulas t={t} count={20} y0={300} y1={660} speed={10} color="#FFF3C4" size={0.8} seed={29} opacity={0.5} />

      <PrimerPlano t={t} tipo="flores" opacity={0.6} />
      <Etiqueta dur={scene.dur} tag={scene.label} label="A IMAGEN Y SEMEJANZA" icon="corazon" />
    </Entrada>
  );
};

/* ================================================================== */
/* 11. FINAL                                                          */
/* ================================================================== */

export const EscenaFinal: React.FC<Props> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = scene.start + frame / fps;
  const recapAt = scene.start + 12.9;
  const endAt = scene.start + 18.3;
  const fadeAt = scene.start + 30.4;

  const recapOn = clamp((t - recapAt) / 0.7);
  const endOn = clamp((t - endAt) / 0.9);
  const fadeOut = 1 - clamp((t - fadeAt) / 1.6);
  // acercamiento muy lento y constante, sin salto al inicio
  const zoom = 1 + 0.028 * clamp((t - scene.start) / scene.dur);

  const pills = [
    { n: "1", t: "LUZ", c: "#FFD34D" },
    { n: "2", t: "CIELO", c: "#54C8FF" },
    { n: "3", t: "TIERRA", c: "#8BE05A" },
    { n: "4", t: "SOL Y LUNA", c: "#FF9D6B" },
    { n: "5", t: "PECES Y AVES", c: "#31D6C4" },
    { n: "6", t: "VIDA", c: "#FF8FB0" },
  ];

  return (
    <Entrada frame={frame} total={scene.dur * fps} scaleFrom={1.02}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "50% 60%" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, #2C8FE0 0%, #8FE3FF 34%, #FFF0BE 58%, #7ED957 100%)",
          }}
        />
        <Arcoiris x={980} y={560} s={1.15} opacity={0.32} z={2} />
        <Sol x={1120} y={200} r={46} t={t} z={4} />
        <Nube x={90} y={80} s={0.9} t={t} z={4} />
        <Nube x={620} y={60} s={0.7} t={t} opacity={0.8} z={4} />

        <Colina y={490} color="#7ED957" rx={940} h={280} z={4} />
        <Colina y={570} color="#4FB85C" rx={820} h={240} z={5} />

        <Arbol x={120} y={650} s={1.2} t={t} tipo="redondo" z={7} />
        <Arbol x={1170} y={660} s={1.3} t={t} tipo="fruta" z={7} />
        <Arbol x={320} y={600} s={0.7} t={t} tipo="pino" z={6} />
        <Arbol x={980} y={610} s={0.75} t={t} tipo="palmera" z={6} />
        <Arbusto x={860} y={650} s={0.7} />

        {/* pareja */}
        <Personaje x={552} y={626} scale={0.78} tipo="adam" tela="#FFF1CE" mirar={1} fase={0.7} />
        <Personaje x={730} y={630} scale={0.76} tipo="eva" tela="#DFF6D0" pelo="#8E4B2A" mirar={-1} fase={3} />

        <Leon x={205} y={576} s={0.72} />
        <Oveja x={1060} y={588} s={0.66} />
        <Tortuga x={875} y={596} s={0.62} />
        <Mariposa x={460 + Math.sin(t) * 30} y={500} s={0.7} color="#FFD34D" fase={1} />
        <Mariposa x={800 + Math.cos(t) * 30} y={470} s={0.6} color="#FF8FB1" fase={2} />

        <Particulas t={t} count={20} y0={250} y1={670} speed={9} color="#FFF3C4" size={0.9} seed={31} opacity={0.6} />
      </div>

      <PrimerPlano t={t} tipo="flores" opacity={0.5} z={38} />
      <Etiqueta dur={scene.dur} label="Y ERA BUENO" sub="GÉNESIS 1 · 31" icon="corazon" />

      {/* repaso */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, rgba(4,12,30,0.9) 0%, rgba(4,12,30,0.75) 100%)",
          opacity: recapOn * (1 - endOn),
          zIndex: 40,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 150,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 34,
          opacity: recapOn * (1 - endOn),
          zIndex: 41,
        }}
      >
        <div style={{ fontFamily: "Fredoka", fontWeight: 700, fontSize: 46, color: "#FFF6E3", letterSpacing: 2 }}>
          LO QUE DIOS CREÓ
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {pills.map((p, i) => {
            const pp = pop(frame, fps, Math.round((recapAt + 0.35 + i * 0.12 - scene.start) / (1 / fps)), 11);
            return (
              <div
                key={p.n}
                style={{
                  width: 168,
                  padding: "18px 8px",
                  borderRadius: 22,
                  background: "rgba(255,246,227,0.09)",
                  border: `3px solid ${p.c}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                  transform: `scale(${pp})`,
                  opacity: Math.min(1, pp * 1.6),
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: p.c,
                    color: "#3A1D00",
                    fontFamily: "Fredoka",
                    fontWeight: 700,
                    fontSize: 26,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {p.n}
                </div>
                <div
                  style={{
                    fontFamily: "Nunito",
                    fontWeight: 900,
                    fontSize: 15,
                    letterSpacing: 1,
                    color: "#FFF6E3",
                    textAlign: "center",
                  }}
                >
                  {p.t}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* tarjeta final */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: endOn,
          zIndex: 50,
          background: "radial-gradient(ellipse at 50% 30%, #1D3C74 0%, #0A1733 55%, #050C1E 100%)",
        }}
      >
        <Estrellas count={40} maxY={520} opacity={0.8} seed={41} />
        <OrbeDios x={640} y={150} r={52} t={t} intensity={0.9} />
        <Resplandor x={640} y={420} r={380} color="#FFD34D" opacity={0.18} />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 250,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
          }}
        >
          <Titulo3D text="LA CREACIÓN" size={112} />
          <div style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: 22, letterSpacing: 7, color: "#FFE082" }}>
            GÉNESIS 1 · EPISODIO 1
          </div>
          <div style={{ fontFamily: "Nunito", fontWeight: 700, fontSize: 22, color: "rgba(255,246,227,0.75)", marginTop: 10 }}>
            El principio de tu historia
          </div>
          <div
            style={{
              marginTop: 18,
              padding: "12px 34px",
              borderRadius: 999,
              background: "linear-gradient(180deg, #FFF4C8 0%, #FFC53D 100%)",
              border: "4px solid #8A4B00",
              boxShadow: "0 7px 0 #8A4B00",
              fontFamily: "Fredoka",
              fontWeight: 700,
              fontSize: 25,
              color: "#5C2C00",
            }}
          >
            Comparte esta historia ✦
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 54,
            textAlign: "center",
            fontFamily: "Nunito",
            fontWeight: 900,
            fontSize: 15,
            letterSpacing: 5,
            color: "rgba(255,246,227,0.4)",
          }}
        >
          PROYECTO STUDIO
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#050C1E",
          opacity: 1 - fadeOut,
          zIndex: 90,
        }}
      />
    </Entrada>
  );
};

/* ================================================================== */

export const ESCENAS: Record<string, React.FC<Props>> = {
  titulo: EscenaTitulo,
  vacio: EscenaVacio,
  luz: EscenaLuz,
  cielo: EscenaCielo,
  tierra: EscenaTierra,
  plantas: EscenaPlantas,
  lumbreras: EscenaLumbreras,
  peces: EscenaPeces,
  animales: EscenaAnimales,
  hombre: EscenaHombre,
  final: EscenaFinal,
};
