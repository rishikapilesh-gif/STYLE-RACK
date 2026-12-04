import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="sr-hero">
      <motion.div
        className="sr-hero-content"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <span className="sr-eyebrow">Est. Kanchipuram • Handloom Atelier</span>
        <h1>
          Woven in <span>Sacred Gold</span> &amp; Living Heritage
        </h1>
        <p>
          Heirloom Kanchipuram silk sarees crafted on traditional pit looms,
          uniting temple architecture with pure 24K zari.
        </p>

        <div className="sr-hero-buttons">
          <a href="#ceremonies" className="sr-btn sr-btn-gold">
            Explore Ceremonies
          </a>
          <a href="#customizer" className="sr-btn sr-btn-outline">
            Design Your Saree
          </a>
        </div>
      </motion.div>

      <motion.a
        href="#history"
        className="sr-scroll"
        animate={{ y: [0, 7, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
      >
        <span>SCROLL TO DISCOVER</span>
        <div style={{ marginTop: "6px", display: "flex", justifyContent: "center" }}>
          <ChevronDown size={16} />
        </div>
      </motion.a>
    </section>
  );
}
