import { motion } from "framer-motion";

export default function ThreadOfGold() {
  return (
    <section id="thread" className="sr-thread">
      <motion.div
        className="sr-thread-image"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
      >
        <img
          src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=1000&auto=format&fit=crop"
          alt="Pure gold zari threads woven into crimson Kanchipuram silk"
          loading="lazy"
        />
      </motion.div>

      <motion.div
        className="sr-thread-content"
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
      >
        <span className="sr-eyebrow">The Alchemy of Zari</span>
        <h2>
          A Thread of <span>Pure Gold</span>
        </h2>
        <h3>Crafted in Surat, Woven in Kanchipuram</h3>
        <p>
          Authentic Kanchipuram zari begins with a fine red silk core wrapped
          in flattened pure silver wire and electroplated with 24-karat gold.
          Unlike metallic synthetics, real zari deepens in warmth over decades
          and never tarnishes the silk.
        </p>

        <div className="sr-thread-details">
          <p>
            <strong>Core Filament:</strong> 57% pure silver &amp; 0.6% 24K gold
            over twisted mulberry silk.
          </p>
          <p>
            <strong>Silk Twist:</strong> Three-ply 20/22 denier warp for
            unmatched drape and structural richness.
          </p>
          <p>
            <strong>Certification:</strong> Silk Mark &amp; Handloom Mark
            authenticated for every StyleRack weave.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
