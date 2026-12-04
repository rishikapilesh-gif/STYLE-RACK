import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Sparkles } from "@react-three/drei";

function Temple() {
  return (
    <>
      <ambientLight intensity={1.3} />
      <directionalLight position={[5, 6, 5]} intensity={2} color="#FFF1D0" />
      <pointLight position={[-4, 2, -3]} intensity={1.1} color="#D4AF37" />

      {/* Plinth / Adhishthana */}
      <mesh position={[0, -1.25, 0]}>
        <boxGeometry args={[3.6, 0.45, 2.0]} />
        <meshStandardMaterial color="#5E3A1E" roughness={0.7} />
      </mesh>
      <mesh position={[0, -0.95, 0]}>
        <boxGeometry args={[3.2, 0.25, 1.7]} />
        <meshStandardMaterial color="#79502D" roughness={0.6} />
      </mesh>

      {/* Mandapa Pillars */}
      {[-1.15, -0.4, 0.4, 1.15].map((x) => (
        <mesh key={x} position={[x, -0.15, 0.45]}>
          <cylinderGeometry args={[0.1, 0.14, 1.35, 16]} />
          <meshStandardMaterial color="#C49A55" metalness={0.35} roughness={0.45} />
        </mesh>
      ))}
      {[-1.15, 1.15].map((x) => (
        <mesh key={`back-${x}`} position={[x, -0.15, -0.45]}>
          <cylinderGeometry args={[0.1, 0.14, 1.35, 16]} />
          <meshStandardMaterial color="#C49A55" metalness={0.35} roughness={0.45} />
        </mesh>
      ))}

      {/* Stepped Dravidian Gopuram Spire */}
      <Float speed={1.1} floatIntensity={0.2}>
        <group position={[0, 0.55, 0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[2.7, 0.28, 1.4]} />
            <meshStandardMaterial color="#9E7637" metalness={0.45} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.34, 0]}>
            <boxGeometry args={[2.1, 0.3, 1.1]} />
            <meshStandardMaterial color="#B88E44" metalness={0.55} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.68, 0]}>
            <boxGeometry args={[1.5, 0.3, 0.82]} />
            <meshStandardMaterial color="#CFA64F" metalness={0.65} roughness={0.25} />
          </mesh>
          <mesh position={[0, 1.15, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[1.05, 0.85, 4]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.78} roughness={0.2} />
          </mesh>
          {/* Golden Kalasam Finial */}
          <mesh position={[0, 1.7, 0]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#F3DA78" metalness={0.9} roughness={0.15} />
          </mesh>
        </group>
      </Float>
    </>
  );
}

export default function TempleScene() {
  return (
    <div
      style={{
        height: "430px",
        background: "#17100d",
        border: "1px solid var(--border, rgba(201, 162, 39, 0.35))",
      }}
    >
      <Canvas camera={{ position: [4.2, 2.8, 5.8], fov: 45 }}>
        <Sparkles count={50} scale={[7, 5, 5]} size={2} speed={0.4} color="#D4AF37" />
        <Temple />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.2} />
      </Canvas>
    </div>
  );
}
