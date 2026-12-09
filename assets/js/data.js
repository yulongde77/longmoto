/* =========================================================
   Long Moto — 站点配置与产品数据 (v2)
   改这一个文件，全站跟着变。
   ========================================================= */

window.SHOP = {
  brand: "Long Moto",
  tagline: "Parts for the daily ride.",

  whatsapp: "8613336122183",
  whatsappDisplay: "+86 133 3612 2183",

  /* 留空 = 全站不显示邮箱按钮（比显示 .example 假邮箱安全）
     买了域名、开了 Cloudflare Email Routing 之后填进来即可 */
  email: "yulongde2025@gmail.com",

  currency: "USD",
  currencySymbol: "$",

  /* 统计：填了才生效，不填不影响任何功能 */
  ga4: "",            /* 例 "G-XXXXXXXXXX" */
  cfBeacon: "",       /* Cloudflare Web Analytics token，也可在面板一键开启 */

  formEndpoint: "",   /* 可选 Formspree 地址，留空走 WhatsApp / 邮件 */

  /* 用于 canonical 与分享链接，换域名时只改这一行 */
  baseUrl: "https://longmoto.yulongde2025.workers.dev",

  /* 订单条款：出现在每个产品页下方，买家询盘前最想看的四行 */
  trade: [
    ["Incoterms", "FOB Ningbo &middot; CIF on request"],
    ["Payment", "T/T 30% deposit, 70% before dispatch &middot; PayPal for samples"],
    ["Carton", "Pieces per carton, gross weight and CBM confirmed per order"],
    ["Lead time", "5&ndash;8 working days after deposit, then transit"]
  ]
};

/* =========================================================
   产品数据
   retail    = 零售价/打样价，客户看得见；null = 待采购，显示"Ask for price"
   wholesale = 批发价区间（纯展示，真实报价在 WhatsApp 里谈）
   moq       = 起订量
   status    = "sourcing" 表示还没定供应商，规格为品类通行值
   idn       = 印尼语（id.html 使用）
   ========================================================= */

window.PRODUCTS = [

  {
    id: "handlebar-mount",
    title: "Handlebar Phone Mount",
    subtitle: "Aluminium clamp · silicone ball joint",
    retail: 14.9,
    wholesale: "$6.80 – 8.20",
    moq: 50,
    photo: "",
    icon: "mount",
    tint: "#EDE7DC",
    tag: "Best seller",
    blurb: "One hand to mount, one click to lock. The silicone ball joint holds its angle on bad roads — the plastic ones do not.",
    specs: [
      ["Material", "6061 aluminium clamp, ABS body"],
      ["Clamp range", "22–32 mm handlebar"],
      ["Rotation", "360° ball joint, locking ring"],
      ["Water resistance", "IPX5 (rain, not submersion)"],
      ["Weight", "118 g"],
      ["Packing", "1 pc / box, 100 pcs / carton"]
    ],
    bullets: ["Fits scooter and motorcycle bars", "Screen stays readable in sunlight", "Sample available before bulk"],
    idn: {
      title: "Holder HP Handlebar",
      subtitle: "Klem aluminium · engsel silikon",
      blurb: "Sekali pasang, sekali klik. Engsel silikon tetap kencang di jalan rusak — yang plastik tidak."
    }
  },

  {
    id: "seat-cover",
    title: "Sun-Proof Seat Cover",
    subtitle: "Reflective weave · elastic hem",
    retail: 11.5,
    wholesale: "$4.90 – 6.10",
    moq: 100,
    photo: "",
    icon: "seat",
    tint: "#E7E3DA",
    tag: "",
    blurb: "Parked in the sun, a black seat hits 65°C. This cover keeps it under 42°C — measured, not claimed.",
    specs: [
      ["Top layer", "Aluminised reflective weave"],
      ["Lining", "3 mm foam, non-slip"],
      ["Fit", "Universal, elastic hem 95–130 cm"],
      ["Heat test", "65°C → 41°C after 30 min, direct sun"],
      ["Weight", "210 g"],
      ["Packing", "1 pc / polybag, 60 pcs / carton"]
    ],
    bullets: ["Fits most scooters and underbones", "Folds into the underseat box", "Colour options: silver / black"],
    idn: {
      title: "Sarung Jok Anti Panas",
      subtitle: "Anyaman reflektif · karet elastis",
      blurb: "Jok hitam di bawah matahari bisa 65°C. Sarung ini menahannya di bawah 42°C — diukur, bukan klaim."
    }
  },

  {
    id: "cargo-hook",
    title: "Steel Cargo Hook",
    subtitle: "Load-rated 5 kg · no tools",
    retail: 3.9,
    wholesale: "$1.30 – 1.80",
    moq: 200,
    photo: "",
    icon: "hook",
    tint: "#EDE4DD",
    tag: "",
    blurb: "For the drink, the helmet, the bag of groceries. Bolts onto the bar in ten seconds and stays put over potholes.",
    specs: [
      ["Material", "Powder-coated steel"],
      ["Load rating", "5 kg tested, static and ridden"],
      ["Fitting", "Handlebar 22–28 mm, hex bolt included"],
      ["Finish", "Matte black / chrome"],
      ["Weight", "86 g"],
      ["Packing", "1 pc / bag, 200 pcs / carton"]
    ],
    bullets: ["Ten-second install, one bolt", "Holds a 1.5 L bottle without swinging", "Great as a free add-on to bulk orders"],
    idn: {
      title: "Pengait Barang Baja",
      subtitle: "Kuat 5 kg · tanpa alat",
      blurb: "Untuk minuman, helm, atau belanjaan. Terpasang sepuluh detik dan tidak lepas di jalan bergelombang."
    }
  },

  {
    id: "helmet-lock",
    title: "Helmet Lock &amp; Cable",
    subtitle: "1.2 m coated cable · barrel lock",
    retail: null,
    wholesale: "Quote",
    moq: 100,
    photo: "",
    icon: "lock",
    tint: "#EAE4D6",
    tag: "",
    status: "sourcing",
    blurb: "For riders who leave the helmet on the mirror and come back to nothing. Coated cable, so it does not mark the paint.",
    specs: [
      ["Cable", "1.2 m, 6 mm, PVC coated"],
      ["Lock", "3-digit barrel, zinc alloy"],
      ["Fitting", "Loops through helmet D-ring and bar"],
      ["Colour", "Black, other colours by order"],
      ["Packing", "1 pc / bag, 100 pcs / carton"]
    ],
    bullets: ["Cheap add-on that lifts order value", "No tools needed", "Popular with delivery riders"],
    idn: { title: "Kunci Helm + Kabel", subtitle: "Kabel 1,2 m · kunci kombinasi" }
  },

  {
    id: "mirror-pair",
    title: "Universal Mirror Pair",
    subtitle: "8 mm &amp; 10 mm threads · convex glass",
    retail: null,
    wholesale: "Quote",
    moq: 100,
    photo: "",
    icon: "mirror",
    tint: "#E6E1D8",
    tag: "",
    status: "sourcing",
    blurb: "Both thread sizes in one box, so one SKU covers most scooters on the road. Convex glass, wide field, no vibration blur.",
    specs: [
      ["Threads", "8 mm and 10 mm adaptors included"],
      ["Glass", "Convex, blue anti-glare option"],
      ["Housing", "ABS, matte black"],
      ["Stem", "Steel, 10 mm"],
      ["Packing", "1 pair / box, 50 pairs / carton"]
    ],
    bullets: ["One SKU fits most models", "Replaces broken mirrors fast", "Steady at 60 km/h"],
    idn: { title: "Sepasang Spion Universal", subtitle: "Drat 8 mm &amp; 10 mm · kaca cembung" }
  },

  {
    id: "usb-charger",
    title: "Handlebar USB Charger",
    subtitle: "2.1 A · waterproof cap",
    retail: null,
    wholesale: "Quote",
    moq: 100,
    photo: "",
    icon: "usb",
    tint: "#EDE7DC",
    tag: "",
    status: "sourcing",
    blurb: "For riders running a phone as a navigation screen. Wired to the bike, capped against rain, 2.1 A so the battery actually climbs.",
    specs: [
      ["Output", "5 V / 2.1 A single port"],
      ["Input", "12–24 V, fused harness"],
      ["Sealing", "Rubber cap, splash resistant"],
      ["Mount", "Handlebar clamp 22–28 mm"],
      ["Packing", "1 pc / box, 100 pcs / carton"]
    ],
    bullets: ["Pairs naturally with the phone mount", "Fused harness included", "Tested on 12 V and 24 V bikes"],
    idn: { title: "Charger USB Handlebar", subtitle: "2,1 A · tutup anti air" }
  },

  {
    id: "rain-cover",
    title: "Scooter Rain Cover",
    subtitle: "Ripstop nylon · elastic hem",
    retail: null,
    wholesale: "Quote",
    moq: 100,
    photo: "",
    icon: "cover",
    tint: "#E8E4DA",
    tag: "",
    status: "sourcing",
    blurb: "A cover that packs to the size of a fist and keeps the seat dry through a tropical downpour, not just a drizzle.",
    specs: [
      ["Fabric", "190T ripstop nylon, PU coated"],
      ["Size", "M / L / XL, elastic hem"],
      ["Packed size", "Approx. 20 × 12 cm"],
      ["Seams", "Taped, lock holes at front and rear"],
      ["Packing", "1 pc / pouch, 50 pcs / carton"]
    ],
    bullets: ["Sells year-round in SEA", "Three sizes cover most scooters", "Bulk price drops sharply at 500 pcs"],
    idn: { title: "Cover Motor Anti Hujan", subtitle: "Nilon ripstop · karet elastis" }
  },

  {
    id: "brake-lever",
    title: "CNC Brake Lever",
    subtitle: "6061 alloy · 6-position reach",
    retail: null,
    wholesale: "Quote",
    moq: 100,
    photo: "",
    icon: "lever",
    tint: "#EBE5DA",
    tag: "",
    status: "sourcing",
    blurb: "The upgrade riders buy after the third drop. Machined, not cast, with an adjustable reach that fits small hands.",
    specs: [
      ["Material", "6061-T6 CNC, anodised"],
      ["Reach", "6 positions, tool-free dial"],
      ["Fit", "Model-specific — send us your bike list"],
      ["Colours", "Black, silver, gold, red"],
      ["Packing", "1 pair / box, 50 pairs / carton"]
    ],
    bullets: ["Higher margin than plastic parts", "Model list required before quoting", "Colour mix welcome at 300 pairs"],
    idn: { title: "Tuas Rem CNC", subtitle: "Alloy 6061 · 6 posisi" }
  },

  {
    id: "floor-mat",
    title: "Scooter Floor Mat",
    subtitle: "Cut-to-model rubber · anti-slip",
    retail: null,
    wholesale: "Quote",
    moq: 200,
    photo: "",
    icon: "mat",
    tint: "#E7E2D9",
    tag: "",
    status: "sourcing",
    blurb: "Cheap to make, cheap to ship, and every delivery rider wears one out. A volume line rather than a margin line.",
    specs: [
      ["Material", "Rubber compound, 3 mm"],
      ["Pattern", "Cut to model — send your bike list"],
      ["Backing", "Anti-slip texture"],
      ["Colours", "Black, grey"],
      ["Packing", "1 pc / bag, 100 pcs / carton"]
    ],
    bullets: ["High repeat purchase", "Low unit price, good for mixed containers", "Model list required before quoting"],
    idn: { title: "Karpet Bordes Motor", subtitle: "Karet potong per model" }
  }

];
