import { useState } from "react";
import { X, Trash2 } from "lucide-react";
import Loader from "./components/story/Loader";
import Navbar from "./components/story/Navbar";
import Hero from "./components/story/Hero";
import History from "./components/story/History";
import TempleInspiration from "./components/story/TempleInspiration";
import ThreadOfGold from "./components/story/ThreadOfGold";
import Ceremonies from "./components/story/Ceremonies";
import Footer from "./components/story/Footer";
import GoldParticles from "./components/3d/Goldparticles";
import TempleScene from "./components/3d/TempleScene";
import SareeCustomizer from "./components/3d/SareeCustomizer";

export default function App() {
  const [rackItems, setRackItems] = useState([]);
  const [rackOpen, setRackOpen] = useState(false);
  const [customPalette, setCustomPalette] = useState({
    bodyColor: "#800020",
    borderColor: "#D4AF37",
  });

  const handleAddToRack = (item) => {
    setRackItems((prev) => [
      ...prev,
      {
        ...item,
        uid: `${item.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      },
    ]);
    setRackOpen(true);
  };

  const handleAddCustomSaree = () => {
    handleAddToRack({
      id: "custom-saree",
      title: `Custom Saree (${customPalette.bodyColor} / ${customPalette.borderColor})`,
      occasion: "BESPOKE WEAVE",
      price: "₹52,000",
    });
  };

  const handleRemoveFromRack = (uid) => {
    setRackItems((prev) => prev.filter((item) => item.uid !== uid));
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--cream)" }}>
      <Loader />
      <Navbar cartCount={rackItems.length} onCartClick={() => setRackOpen(true)} />

      <main>
        <Hero />
        <History />
        <TempleInspiration />

        <section
          id="temple-3d"
          className="sr-section"
          style={{ background: "#17100d", paddingBottom: "40px" }}
        >
          <div className="sr-section-heading" style={{ marginBottom: "24px" }}>
            <span className="sr-eyebrow">Interactive 3D Sanctum</span>
            <h2>
              Explore the <span>Temple</span> Geometry
            </h2>
            <p>
              Drag to orbit the sculpted gopuram silhouette that inspires our
              korvai borders.
            </p>
          </div>
          <TempleScene />
        </section>

        <div style={{ position: "relative", background: "var(--bg)" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              opacity: 0.75,
              overflow: "hidden",
            }}
          >
            <GoldParticles />
          </div>
          <ThreadOfGold />
        </div>

        <Ceremonies onAddToRack={handleAddToRack} />

        <div id="customizer">
          <SareeCustomizer onCustomize={setCustomPalette} />
          <div
            style={{
              background: "var(--bg)",
              textAlign: "center",
              paddingBottom: "70px",
            }}
          >
            <button
              type="button"
              className="sr-btn sr-btn-gold"
              onClick={handleAddCustomSaree}
            >
              Add Custom Weave to Rack — ₹52,000
            </button>
          </div>
        </div>
      </main>

      <Footer />

      {rackOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Your Curated Rack"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(10, 5, 3, 0.75)",
            display: "flex",
            justifyContent: "flex-end",
          }}
          onClick={() => setRackOpen(false)}
        >
          <aside
            style={{
              width: "min(400px, 92vw)",
              height: "100%",
              background: "#1A0F0A",
              borderLeft: "1px solid var(--border)",
              padding: "28px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "1px solid var(--border)",
                  paddingBottom: "16px",
                }}
              >
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "28px",
                    margin: 0,
                    color: "var(--gold)",
                  }}
                >
                  Your Curated Rack ({rackItems.length})
                </h2>
                <button
                  type="button"
                  aria-label="Close rack"
                  onClick={() => setRackOpen(false)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--cream)",
                    cursor: "pointer",
                  }}
                >
                  <X size={22} />
                </button>
              </div>

              {rackItems.length === 0 ? (
                <p style={{ color: "var(--muted)", marginTop: "28px", fontSize: "14px" }}>
                  Your rack is currently empty. Add a ceremonial weave or design
                  your own heritage saree.
                </p>
              ) : (
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "20px 0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                    maxHeight: "65vh",
                    overflowY: "auto",
                  }}
                >
                  {rackItems.map((item) => (
                    <li
                      key={item.uid}
                      style={{
                        background: "var(--secondary)",
                        border: "1px solid var(--border)",
                        padding: "14px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "12px",
                      }}
                    >
                      <div>
                        <span
                          style={{
                            fontSize: "10px",
                            letterSpacing: "2px",
                            color: "var(--gold)",
                          }}
                        >
                          {item.occasion}
                        </span>
                        <div style={{ fontSize: "15px", marginTop: "4px" }}>
                          {item.title}
                        </div>
                        <div
                          style={{
                            fontSize: "13px",
                            color: "var(--light-gold)",
                            marginTop: "4px",
                          }}
                        >
                          {item.price}
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.title}`}
                        onClick={() => handleRemoveFromRack(item.uid)}
                        style={{
                          background: "transparent",
                          border: "none",
                          color: "var(--muted)",
                          cursor: "pointer",
                        }}
                      >
                        <Trash2 size={17} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {rackItems.length > 0 && (
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: "16px" }}>
                <button
                  type="button"
                  className="sr-btn sr-btn-gold"
                  style={{ width: "100%" }}
                  onClick={() => {
                    setRackItems([]);
                    setRackOpen(false);
                  }}
                >
                  Clear Rack &amp; Continue Browsing
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
