export const COLLECTION_FILTERS = [
  "All Sarees",
  "South Indian",
  "North Indian",
  "East Indian",
  "West Indian",
  "Bridal",
  "Festive",
  "Traditional Silk",
  "Handloom",
];

export const SAREE_COLLECTION = [
  {
    id: "kanchipuram-silk",
    uniqueCode: "SR-IND-001",
    name: "Kanchipuram Crimson",
    collection: "Kanchipuram Silk",
    origin: "Kanchipuram, Tamil Nadu",
    region: "South Indian",
    categories: ["South Indian", "Bridal", "Traditional Silk", "Handloom"],
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900&auto=format&fit=crop",
    fabric: "Three-Ply Pure Mulberry Silk",
    colour: "Deep Vermilion Crimson",
    bodyHex: "#800020",
    borderHex: "#C9A227",
    zariDetails: "Interlocked Korvai gopuram border in pure 24K gold-dipped silver zari",
    price: "₹48,500",
    priceValue: 48500,
    description:
      "A ceremonial vermilion Kanjeevaram woven on pit looms with an architectural temple-spire border and rich gold pallu.",
    weavingTechnique:
      "Three-shuttle Korvai weaving where two weavers interlock the contrasting gold border seamlessly onto the crimson silk warp.",
    motifStory:
      "Stepped gopuram spires echo Kanchipuram temple gateways, framed by rudraksha beads symbolizing auspicious protection.",
    heritageStory:
      "Honoring four centuries of South Indian bridal tradition, this koorai weave marks sacred Muhurtham mornings with enduring weight and lustre.",
    artisanInformation: {
      isSample: true,
      name: "Kanchipuram Handloom Guild (Sample Profile)",
      role: "Master Korvai Weaving Unit",
      location: "Kanchipuram, Tamil Nadu",
      story:
        "Demonstration profile: Third-generation handloom artisans dedicating 30 to 40 days per bridal warp using traditional throw-shuttle looms.",
    },
    careInstructions: [
      "Dry clean only; avoid chemical spot removers.",
      "Wrap individually in unbleached muslin or soft cotton.",
      "Refold along different creases every 3 months to protect zari.",
    ],
    qrPath: "/qr/kanchipuram-silk.svg",
    storyPath: "/saree-stories/kanchipuram-silk.html",
  },
  {
    id: "banarasi-silk",
    uniqueCode: "SR-IND-002",
    name: "Banarasi Royal Katan",
    collection: "Banarasi Silk",
    origin: "Varanasi, Uttar Pradesh",
    region: "North Indian",
    categories: ["North Indian", "Bridal", "Traditional Silk", "Handloom"],
    image:
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=900&auto=format&fit=crop",
    fabric: "Pure Katan Mulberry Silk",
    colour: "Royal Sindoor Red & Gold",
    bodyHex: "#7B1113",
    borderHex: "#E8D48B",
    zariDetails: "Kadwa brocade floral jaal with Shikargah pallu",
    price: "₹54,000",
    priceValue: 54000,
    description:
      "Opulent Varanasi Katan silk woven with continuous gold-thread floral jaal and Mughal-inspired architectural borders.",
    weavingTechnique:
      "Kadwa brocade technique where each floral motif is individually hand-inlaid without loose floating threads on the reverse.",
    motifStory:
      "Creeping bel vines, marigolds, and kalga paisley motifs celebrate riverine abundance along the ghats of Varanasi.",
    heritageStory:
      "Woven in the historic lanes of Madanpura, Banarasi Katan has anchored North Indian bridal trousseaus for generations.",
    artisanInformation: {
      isSample: true,
      name: "Varanasi Kadwa Collective (Sample Profile)",
      role: "Brocade Naksha & Loom Specialists",
      location: "Varanasi, Uttar Pradesh",
      story:
        "Demonstration profile: Artisans preserving hand-punched naksha pattern cards and fine metallic zari brocade.",
    },
    careInstructions: [
      "Dry clean exclusively through a silk specialist.",
      "Store flat wrapped in soft cotton away from moisture.",
      "Press gently on reverse using a low-heat cotton cloth.",
    ],
    qrPath: "/qr/banarasi-silk.svg",
    storyPath: "/saree-stories/banarasi-silk.html",
  },
  {
    id: "mysore-silk",
    uniqueCode: "SR-IND-003",
    name: "Mysore Imperial Gold",
    collection: "Mysore Silk",
    origin: "Mysuru, Karnataka",
    region: "South Indian",
    categories: ["South Indian", "Festive", "Traditional Silk"],
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=900&auto=format&fit=crop",
    fabric: "Fluid Georgette-Crepe Mulberry Silk",
    colour: "Emerald & Antique Gold",
    bodyHex: "#0B3B2E",
    borderHex: "#D4AF37",
    zariDetails: "Minimalist kasuti-inspired gold zari border and mango pallu",
    price: "₹39,500",
    priceValue: 39500,
    description:
      "Feather-light yet regal Mysore silk celebrated for its liquid drape, natural sheen, and restrained antique gold border.",
    weavingTechnique:
      "High-twist crepe silk yarn woven to achieve a luminous, wrinkle-resistant fall paired with pure gold zari selvedges.",
    motifStory:
      "Subtle mango-paisley (mavinakai) and temple-line borders reflect the understated dignity of Wodeyar court textiles.",
    heritageStory:
      "Established under royal patronage in 1912, Mysore Silk remains iconic for effortless elegance across ceremonial evenings.",
    artisanInformation: {
      isSample: true,
      name: "Mysuru Silk Heritage Unit (Sample Profile)",
      role: "Crepe Twisting & Weaving Guild",
      location: "Mysuru, Karnataka",
      story:
        "Demonstration profile: Specialists in high-twist pure mulberry yarns and clean metallic zari borders.",
    },
    careInstructions: [
      "Dry clean only; never wring or soak.",
      "Air in shade after wear and fold in muslin.",
      "Avoid direct perfume contact on gold borders.",
    ],
    qrPath: "/qr/mysore-silk.svg",
    storyPath: "/saree-stories/mysore-silk.html",
  },
  {
    id: "paithani-maharashtra",
    uniqueCode: "SR-IND-004",
    name: "Paithani Peacock Plume",
    collection: "Paithani",
    origin: "Yeola & Paithan, Maharashtra",
    region: "West Indian",
    categories: ["West Indian", "Bridal", "Traditional Silk", "Handloom"],
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&auto=format&fit=crop",
    fabric: "Hand-Spun Mulberry Silk",
    colour: "Peacock Violet & Gold",
    bodyHex: "#4B1C47",
    borderHex: "#E8D48B",
    zariDetails: "Tapestry-woven Bangadi Mor (peacock in bangle) pallu",
    price: "₹58,000",
    priceValue: 58000,
    description:
      "A jewel-toned Paithani masterpiece featuring tapestry-woven peacocks and an oblique square narali border.",
    weavingTechnique:
      "True hand-tapestry (interlocking weft) executed without mechanical jacquards, making both sides of the pallu equally reversible.",
    motifStory:
      "The Bangadi Mor motif depicts four peacocks dancing inside a golden bangle, symbolizing joy and marital harmony.",
    heritageStory:
      "Tracing back over two millennia to ancient Pratishthana, Paithani is treasured as Maharashtra's crowning heirloom weave.",
    artisanInformation: {
      isSample: true,
      name: "Yeola Paithani Atelier (Sample Profile)",
      role: "Tapestry Weft Artisans",
      location: "Yeola, Maharashtra",
      story:
        "Demonstration profile: Weavers using tiny bamboo tillis to interlock colored silk and zari threads by hand.",
    },
    careInstructions: [
      "Dry clean only.",
      "Store wrapped in soft white cotton, never plastic.",
      "Refold gently every 3 months to preserve tapestry pallu.",
    ],
    qrPath: "/qr/paithani-maharashtra.svg",
    storyPath: "/saree-stories/paithani-maharashtra.html",
  },
  {
    id: "patola-gujarat",
    uniqueCode: "SR-IND-005",
    name: "Patan Double Ikat Patola",
    collection: "Patola",
    origin: "Patan, Gujarat",
    region: "West Indian",
    categories: ["West Indian", "Bridal", "Traditional Silk", "Handloom"],
    image:
      "https://images.unsplash.com/photo-1583391733981-8b530b760347?w=900&auto=format&fit=crop",
    fabric: "Double-Ikat Pure Silk",
    colour: "Crimson, Turmeric & Ivory",
    bodyHex: "#8B1A1A",
    borderHex: "#D4AF37",
    zariDetails: "Geometric Navratna (nine-gem) double-ikat border",
    price: "₹64,000",
    priceValue: 64000,
    description:
      "Precision double-ikat silk where both warp and weft are resist-dyed before weaving to form razor-sharp motifs.",
    weavingTechnique:
      "Double Ikat resist dyeing: thousands of silk bundles are tied and dyed in sequence so patterns align to the millimeter on the loom.",
    motifStory:
      "Navratna squares, dancing dolls (nari), and elephants symbolize royal auspiciousness and sacred geometry.",
    heritageStory:
      "Historically revered as a sacred textile across Gujarat, a single Patan Patola can take several months of preparation.",
    artisanInformation: {
      isSample: true,
      name: "Patan Ikat Workshop (Sample Profile)",
      role: "Double-Ikat Dye & Loom Masters",
      location: "Patan, Gujarat",
      story:
        "Demonstration profile: Master dyers and weavers preserving exact mathematical resist-dye alignments.",
    },
    careInstructions: [
      "Dry clean strictly by heritage textile specialists.",
      "Keep away from direct sunlight and dampness.",
      "Store folded in unbleached muslin.",
    ],
    qrPath: "/qr/patola-gujarat.svg",
    storyPath: "/saree-stories/patola-gujarat.html",
  },
  {
    id: "chanderi-madhya-pradesh",
    uniqueCode: "SR-IND-006",
    name: "Chanderi Gossamer Gold",
    collection: "Chanderi",
    origin: "Chanderi, Madhya Pradesh",
    region: "North Indian",
    categories: ["North Indian", "Festive", "Handloom"],
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=900&auto=format&fit=crop",
    fabric: "Silk-Warp & Fine Cotton-Weft",
    colour: "Champagne Gold & Rose",
    bodyHex: "#A67C52",
    borderHex: "#C9A227",
    zariDetails: "Asharfi (gold coin) butis with delicate zari selvedge",
    price: "₹28,500",
    priceValue: 28500,
    description:
      "Luminous, sheer Chanderi weave dotted with traditional gold-coin butis and an airy regal drape.",
    weavingTechnique:
      "Undegummed raw silk warp paired with fine hand-spun cotton weft creates Chanderi's signature crisp translucence.",
    motifStory:
      "Asharfi coins, peacocks, and lotus buds echo medieval Bundela architectural reliefs.",
    heritageStory:
      "Celebrated since royal courts for its featherweight comfort in warm climates without sacrificing ceremonial shimmer.",
    artisanInformation: {
      isSample: true,
      name: "Chanderi Bunkar Collective (Sample Profile)",
      role: "Sheer Silk-Cotton Weavers",
      location: "Chanderi, Madhya Pradesh",
      story:
        "Demonstration profile: Pit-loom weavers crafting airy, jewel-like butis across translucent warps.",
    },
    careInstructions: [
      "Dry clean recommended for first three washes.",
      "Steam lightly on low heat.",
      "Store in cotton bags away from sharp jewelry.",
    ],
    qrPath: "/qr/chanderi-madhya-pradesh.svg",
    storyPath: "/saree-stories/chanderi-madhya-pradesh.html",
  },
  {
    id: "sambalpuri-odisha",
    uniqueCode: "SR-IND-007",
    name: "Sambalpuri Shankha Bandha",
    collection: "Sambalpuri",
    origin: "Sambalpur, Odisha",
    region: "East Indian",
    categories: ["East Indian", "Festive", "Traditional Silk", "Handloom"],
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=900&auto=format&fit=crop",
    fabric: "Tussar & Mulberry Ikat Silk",
    colour: "Ochre Maroon & Ebony",
    bodyHex: "#6D2121",
    borderHex: "#E8D48B",
    zariDetails: "Pasapalli (chessboard) border with Shankha conch motifs",
    price: "₹34,000",
    priceValue: 34000,
    description:
      "Distinctive Odisha Bandha ikat featuring crisp Pasapalli chessboard borders and sacred conch-shell patterns.",
    weavingTechnique:
      "Traditional Bandha tie-dye ikat combined with extra-weft temple borders woven on throw-shuttle looms.",
    motifStory:
      "Shankha (conch), Chakra (wheel), and Phula (flower) motifs draw inspiration from Odisha's coastal temple heritage.",
    heritageStory:
      "Known for soft-edged ikat motifs that appear identical on both sides of the fabric, Sambalpuri weaves are living folk poetry.",
    artisanInformation: {
      isSample: true,
      name: "Sambalpur Bandha Guild (Sample Profile)",
      role: "Ikat Tie-Dye & Loom Artisans",
      location: "Bargarh & Sambalpur, Odisha",
      story:
        "Demonstration profile: Artisans hand-tying yarn bundles before dyeing in traditional terracotta vats.",
    },
    careInstructions: [
      "Dry clean or gentle cold wash separately.",
      "Dry flat in shade.",
      "Iron inside out on medium silk setting.",
    ],
    qrPath: "/qr/sambalpuri-odisha.svg",
    storyPath: "/saree-stories/sambalpuri-odisha.html",
  },
  {
    id: "pochampally-ikat",
    uniqueCode: "SR-IND-008",
    name: "Pochampally Geometric Ikat",
    collection: "Pochampally Ikat",
    origin: "Bhoodan Pochampally, Telangana",
    region: "South Indian",
    categories: ["South Indian", "Festive", "Traditional Silk", "Handloom"],
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=900&auto=format&fit=crop",
    fabric: "Pure Pochampally Mulberry Silk",
    colour: "Indigo, Crimson & Gold",
    bodyHex: "#1D3557",
    borderHex: "#C9A227",
    zariDetails: "Diamond-lattice ikat body with gold zari temple border",
    price: "₹32,500",
    priceValue: 32500,
    description:
      "Bold geometric ikat diamonds woven in vibrant indigo and crimson with a crisp antique gold border.",
    weavingTechnique:
      "Pagdu Bandha resist-dyeing where weft and warp yarns are dyed in rhythmic mathematical intervals before weaving.",
    motifStory:
      "Crisp diamond lattices and chevron steps symbolize architectural harmony and Deccan craftsmanship.",
    heritageStory:
      "Recognized with a Geographical Indication (GI) tag, Pochampally Ikat is celebrated worldwide for modern-yet-ancestral geometry.",
    artisanInformation: {
      isSample: true,
      name: "Pochampally Loom Cluster (Sample Profile)",
      role: "GI-Certified Ikat Weavers",
      location: "Yadadri Bhuvanagiri, Telangana",
      story:
        "Demonstration profile: Family workshops coordinating intricate tie-resist graphs for geometric silk weaves.",
    },
    careInstructions: [
      "Dry clean only for first several wears.",
      "Store in cool, dry cotton wrap.",
      "Avoid harsh sunlight when airing.",
    ],
    qrPath: "/qr/pochampally-ikat.svg",
    storyPath: "/saree-stories/pochampally-ikat.html",
  },
  {
    id: "gadwal-telangana",
    uniqueCode: "SR-IND-009",
    name: "Gadwal Kuttu Zari",
    collection: "Gadwal",
    origin: "Gadwal, Telangana",
    region: "South Indian",
    categories: ["South Indian", "Bridal", "Festive", "Traditional Silk", "Handloom"],
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900&auto=format&fit=crop",
    fabric: "Silk-Cotton Body with Pure Silk Border",
    colour: "Burnt Sienna & Antique Gold",
    bodyHex: "#7A341C",
    borderHex: "#D4AF37",
    zariDetails: "Kuttu interlocked pure silk border with temple Rudraksha",
    price: "₹37,000",
    priceValue: 37000,
    description:
      "Classic Gadwal weave uniting a breathable body with a rich, separately woven Kuttu silk-and-zari border.",
    weavingTechnique:
      "The body and border are woven separately and joined seamlessly by hand using the Kuttu three-shuttle interlocking joint.",
    motifStory:
      "Hamsa (swan) and temple spire borders reflect Deccan festival traditions.",
    heritageStory:
      "Prized for being light enough to fold into a matchbox yet grand enough for weddings and temple festivals.",
    artisanInformation: {
      isSample: true,
      name: "Gadwal Kuttu Guild (Sample Profile)",
      role: "Kuttu Joint Specialists",
      location: "Jogulamba Gadwal, Telangana",
      story:
        "Demonstration profile: Artisans famed for joining contrasting silk borders onto airy bodies by hand.",
    },
    careInstructions: [
      "Dry clean only.",
      "Fold neatly along soft tissue to protect the Kuttu joint.",
      "Store away from humidity.",
    ],
    qrPath: "/qr/gadwal-telangana.svg",
    storyPath: "/saree-stories/gadwal-telangana.html",
  },
  {
    id: "dharmavaram-andhra",
    uniqueCode: "SR-IND-010",
    name: "Dharmavaram Temple Zari",
    collection: "Dharmavaram",
    origin: "Dharmavaram, Andhra Pradesh",
    region: "South Indian",
    categories: ["South Indian", "Bridal", "Traditional Silk", "Handloom"],
    image:
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=900&auto=format&fit=crop",
    fabric: "Heavyweight Mulberry Silk",
    colour: "Pomegranate Red & Gold",
    bodyHex: "#8C1D2D",
    borderHex: "#E8D48B",
    zariDetails: "Broad muted-gold brocade border with temple elephant motifs",
    price: "₹45,000",
    priceValue: 45000,
    description:
      "Regal Dharmavaram bridal silk distinguished by its muted antique gold borders and sculpted temple-elephant pallu.",
    weavingTechnique:
      "Double-ply silk weaving with dense zari extra-weft brocade engineered for rich pleats and sculptural drape.",
    motifStory:
      "Processional temple elephants and lotus medallions symbolize strength, wisdom, and royal celebration.",
    heritageStory:
      "Inspired by the mural traditions of Lepakshi Temple, Dharmavaram sarees are staples of Andhra bridal trousseaus.",
    artisanInformation: {
      isSample: true,
      name: "Dharmavaram Silk Cluster (Sample Profile)",
      role: "Bridal Brocade Weavers",
      location: "Dharmavaram, Andhra Pradesh",
      story:
        "Demonstration profile: Master weavers crafting wide antique-gold borders inspired by Vijayanagara art.",
    },
    careInstructions: [
      "Dry clean only.",
      "Wrap in soft cotton cloth.",
      "Refold periodically to keep heavy zari supple.",
    ],
    qrPath: "/qr/dharmavaram-andhra.svg",
    storyPath: "/saree-stories/dharmavaram-andhra.html",
  },
  {
    id: "kasavu-kerala",
    uniqueCode: "SR-IND-011",
    name: "Kasavu Ivory & Gold",
    collection: "Kasavu",
    origin: "Balaramapuram, Kerala",
    region: "South Indian",
    categories: ["South Indian", "Festive", "Handloom"],
    image:
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=900&auto=format&fit=crop",
    fabric: "Unbleached Handloom Cotton & Zari",
    colour: "Warm Ivory & Pure Gold",
    bodyHex: "#D8C7A8",
    borderHex: "#C9A227",
    zariDetails: "Classic gleaming Kasavu gold border with temple stripes",
    price: "₹24,500",
    priceValue: 24500,
    description:
      "Serene unbleached ivory handloom crowned with Kerala's iconic gleaming gold Kasavu border.",
    weavingTechnique:
      "Hand-spun cotton yarns woven on traditional throw-shuttle pit looms in Balaramapuram with pure metallic Kasavu zari.",
    motifStory:
      "Minimalist linear gold bands embody purity, coastal serenity, and Onam festive radiance.",
    heritageStory:
      "Worn for temple mornings, Onam feasts, and classical performances, Kasavu is timeless minimalist luxury.",
    artisanInformation: {
      isSample: true,
      name: "Balaramapuram Handloom Society (Sample Profile)",
      role: "Traditional Kasavu Weavers",
      location: "Thiruvananthapuram, Kerala",
      story:
        "Demonstration profile: Weavers preserving unbleached natural-cotton pit-loom traditions.",
    },
    careInstructions: [
      "Gentle hand wash in cold water with mild soap or dry clean.",
      "Dry in shade; never bleach.",
      "Press gently over zari border with a cloth.",
    ],
    qrPath: "/qr/kasavu-kerala.svg",
    storyPath: "/saree-stories/kasavu-kerala.html",
  },
  {
    id: "kota-doria-rajasthan",
    uniqueCode: "SR-IND-012",
    name: "Kota Doria Khat Checks",
    collection: "Kota Doria",
    origin: "Kaithoon, Rajasthan",
    region: "North Indian",
    categories: ["North Indian", "Festive", "Handloom"],
    image:
      "https://images.unsplash.com/photo-1544441893-675973e31985?w=900&auto=format&fit=crop",
    fabric: "Cotton-Silk Khat Check Weave",
    colour: "Saffron Rose & Gold",
    bodyHex: "#B55D3C",
    borderHex: "#E8D48B",
    zariDetails: "Signature square Khat grid with delicate zari border",
    price: "₹22,000",
    priceValue: 22000,
    description:
      "Gossamer Rajasthani Kota Doria combining strength from cotton and luminous sheen from silk in tiny Khat checks.",
    weavingTechnique:
      "Balanced pit-loom weaving where silk and cotton threads alternate to create breathable open-grid squares (khats).",
    motifStory:
      "Geometric checks paired with fine zari borders reflect desert palace latticework (jharokhas).",
    heritageStory:
      "Developed under Kota royal patronage, this airy weave brings effortless grace to daytime celebrations.",
    artisanInformation: {
      isSample: true,
      name: "Kaithoon Doria Guild (Sample Profile)",
      role: "Khat Check Pit-Loom Weavers",
      location: "Kota, Rajasthan",
      story:
        "Demonstration profile: Artisans crafting ultra-fine balanced cotton-silk grids on handlooms.",
    },
    careInstructions: [
      "Dry clean or gentle cold wash without wringing.",
      "Dry flat in shade.",
      "Steam lightly on low heat.",
    ],
    qrPath: "/qr/kota-doria-rajasthan.svg",
    storyPath: "/saree-stories/kota-doria-rajasthan.html",
  },
  {
    id: "baluchari-bengal",
    uniqueCode: "SR-IND-013",
    name: "Baluchari Mythic Pallu",
    collection: "Baluchari",
    origin: "Bishnupur, West Bengal",
    region: "East Indian",
    categories: ["East Indian", "Bridal", "Traditional Silk", "Handloom"],
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=900&auto=format&fit=crop",
    fabric: "Pure Twisted Mulberry Silk",
    colour: "Deep Maroon & Gold",
    bodyHex: "#5C1420",
    borderHex: "#D4AF37",
    zariDetails: "Narrative terracotta-inspired mythological pallu brocade",
    price: "₹46,000",
    priceValue: 46000,
    description:
      "Storytelling Bengal silk featuring intricate mythological panels across the pallu inspired by Bishnupur terracotta temples.",
    weavingTechnique:
      "Complex multi-shuttle brocade weaving where narrative scenes are built panel by panel using dyed silk and zari.",
    motifStory:
      "Framed architectural niches depict epic court scenes, dancers, and lotus arches from Bishnupur temples.",
    heritageStory:
      "Born in Murshidabad's Baluchar village and revived in Bishnupur, Baluchari is literally a wearable epic.",
    artisanInformation: {
      isSample: true,
      name: "Bishnupur Baluchari Collective (Sample Profile)",
      role: "Narrative Brocade Weavers",
      location: "Bankura, West Bengal",
      story:
        "Demonstration profile: Artisans translating terracotta temple reliefs into woven silk panels.",
    },
    careInstructions: [
      "Dry clean only.",
      "Fold with acid-free tissue over the narrative pallu.",
      "Store in breathable cotton away from dampness.",
    ],
    qrPath: "/qr/baluchari-bengal.svg",
    storyPath: "/saree-stories/baluchari-bengal.html",
  },
  {
    id: "muga-silk-assam",
    uniqueCode: "SR-IND-014",
    name: "Assam Golden Muga",
    collection: "Muga Silk",
    origin: "Sualkuchi, Assam",
    region: "East Indian",
    categories: ["East Indian", "Festive", "Traditional Silk", "Handloom"],
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&auto=format&fit=crop",
    fabric: "100% Wild Golden Muga Silk",
    colour: "Natural Liquid Gold",
    bodyHex: "#B5892E",
    borderHex: "#7A1D1D",
    zariDetails: "Traditional Kaziranga & Kinkhwab motif borders",
    price: "₹56,000",
    priceValue: 56000,
    description:
      "Rare, naturally golden wild Muga silk from Assam whose natural honey-gold lustre deepens with every decade.",
    weavingTechnique:
      "Hand-reeled and woven on throw-shuttle looms in Sualkuchi with traditional geometric kingkhap motifs.",
    motifStory:
      "Stepped diamond flora and Assamese temple motifs celebrate Brahmaputra valley biodiversity.",
    heritageStory:
      "Once reserved for Ahom royalty, Muga is the only silk in the world with a natural, permanent golden hue.",
    artisanInformation: {
      isSample: true,
      name: "Sualkuchi Muga Guild (Sample Profile)",
      role: "Wild Silk Reelers & Weavers",
      location: "Sualkuchi, Assam",
      story:
        "Demonstration profile: Master weavers working with GI-protected golden Muga cocoons.",
    },
    careInstructions: [
      "Dry clean or gentle cold wash with mild pH-neutral soap.",
      "Never wring; dry flat in shade.",
      "Steam iron on low setting.",
    ],
    qrPath: "/qr/muga-silk-assam.svg",
    storyPath: "/saree-stories/muga-silk-assam.html",
  },
  {
    id: "jamdani-bengal",
    uniqueCode: "SR-IND-015",
    name: "Dhakai Jamdani Panna",
    collection: "Jamdani",
    origin: "Phulia & Kalna, West Bengal",
    region: "East Indian",
    categories: ["East Indian", "Festive", "Handloom"],
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900&auto=format&fit=crop",
    fabric: "Ultra-Fine Handloom Muslin & Silk",
    colour: "Ivory Cream & Antique Gold",
    bodyHex: "#C9B798",
    borderHex: "#C9A227",
    zariDetails: "Hand-inlaid Panna Hajar floral motifs",
    price: "₹35,000",
    priceValue: 35000,
    description:
      "Poetic Jamdani muslin where geometric floral motifs appear to float weightlessly across translucent threads.",
    weavingTechnique:
      "Discontinuous supplementary weft technique—each motif is inserted individually by hand using a fine needle-shuttle.",
    motifStory:
      "Panna Hajar (thousand emeralds) and jasmine sprigs symbolize morning dew on riverbanks.",
    heritageStory:
      "Recognized by UNESCO as Intangible Cultural Heritage, Jamdani represents the pinnacle of handloom dexterity.",
    artisanInformation: {
      isSample: true,
      name: "Phulia Jamdani Collective (Sample Profile)",
      role: "Supplementary-Weft Artisans",
      location: "Nadia, West Bengal",
      story:
        "Demonstration profile: Two-weaver teams placing each floral pick by hand without mechanical aids.",
    },
    careInstructions: [
      "Dry clean or gentle cold dip without twisting.",
      "Roll in cotton towel to blot moisture; dry in shade.",
      "Store wrapped in soft muslin.",
    ],
    qrPath: "/qr/jamdani-bengal.svg",
    storyPath: "/saree-stories/jamdani-bengal.html",
  },
  {
    id: "royal-heritage-edition",
    uniqueCode: "SR-IND-016",
    name: "Royal Heritage Special Edition",
    collection: "Royal Heritage Special Edition",
    origin: "Kanchipuram & Varanasi Atelier Collaboration",
    region: "South Indian",
    categories: ["South Indian", "North Indian", "Bridal", "Traditional Silk", "Handloom"],
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&auto=format&fit=crop",
    fabric: "Double-Twisted Mulberry Silk & 24K Zari",
    colour: "Imperial Burgundy & Antique Gold",
    bodyHex: "#4F0E17",
    borderHex: "#E8D48B",
    zariDetails: "Combined Korvai temple border with Kadwa floral pallu",
    price: "₹72,000",
    priceValue: 72000,
    description:
      "StyleRack's flagship collector edition uniting Kanchipuram's structural Korvai border with Banarasi floral brocade.",
    weavingTechnique:
      "Dual-cluster collaboration combining three-shuttle Korvai border interlocking with hand-inlaid Kadwa gold motifs.",
    motifStory:
      "Temple gopurams meet royal lotus medallions—celebrating the unity of India's greatest weaving traditions.",
    heritageStory:
      "Created as an heirloom collector's piece, numbered individually with its own digital provenance certificate.",
    artisanInformation: {
      isSample: true,
      name: "StyleRack Master Guild (Sample Profile)",
      role: "Cross-Regional Heritage Collaboration",
      location: "Kanchipuram & Varanasi",
      story:
        "Demonstration profile: A joint collector's commission bringing together master silk weavers across regions.",
    },
    careInstructions: [
      "Dry clean strictly by heirloom textile specialists.",
      "Store in cedar-lined or unbleached cotton archival wrap.",
      "Refold every 3 months along alternating lines.",
    ],
    qrPath: "/qr/royal-heritage-edition.svg",
    storyPath: "/saree-stories/royal-heritage-edition.html",
  },
];
