import { useVideoConfig } from "remotion";
import { EscenarioNoche } from "./EscenarioNoche";
import { StickmanPersonaje } from "./StickmanPersonaje";

/**
 * Composición "stickman 2D + fondo 3D" (estilo Fannquis):
 * personajes delgados simples delante de una calle 3D nocturna.
 */
export const VideoStickman3D = () => {
  const { width, height } = useVideoConfig();

  return (
    <div
      style={{
        width,
        height,
        background: "#0f1428",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <EscenarioNoche />

      {/* Sombra en el suelo para integrar a los personajes */}
      <div
        style={{
          position: "absolute",
          bottom: 210,
          left: "50%",
          transform: "translateX(-50%)",
          width: 620,
          height: 60,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(0,0,0,0.55), rgba(0,0,0,0))",
          pointerEvents: "none",
        }}
      />

      {/* Personajes stickman 2D */}
      <div
        style={{
          position: "absolute",
          bottom: 190,
          left: 0,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          gap: 0,
        }}
      >
        <StickmanPersonaje
          phase={0}
          ancho={260}
          saludo
          estilo={{
            piel: "#f3c9a2",
            camisa: "#e11d48",
            pantalon: "#1f2937",
            gorro: "#f59e0b",
            gorroTipo: "beanie",
            boca: "sonrisa",
          }}
        />
        <StickmanPersonaje
          phase={30}
          ancho={280}
          voltear
          estilo={{
            piel: "#e8b48c",
            camisa: "#2563eb",
            pantalon: "#111827",
            gorro: "#0f172a",
            gorroTipo: "beanie",
            boca: "hablando",
          }}
        />
      </div>

      {/* Viñeta inferior */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: 320,
          background: "linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0))",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
