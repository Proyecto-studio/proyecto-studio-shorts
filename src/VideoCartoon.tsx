import { useVideoConfig } from "remotion";
import { Escenario3D } from "./Escenario3D";
import { Personaje } from "./Personaje";

/**
 * Barandilla 2D que se dibuja delante de los personajes (como en la referencia).
 */
function Barandilla() {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        bottom: 210,
        width: "100%",
        height: 160,
        pointerEvents: "none",
      }}
    >
      {/* Postes */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(to right, transparent 0 150px, rgba(184,160,106,0.95) 150px 164px)",
        }}
      />
      {/* Barra superior */}
      <div
        style={{
          position: "absolute",
          top: 28,
          left: 0,
          width: "100%",
          height: 12,
          background: "#c2a86e",
          borderRadius: 6,
          boxShadow: "0 2px 4px rgba(0,0,0,0.4)",
        }}
      />
      {/* Barra inferior */}
      <div
        style={{
          position: "absolute",
          top: 112,
          left: 0,
          width: "100%",
          height: 12,
          background: "#c2a86e",
          borderRadius: 6,
          boxShadow: "0 2px 4px rgba(0,0,0,0.4)",
        }}
      />
    </div>
  );
}

/**
 * Composición estilo cartoon: escenario 3D nocturno + tres personajes 2D.
 */
export const VideoCartoon = () => {
  const { width, height } = useVideoConfig();

  return (
    <div
      style={{
        width,
        height,
        background: "#0b0b1f",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Escenario3D />

      {/* Piso de balcón */}
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: "100%",
          height: 640,
          background:
            "linear-gradient(to top, #12121f 0%, #1e1e36 45%, rgba(20,20,46,0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Personajes en primer plano */}
      <div
        style={{
          position: "absolute",
          bottom: 150,
          left: 0,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
        }}
      >
        <Personaje
          phase={0}
          ancho={280}
          saludo
          estilo={{
            piel: "#f2c9a0",
            camisa: "#7c3aed",
            pantalon: "#1f2937",
            gorro: "#f59e0b",
            gorroTipo: "beanie",
            boca: "sonrisa",
          }}
        />
        <Personaje
          phase={20}
          ancho={300}
          estilo={{
            piel: "#e8b48c",
            camisa: "#dc2626",
            pantalon: "#111827",
            gorro: "#111827",
            gorroTipo: "beanie",
            boca: "hablando",
          }}
        />
        <Personaje
          phase={40}
          ancho={280}
          estilo={{
            piel: "#f5d0a9",
            camisa: "#0d9488",
            pantalon: "#1f2937",
            gorro: "#f59e0b",
            gorroTipo: "beanie",
            boca: "sorpresa",
          }}
        />
      </div>

      {/* Barandilla delante de los personajes */}
      <Barandilla />

      {/* Viñeta inferior para dar profundidad */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: 300,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0))",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
