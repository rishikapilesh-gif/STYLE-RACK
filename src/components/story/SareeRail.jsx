import { useMemo, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { COLLECTION_FILTERS, SAREE_COLLECTION } from "../../data/sareeCollection";
import SareeFilters from "./SareeFilters";
import SareeHanger from "./SareeHanger";
import SareePresentation from "./SareePresentation";
import SareeVideo from "./SareeVideo";
import "./saree-rail.css";

export default function SareeRail({ onAddToTrolley }) {
  const trackRef = useRef(null);
  const dragRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, didDrag: false });
  const [activeFilter, setActiveFilter] = useState("All Sarees");
  const [selectedSaree, setSelectedSaree] = useState(null);

  const visibleSarees = useMemo(() => {
    if (activeFilter === "All Sarees") return SAREE_COLLECTION;
    return SAREE_COLLECTION.filter((item) => item.categories.includes(activeFilter));
  }, [activeFilter]);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setSelectedSaree(null);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const scrollRail = (direction) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: direction * 300, behavior: "smooth" });
  };

  const handleMouseDown = (e) => {
    if (!trackRef.current) return;
    dragRef.current = {
      isDown: true,
      startX: e.pageX - trackRef.current.offsetLeft,
      scrollLeft: trackRef.current.scrollLeft,
      didDrag: false,
    };
  };

  const handleMouseMove = (e) => {
    if (!dragRef.current.isDown || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const delta = x - dragRef.current.startX;
    if (Math.abs(delta) > 6) {
      dragRef.current.didDrag = true;
    }
    trackRef.current.scrollLeft = dragRef.current.scrollLeft - delta;
  };

  const handleMouseEnd = () => {
    dragRef.current.isDown = false;
  };

  const handleSelectSaree = (saree) => {
    if (dragRef.current.didDrag) return;
    setSelectedSaree((prev) => (prev?.id === saree.id ? null : saree));
  };

  return (
    <section id="heirloom-rail" className="hr-section">
      <div className="hr-header">
        <span className="sr-eyebrow">Heritage Boutique Wardrobe</span>
        <h2>
          THE <span>HEIRLOOM</span> RAIL
        </h2>
        <p className="hr-subtitle">
          An endless story, woven one thread at a time.
        </p>
        <p className="hr-instruction">
          Drag, swipe, or browse our 16 regional Indian weaves. Select any
          hanging saree to lift it from the rail and scan its provenance QR tag.
        </p>
      </div>

      <div className="hr-wardrobe-wrap">
        <div className="hr-toolbar">
          <SareeFilters
            filters={COLLECTION_FILTERS}
            activeFilter={activeFilter}
            onChange={handleFilterChange}
          />

          <div className="hr-controls-row">
            <button
              type="button"
              className="hr-nav-btn"
              aria-label="Previous sarees"
              onClick={() => scrollRail(-1)}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="hr-nav-btn"
              aria-label="Next sarees"
              onClick={() => scrollRail(1)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Physical Boutique Wardrobe Rail */}
        <div className="hr-wardrobe-assembly">
          <div className="hr-wall-bracket hr-bracket-left" aria-hidden="true" />
          <div className="hr-wall-bracket hr-bracket-right" aria-hidden="true" />
          <div className="hr-brass-rod" aria-hidden="true" />

          {visibleSarees.length === 0 ? (
            <div className="hr-empty-state">
              <p>No sarees matched this filter. Select &ldquo;All Sarees&rdquo; to view the full collection.</p>
            </div>
          ) : (
            <div
              ref={trackRef}
              className="hr-track"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseEnd}
              onMouseLeave={handleMouseEnd}
            >
              {visibleSarees.map((saree) => (
                <SareeHanger
                  key={saree.id}
                  saree={saree}
                  isSelected={selectedSaree?.id === saree.id}
                  isDimmed={Boolean(selectedSaree && selectedSaree.id !== saree.id)}
                  onSelect={handleSelectSaree}
                />
              ))}
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          {selectedSaree && (
            <SareePresentation
              saree={selectedSaree}
              onClose={() => setSelectedSaree(null)}
              onAddToTrolley={onAddToTrolley}
            />
          )}
        </AnimatePresence>

        <SareeVideo />
      </div>
    </section>
  );
}
