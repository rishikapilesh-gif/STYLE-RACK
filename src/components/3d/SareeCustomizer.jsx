
import { useState } from "react";
import "./effects.css";

export default function SareeCustomizer({ onCustomize }) {
  const [body, setBody] = useState("#800020");
  const [border, setBorder] = useState("#D4AF37");

  return (
    <section className="customizer">
      <h2>Design Your Heritage Saree</h2>

      <div
        className="saree-preview"
        style={{
          background: `linear-gradient(90deg, ${body} 75%, ${border} 75%)`
        }}
      />

      <label>Body Colour</label>
      <input
        type="color"
        value={body}
        onChange={(e) => {
          setBody(e.target.value);
          onCustomize?.({ bodyColor: e.target.value, borderColor: border });
        }}
      />

      <label>Border Colour</label>
      <input
        type="color"
        value={border}
        onChange={(e) => {
          setBorder(e.target.value);
          onCustomize?.({ bodyColor: body, borderColor: e.target.value });
        }}
      />
    </section>
  );
}
