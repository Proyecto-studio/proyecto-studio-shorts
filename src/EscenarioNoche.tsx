import { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import { useVideoConfig } from "remotion";

/**
 * Farol de calle con luz cálida.
 */
function Farol({
  position,
  color = "#ffcf70",
}: {
  position: [number, number, number];
  color?: string;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[0.06, 0.09, 4, 10]} />
        <meshStandardMaterial color="#2a2f3d" />
      </mesh>
      <mesh position={[0, 4.05, 0]}>
        <sphereGeometry args={[0.24, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.6} />
      </mesh>
      <pointLight position={[0, 4.05, 0]} intensity={2.2} color={color} distance={18} />
    </group>
  );
}

/**
 * Edificio con cuadrícula de ventanas iluminadas.
 */
function Edificio({
  position,
  ancho,
  alto,
  fondo,
  color,
  colorVentana,
}: {
  position: [number, number, number];
  ancho: number;
  alto: number;
  fondo: number;
  color: string;
  colorVentana: string;
}) {
  const ventanas = useMemo(() => {
    const cols = Math.max(1, Math.floor(ancho / 1.4));
    const rows = Math.max(1, Math.floor((alto - 1) / 1.6));
    const items: { x: number; y: number; lit: boolean }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        items.push({
          x: -ancho / 2 + 0.7 + c * 1.4,
          y: 1.1 + r * 1.6,
          lit: (r + c) % 3 !== 0,
        });
      }
    }
    return items;
  }, [ancho, alto]);

  return (
    <group position={position}>
      <mesh position={[0, alto / 2, 0]}>
        <boxGeometry args={[ancho, alto, fondo]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {ventanas.map((v, i) => (
        <mesh key={i} position={[v.x, v.y, fondo / 2 + 0.02]}>
          <planeGeometry args={[0.7, 0.9]} />
          <meshStandardMaterial
            color={v.lit ? colorVentana : "#39415c"}
            emissive={v.lit ? colorVentana : "#000000"}
            emissiveIntensity={v.lit ? 1.6 : 0}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Árbol simple.
 */
function Arbol({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.13, 0.18, 2, 8]} />
        <meshStandardMaterial color="#5a4128" />
      </mesh>
      <mesh position={[0, 2.4, 0]}>
        <sphereGeometry args={[0.95, 16, 16]} />
        <meshStandardMaterial color="#2f7a4d" />
      </mesh>
      <mesh position={[0, 3.1, 0]}>
        <sphereGeometry args={[0.7, 16, 16]} />
        <meshStandardMaterial color="#3a8f5b" />
      </mesh>
    </group>
  );
}

/**
 * Castillo lejano para dar profundidad.
 */
function Castillo({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} scale={0.9}>
      <mesh position={[0, 3.2, 0]}>
        <cylinderGeometry args={[1.3, 1.5, 6.4, 16]} />
        <meshStandardMaterial color="#4b5470" />
      </mesh>
      <mesh position={[0, 7.2, 0]}>
        <coneGeometry args={[1.8, 2.4, 16]} />
        <meshStandardMaterial color="#3a4257" />
      </mesh>
      <mesh position={[3.2, 1.2, 0]}>
        <boxGeometry args={[6, 2.4, 1]} />
        <meshStandardMaterial color="#454e69" />
      </mesh>
      <mesh position={[-3.2, 1.2, 0]}>
        <boxGeometry args={[6, 2.4, 1]} />
        <meshStandardMaterial color="#454e69" />
      </mesh>
      <mesh position={[0, 4.4, 0.95]}>
        <planeGeometry args={[0.6, 0.9]} />
        <meshStandardMaterial color="#fcd34d" emissive="#f59e0b" emissiveIntensity={1.8} />
      </mesh>
    </group>
  );
}

/**
 * Banco del parque.
 */
function Banco({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[1.8, 0.12, 0.6]} />
        <meshStandardMaterial color="#8a5a32" />
      </mesh>
      <mesh position={[0, 0.75, -0.25]}>
        <boxGeometry args={[1.8, 0.5, 0.1]} />
        <meshStandardMaterial color="#8a5a32" />
      </mesh>
      <mesh position={[-0.7, 0.22, 0]}>
        <boxGeometry args={[0.12, 0.45, 0.5]} />
        <meshStandardMaterial color="#3a2a1c" />
      </mesh>
      <mesh position={[0.7, 0.22, 0]}>
        <boxGeometry args={[0.12, 0.45, 0.5]} />
        <meshStandardMaterial color="#3a2a1c" />
      </mesh>
    </group>
  );
}

/**
 * Estrellas de fondo.
 */
function Estrellas() {
  const geometry = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < 220; i++) {
      pts.push((Math.random() - 0.5) * 90, 6 + Math.random() * 24, -12 - Math.random() * 45);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return geo;
  }, []);

  return (
    <points geometry={geometry}>
      <pointsMaterial color="#e2e8f0" size={0.09} transparent opacity={0.9} sizeAttenuation={false} />
    </points>
  );
}

/**
 * Escenario 3D nocturno: plaza con faroles, edificios, árboles, castillo y luna.
 * Ubicado para el formato vertical (1080x1920).
 */
export const EscenarioNoche = () => {
  const { width, height } = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [0, 3, 9], fov: 60 }}
      gl={{ preserveDrawingBuffer: true, antialias: true }}
    >
      <color attach="background" args={["#182042"]} />
      <fog attach="fog" args={["#182042", 35, 90]} />

      {/* Iluminación general */}
      <ambientLight intensity={1.1} />
      <hemisphereLight color="#9fb0e0" groundColor="#2a3350" intensity={0.8} />
      <directionalLight position={[-6, 12, -4]} intensity={1.4} color="#bcd0ff" />

      {/* Luna */}
      <mesh position={[3, 13, -26]}>
        <sphereGeometry args={[1.4, 32, 32]} />
        <meshBasicMaterial color="#f8fafc" />
      </mesh>
      <pointLight position={[3, 13, -20]} intensity={0.8} color="#c7d2fe" distance={70} />

      <Estrellas />

      {/* Suelo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#2c3654" />
      </mesh>

      {/* Plaza */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[7, 48]} />
        <meshStandardMaterial color="#3e4a72" />
      </mesh>

      {/* Detalles del suelo (anillos decorativos) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[6.6, 6.85, 64]} />
        <meshBasicMaterial color="#55628e" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[4.2, 4.4, 64]} />
        <meshBasicMaterial color="#55628e" />
      </mesh>

      {/* Castillo al fondo */}
      <Castillo position={[-2, 0, -22]} />

      {/* Edificios a los lados */}
      <Edificio position={[-6, 0, -18]} ancho={3.5} alto={9} fondo={3.5} color="#3b4463" colorVentana="#fcd34d" />
      <Edificio position={[6, 0, -18]} ancho={3.5} alto={11} fondo={3.5} color="#343d59" colorVentana="#fbbf24" />
      <Edificio position={[-8, 0, -24]} ancho={4} alto={8} fondo={4} color="#414b6d" colorVentana="#fcd34d" />
      <Edificio position={[8, 0, -24]} ancho={4} alto={9} fondo={4} color="#343d59" colorVentana="#fbbf24" />

      {/* Faroles */}
      <Farol position={[-2.5, 0, 1]} />
      <Farol position={[2.5, 0, 0]} />
      <Farol position={[-4, 0, -8]} />
      <Farol position={[4, 0, -9]} />
      <Farol position={[-5, 0, -16]} />
      <Farol position={[5, 0, -17]} />

      {/* Árboles */}
      <Arbol position={[-2.8, 0, -3]} />
      <Arbol position={[3, 0, -4]} />
      <Arbol position={[-5.5, 0, -12]} />
      <Arbol position={[5.5, 0, -13]} />

      {/* Banco */}
      <Banco position={[2.2, 0, -2]} />
    </ThreeCanvas>
  );
};
