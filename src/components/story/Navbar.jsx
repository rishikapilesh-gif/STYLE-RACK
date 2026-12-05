import { useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";

export default function Navbar({ cartCount = 0, onCartClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sr-navbar">
      <a href="#top" className="sr-logo">
        STYLE<span>RACK</span>
      </a>

      <button
        type="button"
        className="sr-menu-toggle"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <nav className={`sr-nav-links${menuOpen ? " active" : ""}`}>
        <a href="#history" onClick={handleLinkClick}>
          Heritage
        </a>
        <a href="#temple" onClick={handleLinkClick}>
          Temple Motifs
        </a>
        <a href="#thread" onClick={handleLinkClick}>
          Thread of Gold
        </a>
        <a href="#ceremonies" onClick={handleLinkClick}>
          Ceremonies
        </a>
        <a href="#customizer" onClick={handleLinkClick}>
          Customizer
        </a>
        <a href="/rail-atelier.html" onClick={handleLinkClick}>
          Style Rail
        </a>
      </nav>

      <button
        type="button"
        className="sr-cart"
        onClick={onCartClick}
        style={{
          background: "transparent",
          border: "1px solid var(--border)",
          padding: "8px 14px",
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          cursor: "pointer",
        }}
        aria-label="Open trolley"
      >
        <ShoppingBag size={16} />
        <span>Trolley ({cartCount})</span>
      </button>
    </header>
  );
}
