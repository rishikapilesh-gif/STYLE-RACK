const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="sr-footer">
      <div className="sr-footer-main">
        <div>
          <a href="#top" className="sr-logo">
            STYLE<span>RACK</span>
          </a>
          <p className="sr-footer-tagline" style={{ marginTop: "12px" }}>
            Heritage Weaves • Kanchipuram
          </p>
          <p style={{ maxWidth: "360px", lineHeight: 1.8, marginTop: "10px" }}>
            Preserving the sacred geometry of South Indian handloom silk through
            bespoke weaves, pure zari, and timeless craftsmanship.
          </p>
        </div>

        <div className="sr-footer-links">
          <h3>Heritage</h3>
          <a href="#history">The Lineage</a>
          <a href="#temple">Temple Motifs</a>
          <a href="#thread">Thread of Gold</a>
          <a href="#ceremonies">Ceremonial Editions</a>
        </div>

        <div className="sr-footer-links">
          <h3>Atelier</h3>
          <a href="#customizer">Saree Customizer</a>
          <a href="#temple-3d">3D Temple Showcase</a>
          <a href="/rail-atelier.html">Style Rail (HTML/CSS)</a>
          <a href="#top">Back to Top</a>
        </div>
      </div>

      <div className="sr-footer-bottom">
        <p>© {CURRENT_YEAR} StyleRack Heritage Weaves. All rights reserved.</p>
        <p>Handwoven in Kanchipuram • Pure Mulberry Silk &amp; 24K Zari</p>
      </div>
    </footer>
  );
}
