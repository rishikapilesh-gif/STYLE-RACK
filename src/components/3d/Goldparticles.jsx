
import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";

export default function GoldParticles() {
  return (
    <div style={{ height: "300px", width: "100%" }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={2} />
        <Sparkles
          count={120}
          scale={[10, 6, 4]}
          size={3}
          speed={0.5}
          color="#D4AF37"
        />
      </Canvas>
    </div>
  );
}
