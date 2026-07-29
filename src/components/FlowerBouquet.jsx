import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function Flower({ position, color }) {
  return (
    <group position={position}>
      {/* Stem */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 1.2, 8]} />
        <meshStandardMaterial color="green" />
      </mesh>

      {/* Flower center */}
      <mesh position={[0, 0.1, 0]}>
        <sphereGeometry args={[0.08, 32, 32]} />
        <meshStandardMaterial color="gold" />
      </mesh>

      {/* Petals */}
      {[0, 60, 120, 180, 240, 300].map((angle) => {
        const r = 0.15;
        const x = Math.cos((angle * Math.PI) / 180) * r;
        const y = Math.sin((angle * Math.PI) / 180) * r;

        return (
          <mesh key={angle} position={[x, y + 0.1, 0]}>
            <sphereGeometry args={[0.07, 20, 20]} />
            <meshStandardMaterial color={color} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function FlowerBouquet() {
  const colors = [
    "#ff4d6d",
    "#ff85a2",
    "#ffb703",
    "#ffffff",
    "#c77dff",
    "#90e0ef",
    "#ff758f",
    "#ff99c8",
  ];

  return (
    <Canvas camera={{ position: [0, 1, 5], fov: 45 }}>
      <ambientLight intensity={1.4} />
      <directionalLight position={[5, 5, 5]} intensity={2} />

      {Array.from({ length: 30 }).map((_, i) => (
        <Flower
          key={i}
          position={[
            (Math.random() - 0.5) * 2,
            Math.random() * 0.6,
            (Math.random() - 0.5) * 1.2,
          ]}
          color={colors[i % colors.length]}
        />
      ))}

      <OrbitControls
        enableZoom={false}
        autoRotate
        autoRotateSpeed={1.5}
      />
    </Canvas>
  );
}