import { motion } from "framer-motion";

const CEREMONIES = [
  {
    id: "muhurtham",
    occasion: "THE MUHURTHAM",
    title: "Koorai Crimson & Gold",
    price: "₹48,500",
    priceValue: 48500,
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900&auto=format&fit=crop",
    description:
      "Traditional bridal vermilion silk with a grand korvai temple border and rich gold zari pallu.",
  },
  {
    id: "reception",
    occasion: "EVENING RECEPTION",
    title: "Midnight Emerald Zari",
    price: "₹42,000",
    priceValue: 42000,
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=900&auto=format&fit=crop",
    description:
      "Deep forest-emerald silk illuminated by antique gold floral buttas and a sculpted peacock border.",
  },
  {
    id: "festive",
    occasion: "SACRED FESTIVALS",
    title: "Saffron Marigold Weave",
    price: "₹36,000",
    priceValue: 36000,
    image:
      "https://images.unsplash.com/photo-1583391733981-8b530b760347?w=900&auto=format&fit=crop",
    description:
      "Luminous turmeric-gold body contrasted with a royal maroon border for auspicious mornings.",
  },
];

export default function Ceremonies({ onAddToRack }) {
  return (
    <section id="ceremonies" className="sr-section">
      <div className="sr-section-heading">
        <span className="sr-eyebrow">Curated Editions</span>
        <h2>
          Woven for <span>Sacred</span> Ceremonies
        </h2>
        <p>
          Select an heirloom edition for your celebration, or customize your own
          palette below.
        </p>
      </div>

      <div className="sr-ceremony-grid">
        {CEREMONIES.map((ceremony, idx) => (
          <motion.article
            key={ceremony.id}
            className="sr-ceremony-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.12 }}
          >
            <img src={ceremony.image} alt={ceremony.title} loading="lazy" />
            <div className="sr-ceremony-info">
              <span>{ceremony.occasion}</span>
              <h3>{ceremony.title}</h3>
              <p>{ceremony.description}</p>
              <div
                style={{
                  marginTop: "18px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <strong style={{ color: "var(--gold)", fontSize: "15px" }}>
                  {ceremony.price}
                </strong>
                <button
                  type="button"
                  className="sr-btn sr-btn-outline"
                  style={{ padding: "10px 16px" }}
                  onClick={() => onAddToRack?.(ceremony)}
                >
                  Add to Trolley
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
