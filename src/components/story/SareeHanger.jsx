import { motion } from "framer-motion";

export default function SareeHanger({ saree, isSelected, isDimmed, onSelect }) {
  return (
    <motion.button
      type="button"
      className={`hr-saree-hanger${isSelected ? " is-selected" : ""}${
        isDimmed ? " is-dimmed" : ""
      }`}
      onClick={() => onSelect(saree)}
      animate={isSelected ? { y: -16, scale: 1.07 } : { y: 0, scale: 1 }}
      whileHover={!isSelected ? { y: -7, scale: 1.03 } : undefined}
      transition={{ type: "spring", stiffness: 250, damping: 24 }}
      aria-pressed={isSelected}
    >
      {/* Brass Hanger Hook & Wooden/Gold Shoulder Bar */}
      <div className="hr-hanger-hook" aria-hidden="true" />
      <div className="hr-hanger-bar" aria-hidden="true" />

      {/* Vertically Hanging Real Saree Textile */}
      <div className="hr-fabric-drape">
        <img
          src={saree.image}
          alt={`${saree.name} — ${saree.origin}`}
          loading="lazy"
          draggable={false}
        />
        <div className="hr-fabric-folds" aria-hidden="true" />
        <div
          className="hr-fabric-border"
          style={{
            background: `linear-gradient(90deg, ${saree.borderHex}, ${saree.bodyHex} 38%, ${saree.borderHex})`,
          }}
          aria-hidden="true"
        />
      </div>

      <div className="hr-hanger-label">
        <span>{saree.collection}</span>
        <h3>{saree.name}</h3>
        <small>{saree.origin}</small>
      </div>
    </motion.button>
  );
}
