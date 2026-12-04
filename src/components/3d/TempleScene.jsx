
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

function Temple() {
  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 5, 5]} />

      <mesh position={[0, -1, 0]}>
        <boxGeometry args={[3, 0.5, 1.5]} />
        <meshStandardMaterial color="#79502D" />
      </mesh>

      {[-1, 0, 1].map((x) => (
        <mesh key={x} position={[x, -0.1, 0]}>
          <cylinderGeometry args={[0.12, 0.15, 1.3, 16]} />
          <meshStandardMaterial color="#C49A55" />
        </mesh>
      ))}

      <Float speed={1}>
        <mesh position={[0, 1, 0]}>
          <coneGeometry args={[1.5, 1.5, 4]} />
          <meshStandardMaterial color="#D4AF37" />
        </mesh>
      </Float>
    </>
  );
}

export default function TempleScene() {
  return (
    <div style={{ height: "400px", background: "#17100d" }}>
      <Canvas camera={{ position: [4, 3, 6] }}>
        <Temple />
        <OrbitControls enableZoom={false} autoRotate />
      </Canvas>
    </div>
  );
}
