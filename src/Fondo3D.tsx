import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useVideoConfig } from "remotion";

/**
 * Objeto central que gira lentamente (planeta/cristal).
 */
function Nucleo() {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += 0.008 * delta * 60;
    ref.current.rotation.y += 0.012 * delta * 60;
    ref.current.rotation.z += 0.005 * delta * 60;
  });

  return (
    <mesh ref={ref} position={[0, 0, -2]}>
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
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += 0.01 * delta * 60;
  });

  return (
    <mesh ref={ref} position={[0, 0, -2]}>
      <ringGeometry args={[0.9, 1.5, 64]} />
      <meshBasicMaterial color="#0ea5e9" side={THREE.DoubleSide} transparent opacity={0.35} />
    </mesh>
  );
}

/**
 * Puntitos de estrellas de fondo estáticas.
 */
function Estrellas() {
  const puntos = [];
  for (let i = 0; i < 150; i++) {
    puntos.push([
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 20,
    ]);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(puntos.flat(), 3));

  return (
    <points>
      {geometry}
      <pointsMaterial color="#94a3b8" size={0.06} transparent opacity={0.8} sizeAttenuation={false} />
    </points>
  );
}

/**
 * Fondo 3D renderizado con Three.js a través de @react-three/fiber.
 * Remotion lo inserta como un elemento HTML dentro del frame del video.
 */
export const Fondo3D = () => {
  const { width, height } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{
          preserveDrawingBuffer: true,
          antialias: true,
          alpha: true,
        }}
        style={{ width: "100%", height: "100%" }}
      >
        <ambientLight intensity={0.35} />
        <pointLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, -5, 5]} intensity={0.5} color="#3b82f6" />
        <Estrellas />
        <Anillo />
        <Nucleo />
      </Canvas>
    </div>
  );
};
