import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";
import { SAREE_COLLECTION } from "../src/data/sareeCollection.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const QR_DIR = path.join(ROOT, "public", "qr");
const STORIES_DIR = path.join(ROOT, "public", "saree-stories");

const argBase = process.argv.find((arg) => arg.startsWith("--base-url="));
const BASE_URL = (
  argBase
    ? argBase.replace("--base-url=", "")
    : "https://rishikapilesh-gif.github.io/STYLE-RACK"
).replace(/\/+$/, "");

if (/localhost|127\.0\.0\.1/i.test(BASE_URL)) {
  throw new Error("Refusing to generate QR codes pointing to localhost.");
}

fs.mkdirSync(QR_DIR, { recursive: true });
fs.mkdirSync(STORIES_DIR, { recursive: true });

const STORY_CSS = `/* ============================================================
   STYLERACK — DIGITAL HERITAGE STORY EDITORIAL PAGE
   Cream & Dark Maroon Editorial Layout • Pure HTML & CSS
   ============================================================ */

@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,500&family=Inter:wght@400;500;600&display=swap');

:root {
  --cream: #f5ead8;
  --ivory: #fbf4e8;
  --maroon: #4a1218;
  --ink: #24120c;
  --gold: #c9a227;
  --muted: #6c4c3f;
  --border: rgba(201, 162, 39, 0.45);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background: var(--cream);
  color: var(--ink);
  font-family: 'Inter', sans-serif;
  line-height: 1.75;
}

.story-header {
  padding: 20px 7%;
  background: #1a0f0a;
  color: #f5ead8;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--gold);
}

.story-logo {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 3px;
  text-decoration: none;
  color: #f5ead8;
}

.story-logo span {
  color: var(--gold);
}

.story-back {
  color: #e8d48b;
  text-decoration: none;
  font-size: 12px;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  border: 1px solid var(--gold);
  padding: 8px 16px;
}

.story-back:hover {
  background: var(--gold);
  color: #1a0f0a;
}

.story-wrap {
  max-width: 1020px;
  margin: 0 auto;
  padding: 48px 6% 72px;
}

.story-hero {
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: 40px;
  align-items: center;
  background: var(--ivory);
  border: 1px solid var(--border);
  padding: 32px;
  box-shadow: 0 20px 44px rgba(74, 18, 24, 0.08);
}

.story-photo {
  border: 2px solid var(--gold);
  height: 450px;
  overflow: hidden;
}

.story-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.eyebrow {
  color: var(--maroon);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.story-hero h1 {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(36px, 4.5vw, 54px);
  font-weight: 600;
  color: var(--maroon);
  margin: 8px 0 12px;
  line-height: 1.1;
}

.lead {
  color: var(--muted);
  font-size: 15px;
  margin-bottom: 22px;
}

.meta-table {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  padding: 16px 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  margin-bottom: 22px;
}

.meta-cell span {
  display: block;
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--gold);
  font-weight: 600;
}

.meta-cell strong {
  font-size: 14px;
  color: var(--maroon);
}

.qr-badge {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  background: var(--cream);
  border: 1px solid var(--gold);
  padding: 10px 14px;
}

.qr-badge img {
  width: 82px;
  height: 82px;
  display: block;
}

.qr-badge strong {
  display: block;
  color: var(--maroon);
  font-size: 13px;
}

.qr-badge small {
  color: var(--muted);
  font-size: 11px;
}

.motif-divider {
  text-align: center;
  margin: 42px 0;
  color: var(--gold);
  letter-spacing: 12px;
  font-size: 14px;
}

.editorial-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.editorial-card {
  background: var(--ivory);
  border: 1px solid var(--border);
  padding: 28px;
}

.editorial-card.full {
  grid-column: 1 / -1;
}

.editorial-card h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 28px;
  color: var(--maroon);
  margin: 6px 0 12px;
}

.editorial-card p,
.editorial-card li {
  color: var(--muted);
  font-size: 14px;
  line-height: 1.85;
}

.editorial-card ul {
  margin-left: 18px;
}

.story-footer {
  text-align: center;
  padding: 28px 6%;
  background: #1a0f0a;
  color: #b8a88a;
  font-size: 12px;
  border-top: 1px solid var(--gold);
}

@media (max-width: 820px) {
  .story-hero {
    grid-template-columns: 1fr;
  }

  .story-photo {
    height: 340px;
  }

  .editorial-grid,
  .meta-table {
    grid-template-columns: 1fr;
  }
}
`;

fs.writeFileSync(path.join(STORIES_DIR, "story-page.css"), STORY_CSS, "utf8");

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

for (const saree of SAREE_COLLECTION) {
  const storyUrl = `${BASE_URL}/saree-stories/${saree.id}.html`;
  const svgString = await QRCode.toString(storyUrl, {
    type: "svg",
    margin: 1,
    color: {
      dark: "#1A0F0A",
      light: "#FBF4E8",
    },
  });

  fs.writeFileSync(path.join(QR_DIR, `${saree.id}.svg`), svgString, "utf8");

  const careItems = saree.careInstructions
    .map((step) => `            <li>${escapeHtml(step)}</li>`)
    .join("\n");

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(saree.name)} (${escapeHtml(saree.uniqueCode)}) | StyleRack Heritage Story</title>
    <link rel="stylesheet" href="story-page.css" />
  </head>
  <body>
    <header class="story-header">
      <a href="../#heirloom-rail" class="story-logo">STYLE<span>RACK</span></a>
      <a href="../#heirloom-rail" class="story-back">Return to Heirloom Rail</a>
    </header>

    <main class="story-wrap">
      <section class="story-hero">
        <div class="story-photo">
          <img src="${escapeHtml(saree.image)}" alt="${escapeHtml(saree.name)}" />
        </div>
        <div>
          <span class="eyebrow">${escapeHtml(saree.collection)} • ${escapeHtml(saree.uniqueCode)}</span>
          <h1>${escapeHtml(saree.name)}</h1>
          <p class="lead">${escapeHtml(saree.description)}</p>

          <div class="meta-table">
            <div class="meta-cell">
              <span>Region of Origin</span>
              <strong>${escapeHtml(saree.origin)}</strong>
            </div>
            <div class="meta-cell">
              <span>Fabric</span>
              <strong>${escapeHtml(saree.fabric)}</strong>
            </div>
            <div class="meta-cell">
              <span>Main Colour</span>
              <strong>${escapeHtml(saree.colour)}</strong>
            </div>
            <div class="meta-cell">
              <span>Zari &amp; Border</span>
              <strong>${escapeHtml(saree.zariDetails)}</strong>
            </div>
          </div>

          <div class="qr-badge">
            <img src="../qr/${escapeHtml(saree.id)}.svg" alt="QR Code for ${escapeHtml(saree.name)}" />
            <div>
              <strong>${escapeHtml(saree.uniqueCode)}</strong>
              <small>Verified Heritage Provenance Tag</small>
            </div>
          </div>
        </div>
      </section>

      <div class="motif-divider" aria-hidden="true">❖ ❖ ❖</div>

      <section class="editorial-grid">
        <article class="editorial-card">
          <span class="eyebrow">Weaving Tradition</span>
          <h2>Story Behind the Saree</h2>
          <p>${escapeHtml(saree.heritageStory)}</p>
        </article>

        <article class="editorial-card">
          <span class="eyebrow">Design &amp; Symbolism</span>
          <h2>Motif Meanings</h2>
          <p>${escapeHtml(saree.motifStory)}</p>
        </article>

        <article class="editorial-card">
          <span class="eyebrow">Craftsmanship</span>
          <h2>Loom Technique</h2>
          <p>${escapeHtml(saree.weavingTechnique)}</p>
        </article>

        <article class="editorial-card">
          <span class="eyebrow">Preservation</span>
          <h2>Care Instructions</h2>
          <ul>
${careItems}
          </ul>
        </article>

        <article class="editorial-card full">
          <span class="eyebrow">Artisan Profile • ${escapeHtml(saree.artisanInformation.location)}</span>
          <h2>${escapeHtml(saree.artisanInformation.name)}</h2>
          <p><strong>${escapeHtml(saree.artisanInformation.role)}:</strong> ${escapeHtml(saree.artisanInformation.story)}</p>
        </article>
      </section>
    </main>

    <footer class="story-footer">
      <p>StyleRack Heritage Weaves • Digital Provenance Archive (${escapeHtml(saree.uniqueCode)})</p>
    </footer>
  </body>
</html>
`;

  fs.writeFileSync(path.join(STORIES_DIR, `${saree.id}.html`), html, "utf8");
}

console.log(
  `Generated ${SAREE_COLLECTION.length} static QR SVGs in public/qr/ and ${SAREE_COLLECTION.length} HTML story pages in public/saree-stories/ for base URL: ${BASE_URL}`
);
