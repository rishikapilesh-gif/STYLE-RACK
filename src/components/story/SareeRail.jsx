import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, QrCode, ExternalLink, ShoppingBag } from "lucide-react";
import QRCode from "qrcode";
import { SAREE_STORIES, getStoryShareUrl } from "../../data/sareeStories";
import "./saree-rail.css";

export default function SareeRail({ onAddToTrolley, onOpenStory }) {
  const trackRef = useRef(null);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0, didDrag: false });
  const [selectedSaree, setSelectedSaree] = useState(null);
  const [qrMap, setQrMap] = useState({});

  useEffect(() => {
    let active = true;
    Promise.all(
      SAREE_STORIES.map(async (saree) => {
        const url = getStoryShareUrl(saree.id);
        const dataUrl = await QRCode.toDataURL(url, {
          width: 180,
          margin: 1,
          color: {
            dark: "#1A0F0A",
            light: "#F5EAD8",
          },
        });
        return [saree.id, dataUrl];
      })
    ).then((entries) => {
      if (active) {
        setQrMap(Object.fromEntries(entries));
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const scrollByAmount = (direction) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 260,
      behavior: "smooth",
    });
  };

  const handleMouseDown = (e) => {
    if (!trackRef.current) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - trackRef.current.offsetLeft,
      scrollLeft: trackRef.current.scrollLeft,
      didDrag: false,
    };
  };

  const handleMouseMove = (e) => {
    if (!dragState.current.isDown || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = x - dragState.current.startX;
    if (Math.abs(walk) > 6) {
      dragState.current.didDrag = true;
    }
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    dragState.current.isDown = false;
  };

  const handleSelectSaree = (saree) => {
    if (dragState.current.didDrag) return;
    setSelectedSaree((prev) => (prev?.id === saree.id ? null : saree));
  };

  return (
    <section id="heirloom-rail" className="hr-section">
      <div className="hr-header">
        <span className="sr-eyebrow">The Heirloom Rail — Every Saree Has a Story</span>
        <h2>
          The <span>Heirloom</span> Rail
        </h2>
        <p className="hr-subtitle">Beyond the weave, there is a story.</p>
        <p className="hr-instruction">
          Drag, swipe, or use the arrows to browse the wardrobe. Select any
          hanging saree to inspect its weave and QR heritage tag.
        </p>
      </div>

      <div className="hr-wardrobe-wrap">
        <div className="hr-controls-row">
          <button
            type="button"
            className="hr-nav-btn"
            aria-label="Scroll rail left"
            onClick={() => scrollByAmount(-1)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="hr-nav-btn"
            aria-label="Scroll rail right"
            onClick={() => scrollByAmount(1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="hr-rail-assembly">
          <div className="hr-brass-rod" aria-hidden="true" />

          <div
            ref={trackRef}
            className="hr-track"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
          >
            {SAREE_STORIES.map((saree) => {
              const isSelected = selectedSaree?.id === saree.id;
              const isDimmed = Boolean(selectedSaree && !isSelected);

              return (
                <motion.button
                  key={saree.id}
                  type="button"
                  className={`hr-saree-hanger${isSelected ? " is-selected" : ""}${
                    isDimmed ? " is-dimmed" : ""
                  }`}
                  onClick={() => handleSelectSaree(saree)}
                  animate={
                    isSelected
                      ? { y: -14, scale: 1.06 }
                      : { y: 0, scale: 1 }
                  }
                  whileHover={!isSelected ? { y: -6, scale: 1.02 } : undefined}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <div className="hr-hanger-hook" aria-hidden="true" />
                  <div className="hr-hanger-bar" aria-hidden="true" />

                  <div className="hr-drape">
                    <img src={saree.image} alt={saree.name} loading="lazy" draggable={false} />
                    <div className="hr-drape-pleats" aria-hidden="true" />
                    <div
                      className="hr-zari-hem"
                      style={{
                        background: `linear-gradient(90deg, ${saree.borderHex}, ${saree.bodyHex} 35%, ${saree.borderHex})`,
                      }}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="hr-saree-caption">
                    <span>{saree.collection}</span>
                    <h3>{saree.name}</h3>
                    <small>{saree.origin}</small>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {selectedSaree && (
            <motion.div
              key={selectedSaree.id}
              className="hr-detail-panel"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <button
                type="button"
                className="hr-close-btn"
                aria-label="Close selected saree"
                onClick={() => setSelectedSaree(null)}
              >
                <X size={18} />
              </button>

              <div className="hr-detail-grid">
                <div className="hr-detail-image">
                  <img src={selectedSaree.image} alt={selectedSaree.name} />
                </div>

                <div className="hr-detail-body">
                  <span className="sr-eyebrow">
                    {selectedSaree.collection} • {selectedSaree.uniqueCode}
                  </span>
                  <h3>{selectedSaree.name}</h3>
                  <p className="hr-detail-desc">{selectedSaree.description}</p>

                  <div className="hr-meta-grid">
                    <div className="hr-meta-item">
                      <span>Weaving Region</span>
                      <strong>{selectedSaree.origin}</strong>
                    </div>
                    <div className="hr-meta-item">
                      <span>Fabric Type</span>
                      <strong>{selectedSaree.fabric}</strong>
                    </div>
                    <div className="hr-meta-item">
                      <span>Main Colour</span>
                      <strong>{selectedSaree.colour}</strong>
                    </div>
                    <div className="hr-meta-item">
                      <span>Zari &amp; Border</span>
                      <strong>{selectedSaree.zariDetails}</strong>
                    </div>
                  </div>

                  <div className="hr-detail-bottom">
                    <div className="hr-qr-tag">
                      <div className="hr-qr-frame">
                        {qrMap[selectedSaree.id] ? (
                          <img
                            src={qrMap[selectedSaree.id]}
                            alt={`Scannable QR code for ${selectedSaree.name}`}
                          />
                        ) : (
                          <QrCode size={72} color="#1A0F0A" />
                        )}
                      </div>
                      <div className="hr-qr-meta">
                        <span>Heritage QR Tag</span>
                        <strong>{selectedSaree.uniqueCode}</strong>
                        <small>Scan with phone to open story</small>
                      </div>
                    </div>

                    <div className="hr-detail-actions">
                      <button
                        type="button"
                        className="sr-btn sr-btn-gold"
                        onClick={() => onOpenStory?.(selectedSaree.id)}
                      >
                        <ExternalLink size={15} style={{ marginRight: "8px" }} />
                        Open Digital Story
                      </button>

                      <button
                        type="button"
                        className="sr-btn sr-btn-outline"
                        onClick={() =>
                          onAddToTrolley?.({
                            id: selectedSaree.id,
                            occasion: selectedSaree.collection.toUpperCase(),
                            title: selectedSaree.name,
                            price: selectedSaree.price,
                            priceValue: selectedSaree.priceValue,
                          })
                        }
                      >
                        <ShoppingBag size={15} style={{ marginRight: "8px" }} />
                        Add to Trolley • {selectedSaree.price}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
