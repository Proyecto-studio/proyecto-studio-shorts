import { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import { useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Objeto central que gira. Usamos useCurrentFrame() para que la animación
 * sea determinista frame a frame (igual en vista previa y en el render final).
 */
function Nucleo() {
  const frame = useCurrentFrame();

  return (
    <mesh
      position={[0, 0, -2]}
      rotation={[frame * 0.02, frame * 0.03, frame * 0.01]}
    >
      <icosahedronGeometry args={[1.2, 0]} />
      <meshStandardMaterial
        color="#22d3ee"
        wireframe
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

/**
 * Anillo alrededor del núcleo para dar sensación de órbita.
 */
function Anillo() {
  const frame = useCurrentFrame();

  return (
    <mesh position={[0, 0, -2]} rotation={[0, 0, frame * 0.02]}>
      <ringGeometry args={[0.9, 1.5, 64]} />
      <meshBasicMaterial
        color="#0ea5e9"
        side={THREE.DoubleSide}
        transparent
        opacity={0.35}
      />
    </mesh>
  );
}

/**
 * Puntitos de estrellas de fondo estáticas.
 */
function Estrellas() {
  const geometry = useMemo(() => {
    const puntos: number[] = [];
    for (let i = 0; i < 150; i++) {
      puntos.push(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      );
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(puntos, 3));
    return geo;
  }, []);

  return (
    <points geometry={geometry}>
      <pointsMaterial
        color="#94a3b8"
        size={0.06}
        transparent
        opacity={0.8}
        sizeAttenuation={false}
      />
    </points>
  );
}

/**
 * Fondo 3D renderizado con Three.js a través de @remotion/three (ThreeCanvas).
 * ThreeCanvas ajusta el tamaño al video y sincroniza cada frame con Remotion.
 */
export const Fondo3D = () => {
  const { width, height } = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ preserveDrawingBuffer: true, antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, -5, 5]} intensity={0.5} color="#3b82f6" />
      <Estrellas />
      <Anillo />
      <Nucleo />
    </ThreeCanvas>
  );
};
