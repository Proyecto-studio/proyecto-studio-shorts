import { Component, useVideoConfig, style } from "remotion";
import { Stickman } from "./Stickman";
import { Fondo3D } from "./Fondo3D";

// Composición principal: combina el fondo 3D con el stickman 2D.
export const Video: Component = () => {
  const { width, height } = useVideoConfig();

  return (
    <div
      style={style({
        width,
        height,
        background: "#050505",
        overflow: "hidden",
        position: "relative",
      })}
    >
      {/* Fondo 3D (ocupa todo el fondo) */}
      <Fondo3D />

      {/* Stickman 2D (se dibuja por encima del fondo) */}
      <Stickman />
    </div>
  );
};
