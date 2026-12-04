import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sparkles } from "@react-three/drei";
import "./effects.css";

const HERITAGE_PRESETS = [
  { name: "Koorai Crimson", body: "#800020", border: "#D4AF37" },
  { name: "Midnight Emerald", body: "#0B3B2E", border: "#D4AF37" },
  { name: "Royal Peacock", body: "#123456", border: "#E8D48B" },
  { name: "Saffron Temple", body: "#B86B11", border: "#5A0D18" },
];

function SareeDrape3D({ bodyColor, borderColor }) {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.35;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.15, 0]}>
      {/* Main pleated silk body */}
      {[-0.45, -0.22, 0, 0.22, 0.45].map((xOffset, idx) => (
        <mesh
          key={xOffset}
          position={[xOffset, 0.1, Math.sin(idx * 0.8) * 0.12]}
          rotation={[0.08, 0, (idx - 2) * 0.04]}
        >
          <cylinderGeometry args={[0.24, 0.34, 2.3, 28, 1, false]} />
          <meshStandardMaterial
            color={bodyColor}
            roughness={0.32}
            metalness={0.28}
          />
        </mesh>
      ))}

      {/* Flowing pallu sash */}
      <mesh position={[0.42, 0.48, 0.22]} rotation={[0.35, 0.25, -0.55]}>
        <boxGeometry args={[0.7, 1.9, 0.08]} />
        <meshStandardMaterial
          color={bodyColor}
          roughness={0.3}
          metalness={0.32}
        />
      </mesh>

      {/* Lower Korvai Zari Border */}
      <mesh position={[0, -0.92, 0.02]}>
        <cylinderGeometry args={[0.74, 0.82, 0.32, 36]} />
        <meshStandardMaterial
          color={borderColor}
          roughness={0.22}
          metalness={0.78}
        />
      </mesh>

      {/* Pallu Gold Zari Band */}
      <mesh position={[0.62, 0.95, 0.34]} rotation={[0.35, 0.25, -0.55]}>
        <boxGeometry args={[0.72, 0.28, 0.1]} />
        <meshStandardMaterial
          color={borderColor}
          roughness={0.2}
          metalness={0.82}
        />
      </mesh>
    </group>
  );
}

export default function SareeCustomizer({ onCustomize }) {
  const [body, setBody] = useState("#800020");
  const [border, setBorder] = useState("#D4AF37");

  const updateColors = (nextBody, nextBorder) => {
    setBody(nextBody);
    setBorder(nextBorder);
    onCustomize?.({ bodyColor: nextBody, borderColor: nextBorder });
  };

  return (
    <section className="customizer">
      <span className="sr-eyebrow">3D Bespoke Loom Studio</span>
      <h2>Design Your Heritage Saree</h2>
      <p
        style={{
          color: "var(--muted, #B8A88A)",
          maxWidth: "560px",
          margin: "0 auto 24px",
          fontSize: "14px",
          lineHeight: 1.7,
        }}
      >
        Drag to rotate the 3D silk drape and preview custom body and korvai
        zari border combinations in real time.
      </p>

      <div className="saree-3d-stage">
        <Canvas camera={{ position: [0, 0.4, 4.1], fov: 42 }}>
          <ambientLight intensity={1.3} />
          <directionalLight position={[4, 5, 4]} intensity={2.2} color="#FFF3D6" />
          <pointLight position={[-3, -1, 3]} intensity={1.2} color="#D4AF37" />
          <Sparkles
            count={45}
            scale={[5, 4, 3]}
            size={2}
            speed={0.35}
            color="#D4AF37"
          />
          <SareeDrape3D bodyColor={body} borderColor={border} />
          <OrbitControls enableZoom={false} />
        </Canvas>
      </div>

      <div
        className="saree-preview"
        style={{
          background: `linear-gradient(90deg, ${body} 75%, ${border} 75%)`,
          height: "64px",
          marginTop: "18px",
        }}
        title={`Body: ${body} | Border: ${border}`}
      />

      <div className="customizer-presets">
        {HERITAGE_PRESETS.map((preset) => (
          <button
            key={preset.name}
            type="button"
            className="sr-btn sr-btn-outline"
            style={{ padding: "8px 14px", fontSize: "11px" }}
            onClick={() => updateColors(preset.body, preset.border)}
          >
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: preset.body,
                border: `2px solid ${preset.border}`,
                display: "inline-block",
                marginRight: "8px",
              }}
            />
            {preset.name}
          </button>
        ))}
      </div>

      <div style={{ marginTop: "14px" }}>
        <label htmlFor="saree-body-color">Body Colour</label>
        <input
          id="saree-body-color"
          type="color"
          value={body}
          onChange={(e) => updateColors(e.target.value, border)}
        />

        <label htmlFor="saree-border-color">Border Colour</label>
        <input
          id="saree-border-color"
          type="color"
          value={border}
          onChange={(e) => updateColors(body, e.target.value)}
        />
      </div>
    </section>
  );
}
