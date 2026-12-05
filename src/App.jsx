import { useEffect, useState } from "react";
import { X, Trash2, Plus, Minus, CheckCircle2 } from "lucide-react";
import Loader from "./components/story/Loader";
import Navbar from "./components/story/Navbar";
import Hero from "./components/story/Hero";
import History from "./components/story/History";
import TempleInspiration from "./components/story/TempleInspiration";
import ThreadOfGold from "./components/story/ThreadOfGold";
import SareeRail from "./components/story/SareeRail";
import SareeStory from "./components/story/SareeStory";
import Ceremonies from "./components/story/Ceremonies";
import Footer from "./components/story/Footer";
import GoldParticles from "./components/3d/Goldparticles";
import TempleScene from "./components/3d/TempleScene";
import SareeCustomizer from "./components/3d/SareeCustomizer";
import { getSareeById } from "./data/sareeStories";

function parseStoryIdFromHash() {
  const hash = window.location.hash || "";
  const match = hash.match(/^#saree-story\/([^/?#]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  const [trolleyItems, setTrolleyItems] = useState([]);
  const [trolleyOpen, setTrolleyOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [activeStoryId, setActiveStoryId] = useState(() => parseStoryIdFromHash());
  const [customPalette, setCustomPalette] = useState({
    bodyColor: "#800020",
    borderColor: "#D4AF37",
  });

  useEffect(() => {
    const handleHashChange = () => {
      const nextId = parseStoryIdFromHash();
      setActiveStoryId(nextId);
      if (nextId) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleOpenStory = (id) => {
    window.location.hash = `#saree-story/${encodeURIComponent(id)}`;
  };

  const handleCloseStory = () => {
    window.location.hash = "#heirloom-rail";
    setActiveStoryId(null);
    setTimeout(() => {
      document.getElementById("heirloom-rail")?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  const handleAddToTrolley = (item) => {
    setOrderPlaced(false);
    setTrolleyItems((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.key === (item.key || item.id));
      if (existingIndex !== -1) {
        return prev.map((entry, idx) =>
          idx === existingIndex ? { ...entry, qty: entry.qty + 1 } : entry
        );
      }
      return [
        ...prev,
        {
          ...item,
          key: item.key || item.id,
          qty: 1,
        },
      ];
    });
    setTrolleyOpen(true);
  };

  const handleAddCustomSaree = () => {
    const key = `custom-${customPalette.bodyColor}-${customPalette.borderColor}`;
    handleAddToTrolley({
      id: "custom-saree",
      key,
      title: `Custom Saree (${customPalette.bodyColor} / ${customPalette.borderColor})`,
      occasion: "BESPOKE 3D WEAVE",
      price: "₹52,000",
      priceValue: 52000,
      swatch: customPalette,
    });
  };

  const handleUpdateQty = (key, delta) => {
    setTrolleyItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveFromTrolley = (key) => {
    setTrolleyItems((prev) => prev.filter((item) => item.key !== key));
  };

  const totalCount = trolleyItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = trolleyItems.reduce(
    (sum, item) => sum + (item.priceValue || 0) * item.qty,
    0
  );

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--cream)" }}>
      <Loader />
      <Navbar cartCount={totalCount} onCartClick={() => setTrolleyOpen(true)} />

      {activeStoryId ? (
        <main>
          <SareeStory
            saree={getSareeById(activeStoryId)}
            onBack={handleCloseStory}
            onAddToTrolley={handleAddToTrolley}
          />
        </main>
      ) : (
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

          <SareeRail
            onAddToTrolley={handleAddToTrolley}
            onOpenStory={handleOpenStory}
          />

          <Ceremonies onAddToRack={handleAddToTrolley} />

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
                Add Custom Weave to Trolley — ₹52,000
              </button>
            </div>
          </div>
        </main>
      )}

      <Footer />

      {trolleyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Your Heritage Trolley"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(10, 5, 3, 0.75)",
            display: "flex",
            justifyContent: "flex-end",
          }}
          onClick={() => setTrolleyOpen(false)}
        >
          <aside
            style={{
              width: "min(420px, 94vw)",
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
                  Heritage Trolley ({totalCount})
                </h2>
                <button
                  type="button"
                  aria-label="Close trolley"
                  onClick={() => setTrolleyOpen(false)}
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

              {orderPlaced ? (
                <div
                  style={{
                    marginTop: "36px",
                    padding: "24px",
                    background: "var(--secondary)",
                    border: "1px solid var(--gold)",
                    textAlign: "center",
                  }}
                >
                  <CheckCircle2
                    size={36}
                    style={{ color: "var(--gold)", margin: "0 auto 12px" }}
                  />
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "26px",
                      color: "var(--light-gold)",
                      margin: "0 0 10px",
                    }}
                  >
                    Weave Request Confirmed
                  </h3>
                  <p style={{ color: "var(--muted)", fontSize: "13px", lineHeight: 1.7 }}>
                    Thank you! Our Kanchipuram master weavers have received your
                    trolley selection and will prepare your loom certificate.
                  </p>
                </div>
              ) : trolleyItems.length === 0 ? (
                <p style={{ color: "var(--muted)", marginTop: "28px", fontSize: "14px" }}>
                  Your trolley is currently empty. Add a ceremonial weave or
                  design your own 3D heritage saree.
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
                    maxHeight: "58vh",
                    overflowY: "auto",
                  }}
                >
                  {trolleyItems.map((item) => (
                    <li
                      key={item.key}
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
                      <div style={{ flex: 1 }}>
                        <span
                          style={{
                            fontSize: "10px",
                            letterSpacing: "2px",
                            color: "var(--gold)",
                          }}
                        >
                          {item.occasion}
                        </span>
                        <div
                          style={{
                            fontSize: "15px",
                            marginTop: "4px",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          {item.swatch && (
                            <span
                              style={{
                                width: "16px",
                                height: "16px",
                                borderRadius: "50%",
                                flexShrink: 0,
                                background: `linear-gradient(90deg, ${item.swatch.bodyColor} 60%, ${item.swatch.borderColor} 60%)`,
                                border: "1px solid var(--gold)",
                              }}
                            />
                          )}
                          <span>{item.title}</span>
                        </div>
                        <div
                          style={{
                            fontSize: "13px",
                            color: "var(--light-gold)",
                            marginTop: "6px",
                          }}
                        >
                          {item.price}
                        </div>
                        <div
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "10px",
                            marginTop: "10px",
                            border: "1px solid var(--border)",
                            padding: "4px 8px",
                          }}
                        >
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.title}`}
                            onClick={() => handleUpdateQty(item.key, -1)}
                            style={{
                              background: "transparent",
                              border: "none",
                              color: "var(--cream)",
                              cursor: "pointer",
                              display: "inline-flex",
                            }}
                          >
                            <Minus size={14} />
                          </button>
                          <span style={{ fontSize: "13px", minWidth: "16px", textAlign: "center" }}>
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.title}`}
                            onClick={() => handleUpdateQty(item.key, 1)}
                            style={{
                              background: "transparent",
                              border: "none",
                              color: "var(--cream)",
                              cursor: "pointer",
                              display: "inline-flex",
                            }}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.title}`}
                        onClick={() => handleRemoveFromTrolley(item.key)}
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

            {trolleyItems.length > 0 && !orderPlaced && (
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: "16px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "14px",
                  }}
                >
                  <span style={{ color: "var(--muted)", fontSize: "13px" }}>
                    Estimated Subtotal
                  </span>
                  <strong style={{ color: "var(--gold)", fontSize: "18px" }}>
                    ₹{subtotal.toLocaleString("en-IN")}
                  </strong>
                </div>
                <button
                  type="button"
                  className="sr-btn sr-btn-gold"
                  style={{ width: "100%", marginBottom: "10px" }}
                  onClick={() => {
                    setTrolleyItems([]);
                    setOrderPlaced(true);
                  }}
                >
                  Confirm Weave Order
                </button>
                <button
                  type="button"
                  className="sr-btn sr-btn-outline"
                  style={{ width: "100%", padding: "10px 16px" }}
                  onClick={() => setTrolleyItems([])}
                >
                  Clear Trolley
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
