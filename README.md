# StyleRack — Heritage Weaves

An interactive Kanchipuram handloom silk saree showcase combining editorial storytelling, real-time 3D WebGL experiences, and an interactive **Heritage Trolley** for ceremonial and bespoke saree orders.

---

## 1. Complete Technology Stack & Where Each Is Used

| Technology | Version | Purpose | Where Used in the Project |
| :--- | :--- | :--- | :--- |
| **React** | `^19.3.1` | Component-based UI & state management (`useState`, `useEffect`, `useRef`) | All `.jsx` files under `src/` (`App.jsx`, `story/*`, `3d/*`) |
| **React DOM** | `^19.3.1` | Mounts the React app into `#root` | `src/main.jsx` (`createRoot`) |
| **Vite** | `^8.4.0` | Fast dev server (HMR) and production bundler | `vite.config.js`, `package.json` scripts (`dev`, `build`, `preview`) |
| **@vitejs/plugin-react** | `^6.3.0` | React Fast Refresh & JSX transform for Vite | `vite.config.js` |
| **@vitejs/devtools** | `^0.8.3` | Vite DevTools integration during local development (`apply: 'serve'`) | `vite.config.js` |
| **Three.js** | `^0.187.0` | Core WebGL 3D engine powering meshes, geometries, materials, and lighting | Underlying engine for `src/components/3d/*.jsx` |
| **@react-three/fiber** | `^9.8.2` | React renderer for Three.js (`Canvas`, `useFrame` animation loop, JSX meshes) | `TempleScene.jsx`, `Goldparticles.jsx`, `SareeCustomizer.jsx` |
| **@react-three/drei** | `^10.7.9` | Ready-made 3D helpers (`OrbitControls`, `Float`, `Sparkles`) | `TempleScene.jsx`, `Goldparticles.jsx`, `SareeCustomizer.jsx` |
| **Framer Motion** | `^15.0.0` | Declarative scroll-reveal animations, loader transitions, and micro-interactions | `Loader.jsx`, `Hero.jsx`, `History.jsx`, `TempleInspiration.jsx`, `ThreadOfGold.jsx`, `Ceremonies.jsx` |
| **Lucide React** | `^1.87.0` | Crisp SVG icons (`Menu`, `X`, `ShoppingBag`, `ChevronDown`, `Trash2`, `Plus`, `Minus`, `CheckCircle2`) | `Navbar.jsx`, `Hero.jsx`, `App.jsx` |
| **Oxlint** | `^1.94.0` | Fast Rust-based linter enforcing React Hooks & purity rules | `.oxlintrc.json`, `npm run lint` |
| **CSS3 & Google Fonts** | — | Custom dark-gold heritage design system (`Cormorant Garamond` + `Inter`, CSS variables, responsive grid/flex) | `src/components/story/story.css`, `src/components/3d/effects.css` |

---

## 2. Project Folder Structure

```text
STYLE-RACK/
├── index.html                          # HTML shell & page title ("StyleRack | Heritage Weaves")
├── package.json                        # Dependencies and npm scripts
├── vite.config.js                      # Vite + React plugin + DevTools config
├── .oxlintrc.json                      # Oxlint rules (react, oxc plugins)
├── public/                             # Static public icons (favicon.svg, icons.svg)
└── src/
    ├── main.jsx                        # App entry point; imports story.css & mounts <App />
    ├── App.jsx                         # Root layout, section wiring, and Heritage Trolley state
    └── components/
        ├── story/                      # Editorial & e-commerce UI sections
        │   ├── story.css               # Global design tokens, typography, layout & responsive rules
        │   ├── Loader.jsx              # Initial mandala & progress-bar intro screen
        │   ├── Navbar.jsx              # Top navigation bar, mobile drawer & Trolley button
        │   ├── Hero.jsx                # Full-screen hero banner with CTAs & scroll cue
        │   ├── History.jsx             # 4-card heritage lineage grid
        │   ├── TempleInspiration.jsx   # 3-card Dravidian temple motif showcase
        │   ├── ThreadOfGold.jsx        # 2-column 24K zari craftsmanship breakdown
        │   ├── Ceremonies.jsx          # 3 ceremonial saree cards with "Add to Trolley"
        │   └── Footer.jsx              # 3-column footer with section links & copyright
        └── 3d/                         # WebGL / Three.js interactive features
            ├── effects.css             # Styling for SareeCustomizer & 3D stage
            ├── TempleScene.jsx         # Interactive 3D Dravidian temple gopuram
            ├── Goldparticles.jsx       # Ambient 3D floating gold sparkles behind ThreadOfGold
            └── SareeCustomizer.jsx     # Interactive 3D pleated saree & live color customizer
```

---

## 3. Code Walkthrough (How Each File Works)

### Entry & Root State
- **`src/main.jsx`**: Imports `src/components/story/story.css` globally and mounts `<App />` inside React `<StrictMode>`.
- **`src/App.jsx`**: Acts as the central coordinator for the page and the **Heritage Trolley**:
  - **State**:
    - `trolleyItems`: Array of selected sarees (`{ id, key, title, occasion, price, priceValue, qty, swatch? }`).
    - `trolleyOpen`: Controls visibility of the slide-over Trolley drawer.
    - `orderPlaced`: Displays the weave confirmation card after checkout.
    - `customPalette`: Tracks `{ bodyColor, borderColor }` from `SareeCustomizer`.
  - **Handlers**:
    - `handleAddToTrolley(item)`: Adds an item or increments `qty` if the same `key` already exists, then opens the Trolley drawer.
    - `handleAddCustomSaree()`: Packages the current 3D customizer colors into a bespoke `₹52,000` item with a visual `swatch` and adds it to the trolley.
    - `handleUpdateQty(key, delta)` & `handleRemoveFromTrolley(key)`: Increments, decrements (removing at `0`), or deletes items.
    - `totalCount` & `subtotal`: Dynamically summed from `trolleyItems` and formatted in Indian Rupees (`toLocaleString("en-IN")`).

### Story Components (`src/components/story/`)
- **`Loader.jsx`**: Renders `.sr-loader` with a continuously rotating mandala (`motion.div`) and a progress bar (`0%` → `100%`) driven by `setInterval` in `useEffect`, then fades out via `AnimatePresence`.
- **`Navbar.jsx`**: Sticky/absolute glassmorphic header (`.sr-navbar`). Toggles `.active` on `.sr-nav-links` for mobile screens (`<= 650px`) and renders the `Trolley (N)` button receiving `cartCount` and `onCartClick` from `App.jsx`.
- **`Hero.jsx`**: Full-viewport hero (`.sr-hero`) with `framer-motion` entrance animation, anchor CTAs (`#ceremonies`, `#customizer`), and a bouncing scroll indicator (`#history`).
- **`History.jsx`**: Maps over `HISTORY_CHAPTERS` (`01`–`04`) to render a 4-column grid (`.sr-history-grid`) with staggered `whileInView` animations.
- **`TempleInspiration.jsx`**: Maps over `TEMPLE_MOTIFS` (*Gopuram Borders*, *Yali & Mayil*, *Rudraksha & Chakra*) into a 3-column card grid (`.sr-motif-grid`).
- **`ThreadOfGold.jsx`**: 2-column split layout (`.sr-thread`) pairing photography with 24K zari technical specifications. Overlaid with `<GoldParticles />` in `App.jsx`.
- **`Ceremonies.jsx`**: Maps over `CEREMONIES` (*Koorai Crimson & Gold*, *Midnight Emerald Zari*, *Saffron Marigold Weave*) with `priceValue` and an **Add to Trolley** button wired to `onAddToRack` (`handleAddToTrolley`).
- **`Footer.jsx`**: Uses module-level `CURRENT_YEAR` (to satisfy Oxlint's `react/purity` rule) and renders brand info plus anchor links.

### 3D & Interactive Components (`src/components/3d/`)
- **`TempleScene.jsx`**:
  - Uses `@react-three/fiber`'s `<Canvas>` with ambient, directional, and gold point lighting.
  - `Temple()` builds a multi-tiered Dravidian structure from Three.js primitives: stepped plinth (`boxGeometry`), 6 mandapa pillars (`cylinderGeometry`), a 3-tier gopuram tower (`boxGeometry`), pyramidal shikhara (`coneGeometry`), and golden kalasam finial (`sphereGeometry`), wrapped in `<Float>` for gentle levitation.
  - `<OrbitControls enableZoom={false} autoRotate />` lets users drag to inspect the temple.
- **`Goldparticles.jsx`**:
  - Renders `<Sparkles count={120} color="#D4AF37" />` inside a `<Canvas>` behind `ThreadOfGold` for an ambient gold-dust effect.
- **`SareeCustomizer.jsx`**:
  - `SareeDrape3D({ bodyColor, borderColor })` constructs a 3D pleated silk body (5 angled `cylinderGeometry` folds), a diagonal pallu sash (`boxGeometry`), and metallic gold korvai borders (`metalness: 0.78–0.82`), smoothly rotated in `useFrame`.
  - Users can click any of the 4 `HERITAGE_PRESETS` or use the native `<input type="color">` pickers for Body Colour and Border Colour; changes update both the 3D drape and the 2D gradient swatch in real time and sync to `App.jsx` via `onCustomize`.

---

## 4. Design System (`story.css`)

- **Color Palette**:
  - `--bg: #1A0F0A` (Deep espresso background)
  - `--secondary: #2A1A10` (Card surface)
  - `--gold: #C9A227` / `--light-gold: #E8D48B` (Primary zari accents)
  - `--cream: #F5EAD8` / `--muted: #B8A88A` (Typography)
- **Typography**: `Cormorant Garamond` for display headings (`h1`, `h2`, `h3`) and `Inter` for body copy and UI controls.
- **Responsive Breakpoints**:
  - `<= 900px`: History grid collapses from 4 columns to 2 columns.
  - `<= 650px`: Mobile hamburger menu activates; all multi-column grids collapse to 1 column.

---

## 5. Getting Started & Available Scripts

```powershell
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:5173)
npm run dev

# 3. Run linter (Oxlint)
npm run lint

# 4. Build production bundle into dist/
npm run build

# 5. Preview production build locally
npm run preview
```
