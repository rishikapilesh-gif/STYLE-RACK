import { motion } from "framer-motion";

const HISTORY_CHAPTERS = [
  {
    number: "01",
    title: "Royal Patronage",
    description:
      "For over four centuries, master weavers of Kanchipuram have woven ceremonial silks for temple deities and South Indian royalty.",
  },
  {
    number: "02",
    title: "Three-Shuttle Korvai",
    description:
      "Two weavers operate three shuttles in unison, interlocking a contrasting border onto the silk body with an unbreakable joint.",
  },
  {
    number: "03",
    title: "Pure Mulberry Silk",
    description:
      "Each warp uses three-ply twisted mulberry silk from Karnataka, giving the drape its unmistakable weight, lustre, and longevity.",
  },
  {
    number: "04",
    title: "Heirloom Craft",
    description:
      "A single bridal Kanjeevaram takes between 15 and 45 days on a wooden throw-shuttle loom—never rushed, never replicated.",
  },
];

export default function History() {
  return (
    <section id="history" className="sr-section">
      <div className="sr-section-heading">
        <span className="sr-eyebrow">Four Centuries of Craft</span>
        <h2>
          The <span>Lineage</span> of the Loom
        </h2>
        <p>
          Every StyleRack saree carries the rhythm of hand-thrown shuttles and
          generations of unbroken weaving mastery.
        </p>
      </div>

      <div className="sr-history-grid">
        {HISTORY_CHAPTERS.map((item, idx) => (
          <motion.article
            key={item.number}
            className="sr-history-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <span className="sr-number">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
