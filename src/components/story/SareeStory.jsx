import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import QRCode from "qrcode";
import { getStoryShareUrl } from "../../data/sareeStories";
import "./saree-rail.css";

export default function SareeStory({ saree, onBack, onAddToTrolley }) {
  const [qrDataUrl, setQrDataUrl] = useState("");

  useEffect(() => {
    if (!saree) return;
    let active = true;
    const shareUrl = getStoryShareUrl(saree.id);
    QRCode.toDataURL(shareUrl, {
      width: 180,
      margin: 1,
      color: {
        dark: "#1A0F0A",
        light: "#F5EAD8",
      },
    }).then((url) => {
      if (active) setQrDataUrl(url);
    });
    return () => {
      active = false;
    };
  }, [saree]);

  if (!saree) {
    return (
      <section className="hs-page">
        <div className="hs-container">
          <button type="button" className="hs-back-btn" onClick={onBack}>
            <ArrowLeft size={16} />
            Return to The Heirloom Rail
          </button>
          <div className="hs-block">
            <span className="sr-eyebrow">Heritage Archive</span>
            <h2>Saree Story Not Found</h2>
            <p>
              The requested saree identifier could not be found in the current
              archive. Return to The Heirloom Rail to browse all weaves.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <motion.section
      className="hs-page"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="hs-container">
        <button type="button" className="hs-back-btn" onClick={onBack}>
          <ArrowLeft size={16} />
          Back to The Heirloom Rail
        </button>

        {/* A. SAREE IDENTITY */}
        <div className="hs-identity">
          <div className="hs-identity-img">
            <img src={saree.image} alt={saree.name} />
          </div>

          <div className="hs-identity-info">
            <span className="sr-eyebrow">
              Digital Heritage Certificate • {saree.uniqueCode}
            </span>
            <h1>{saree.name}</h1>
            <p className="hr-detail-desc">{saree.description}</p>

            <div className="hr-meta-grid">
              <div className="hr-meta-item">
                <span>Collection</span>
                <strong>{saree.collection}</strong>
              </div>
              <div className="hr-meta-item">
                <span>Origin</span>
                <strong>{saree.origin}</strong>
              </div>
              <div className="hr-meta-item">
                <span>Main Fabric</span>
                <strong>{saree.fabric}</strong>
              </div>
              <div className="hr-meta-item">
                <span>Main Colour</span>
                <strong>{saree.colour}</strong>
              </div>
            </div>

            <div className="hr-detail-bottom">
              <div className="hr-qr-tag">
                <div className="hr-qr-frame">
                  {qrDataUrl && (
                    <img
                      src={qrDataUrl}
                      alt={`QR code for ${saree.name}`}
                    />
                  )}
                </div>
                <div className="hr-qr-meta">
                  <span>Shareable Story QR</span>
                  <strong>{saree.uniqueCode}</strong>
                  <small>Direct link to this saree&apos;s story</small>
                </div>
              </div>

              <button
                type="button"
                className="sr-btn sr-btn-gold"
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

        {/* B, C, D, E, F */}
        <div className="hs-sections-grid">
          <article className="hs-block">
            <span className="sr-eyebrow">B. The Story Behind the Weave</span>
            <h2>Cultural Lineage</h2>
            <p>{saree.heritageStory}</p>
          </article>

          <article className="hs-block">
            <span className="sr-eyebrow">C. Craftsmanship</span>
            <h2>Technique &amp; Zari Work</h2>
            <p>{saree.weavingTechnique}</p>
            <p style={{ marginTop: "12px", color: "var(--light-gold)" }}>
              <strong>Border &amp; Zari:</strong> {saree.zariDetails}
            </p>
          </article>

          <article className="hs-block">
            <span className="sr-eyebrow">D. Meaning Behind the Design</span>
            <h2>Motifs &amp; Palette</h2>
            <p>{saree.motifStory}</p>
          </article>

          <article className="hs-block">
            <span className="sr-eyebrow">F. Preserving the Heritage</span>
            <h2>Care &amp; Storage</h2>
            <ul className="hs-care-list">
              {saree.careInstructions.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </article>

          <article className="hs-artisan-card">
            <img
              className="hs-artisan-photo"
              src={saree.artisanInformation.photo}
              alt={saree.artisanInformation.name}
            />
            <div>
              <span className="sr-eyebrow">E. The Artisan&apos;s Story</span>
              {saree.artisanInformation.isSample && (
                <span className="hs-sample-badge">Sample Demonstration Data</span>
              )}
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "30px",
                  color: "var(--light-gold)",
                  margin: "8px 0 4px",
                }}
              >
                {saree.artisanInformation.name}
              </h2>
              <p style={{ color: "var(--gold)", fontSize: "13px", marginBottom: "10px" }}>
                {saree.artisanInformation.role} • {saree.artisanInformation.location}
              </p>
              <p style={{ color: "var(--muted)", fontSize: "14px", lineHeight: 1.8 }}>
                {saree.artisanInformation.story}
              </p>
            </div>
          </article>
        </div>
      </div>
    </motion.section>
  );
}
