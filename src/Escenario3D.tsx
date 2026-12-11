import { ThreeCanvas } from "@remotion/three";
import { useVideoConfig } from "remotion";

/**
 * Farol con luz cálida.
 */
function Lampara({
  position,
  color,
}: {
  position: [number, number, number];
  color: string;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 3, 8]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
      <mesh position={[0, 3.05, 0]}>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.2} />
      </mesh>
      <pointLight position={[0, 3.05, 0]} intensity={0.9} color={color} distance={9} />
    </group>
  );
}

/**
 * Casa simple con techo a dos aguas y ventanas iluminadas.
 */
function Casa({
  position,
  color,
}: {
  position: [number, number, number];
  color: string;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 1.1, 0]}>
        <boxGeometry args={[3.2, 2.2, 2.6]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 2.6, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[2.5, 1.3, 4]} />
        <meshStandardMaterial color="#8b3a2e" />
      </mesh>
      <mesh position={[-0.7, 1.3, 1.31]}>
        <planeGeometry args={[0.7, 0.9]} />
        <meshStandardMaterial color="#fcd34d" emissive="#f59e0b" emissiveIntensity={1.5} />
      </mesh>
      <mesh position={[0.7, 1.3, 1.31]}>
        <planeGeometry args={[0.7, 0.9]} />
        <meshStandardMaterial color="#fcd34d" emissive="#f59e0b" emissiveIntensity={1.5} />
      </mesh>
    </group>
  );
}

/**
 * Fuente central de la plaza.
 */
function Fuente() {
  return (
    <group position={[0, 0, -3]}>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[1.5, 1.6, 0.3, 40]} />
        <meshStandardMaterial color="#5b6b8c" />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.75, 0.85, 0.5, 32]} />
        <meshStandardMaterial color="#6b7ba0" />
      </mesh>
      <mesh position={[0, 0.72, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.68, 32]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.6, 16]} />
        <meshStandardMaterial color="#6b7ba0" />
      </mesh>
      <mesh position={[0, 1.32, 0]}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

/**
 * Escenario 3D nocturno: plaza con fuente, faroles y casas.
 */
export const Escenario3D = () => {
  const { width, height } = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [0, 2.6, 8], fov: 45 }}
      gl={{ preserveDrawingBuffer: true, antialias: true }}
    >
      <color attach="background" args={["#14142e"]} />
      <fog attach="fog" args={["#14142e", 10, 30]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 8, 6]} intensity={0.7} color="#c7d2fe" />

      {/* Suelo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#243b55" />
      </mesh>

      {/* Plaza circular */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -3]}>
        <circleGeometry args={[4.2, 48]} />
        <meshStandardMaterial color="#3a4a6b" />
      </mesh>

      <Fuente />

      {/* Faroles */}
      <Lampara position={[-3, 0, -1]} color="#fcd34d" />
      <Lampara position={[3, 0, -1]} color="#fcd34d" />
      <Lampara position={[-5, 0, -5]} color="#fcd34d" />
      <Lampara position={[5, 0, -5]} color="#fcd34d" />

      {/* Casas al fondo */}
      <Casa position={[-5, 0, -9]} color="#3b4a6b" />
      <Casa position={[0, 0, -10]} color="#4a4a6b" />
      <Casa position={[5, 0, -9]} color="#3b4a6b" />
    </ThreeCanvas>
  );
};
