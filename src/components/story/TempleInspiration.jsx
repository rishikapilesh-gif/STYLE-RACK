import { motion } from "framer-motion";

const TEMPLE_MOTIFS = [
  {
    title: "Gopuram Borders",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=900&auto=format&fit=crop",
    description:
      "Stepped temple spires translated into serrated zari borders that frame the drape with architectural precision.",
  },
  {
    title: "Yali & Mayil",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&auto=format&fit=crop",
    description:
      "Mythical temple guardians and dancing peacocks woven in raised gold thread across the pallu and border.",
  },
  {
    title: "Rudraksha & Chakra",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=900&auto=format&fit=crop",
    description:
      "Sacred geometric beads and solar wheels repeated in rhythmic intervals, symbolizing protection and eternity.",
  },
];

export default function TempleInspiration() {
  return (
    <section id="temple" className="sr-section sr-temple">
      <div className="sr-section-heading">
        <span className="sr-eyebrow">Sacred Geometry</span>
        <h2>
          Inspired by <span>Dravidian</span> Temples
        </h2>
        <p>
          Stone carvings from Ekambareswarar and Kailasanathar temples find a
          second life in silk and gold.
        </p>
      </div>

      <div className="sr-motif-grid">
        {TEMPLE_MOTIFS.map((motif, idx) => (
          <motion.article
            key={motif.title}
            className="sr-motif-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.12 }}
          >
            <img src={motif.image} alt={motif.title} loading="lazy" />
            <div className="sr-motif-info">
              <h3>{motif.title}</h3>
              <p>{motif.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
