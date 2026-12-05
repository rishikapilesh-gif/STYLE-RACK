import { motion } from "framer-motion";
import { X, ExternalLink, ShoppingBag } from "lucide-react";

export default function SareePresentation({ saree, onClose, onAddToTrolley }) {
  if (!saree) return null;

  return (
    <motion.div
      key={saree.id}
      className="hr-presentation"
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 14 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <button
        type="button"
        className="hr-close-btn"
        aria-label="Return to wardrobe rail"
        onClick={onClose}
      >
        <X size={18} />
      </button>

      <div className="hr-presentation-grid">
        <div className="hr-presentation-photo">
          <img src={saree.image} alt={saree.name} />
        </div>

        <div className="hr-presentation-info">
          <span className="sr-eyebrow">
            {saree.collection} • {saree.uniqueCode}
          </span>
          <h3>{saree.name}</h3>
          <p className="hr-presentation-desc">{saree.description}</p>

          <div className="hr-meta-grid">
            <div className="hr-meta-item">
              <span>Origin</span>
              <strong>{saree.origin}</strong>
            </div>
            <div className="hr-meta-item">
              <span>Fabric</span>
              <strong>{saree.fabric}</strong>
            </div>
            <div className="hr-meta-item">
              <span>Colour</span>
              <strong>{saree.colour}</strong>
            </div>
            <div className="hr-meta-item">
              <span>Weaving &amp; Zari</span>
              <strong>{saree.zariDetails}</strong>
            </div>
          </div>

          <div className="hr-presentation-footer">
            {/* Physical Boutique Ivory & Antique-Gold QR Tag */}
            <a
              href={saree.storyPath}
              target="_blank"
              rel="noopener noreferrer"
              className="hr-boutique-qr-tag"
              title={`Open ${saree.name} story`}
            >
              <div className="hr-qr-punch" aria-hidden="true" />
              <div className="hr-qr-box">
                <img
                  src={saree.qrPath}
                  alt={`QR Code for ${saree.name} (${saree.uniqueCode})`}
                />
              </div>
              <div className="hr-qr-copy">
                <span className="hr-qr-code-id">{saree.uniqueCode}</span>
                <strong>SCAN TO DISCOVER ITS STORY</strong>
                <small>{saree.origin}</small>
              </div>
            </a>

            <div className="hr-presentation-actions">
              <a
                href={saree.storyPath}
                target="_blank"
                rel="noopener noreferrer"
                className="sr-btn sr-btn-gold"
              >
                <ExternalLink size={15} style={{ marginRight: "8px" }} />
                Read Heritage Story
              </a>

              <button
                type="button"
                className="sr-btn sr-btn-outline"
                onClick={() =>
                  onAddToTrolley?.({
                    id: saree.id,
                    occasion: saree.collection.toUpperCase(),
                    title: saree.name,
                    price: saree.price,
                    priceValue: saree.priceValue,
                  })
                }
              >
                <ShoppingBag size={15} style={{ marginRight: "8px" }} />
                Add to Trolley • {saree.price}
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
