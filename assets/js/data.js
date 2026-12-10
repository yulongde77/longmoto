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
    id: "bar-end-mirror",
    title: "Bar-End Mirror, Billet Alloy",
    subtitle: "6061 billet arm · convex glass · 8 & 10 mm adaptors",
    retail: 16.9,
    wholesale: "$5.50 – 7.20",
    moq: 50,
    photo: "assets/img/products/bar-end-mirror.jpg",
    icon: "mirror",
    tint: "#E8E3D8",
    tag: "New",
    blurb: "Bolt-on bar-end mirror with a machined arm. Fits any 22 mm bar once you pick the right adaptor — both 8 mm and 10 mm are in the box.",
    specs: [
      ["Material", "6061 billet aluminium arm, ABS shell"],
      ["Glass", "Convex, anti-glare"],
      ["Fitting", "8 mm and 10 mm adaptors included"],
      ["Weight", "about 180 g per pair"],
      ["Colour", "Matte black"],
      ["Packing", "1 pair / box"]
    ],
    bullets: ["Universal — fits scooter and motorcycle bars", "Both adaptor sizes in the box", "Sample before bulk"],
    idn: {
      title: "Spion Bar-End Billet",
      subtitle: "Lengan billet 6061 · kaca cembung · adaptor 8 & 10 mm",
      blurb: "Spion ujung stang dengan lengan yang dimachining. Cocok untuk stang 22 mm, adaptor 8 mm dan 10 mm sudah termasuk."
    }
  },

  {
    id: "carbon-mirror",
    title: "CNC Carbon-Look Mirror",
    subtitle: "Machined arm · carbon-weave shell · convex glass",
    retail: 26.9,
    wholesale: "$9.50 – 12.00",
    moq: 30,
    photo: "assets/img/products/carbon-mirror.jpg",
    icon: "mirror",
    tint: "#E4E1DC",
    blurb: "The one buyers ask for by photo. Carbon-weave shell on a machined arm — sells on looks before anyone asks about the spec.",
    specs: [
      ["Material", "CNC aluminium arm, carbon-weave ABS shell"],
      ["Glass", "Convex, anti-glare"],
      ["Fitting", "8 mm and 10 mm adaptors"],
      ["Weight", "about 200 g per pair"],
      ["Finish", "Carbon weave, clear coat"],
      ["Packing", "1 pair / box"]
    ],
    bullets: ["Highest-margin mirror in the range", "Sells on appearance", "Same fitting as the billet pair"],
    idn: {
      title: "Spion CNC Motif Karbon",
      subtitle: "Lengan CNC · rumah carbon weave · kaca cembung",
      blurb: "Model yang paling sering diminta lewat foto. Rumah carbon weave di lengan CNC — laku dari tampilannya."
    }
  },

  {
    id: "colour-mirror",
    title: "Mirror, Colour Series",
    subtitle: "Snake-skin and rainbow shells · full colour board",
    retail: 18.9,
    wholesale: "$6.20 – 8.00",
    moq: 50,
    photo: "assets/img/products/colour-mirror.jpg",
    icon: "mirror",
    tint: "#EAE4D8",
    blurb: "One mirror, six shells. Order the colour board and let the shop pick — this is how the colour-series mirrors actually sell.",
    specs: [
      ["Material", "ABS shell, steel stem"],
      ["Glass", "Convex, anti-glare"],
      ["Fitting", "8 mm and 10 mm adaptors"],
      ["Colours", "Snake-skin (3 variants) plus rainbow"],
      ["Weight", "about 190 g per pair"],
      ["Packing", "1 pair / box, colour board available"]
    ],
    bullets: ["Six shells from one SKU", "Colour board makes the sale in-store", "Low MOQ to test which colour moves"],
    idn: {
      title: "Spion Seri Warna",
      subtitle: "Rumah snake-skin dan rainbow · papan warna lengkap",
      blurb: "Satu spion, enam pilihan rumah. Pesan papan warnanya, pembeli pilih sendiri — begitulah seri warna terjual."
    }
  },

  {
    id: "mirror-crash-ball",
    title: "Mirror with Crash Ball",
    subtitle: "ABS shell · replaceable plastic protector",
    retail: 17.5,
    wholesale: "$5.80 – 7.50",
    moq: 50,
    photo: "assets/img/products/mirror-crash-ball.jpg",
    icon: "mirror",
    tint: "#E6E2D9",
    blurb: "The plastic ball takes the hit so the mirror does not. Cheap to replace, easy to explain — that is the whole sales pitch.",
    specs: [
      ["Material", "ABS shell, steel stem"],
      ["Protector", "Replaceable plastic ball"],
      ["Glass", "Convex, anti-glare"],
      ["Fitting", "8 mm and 10 mm adaptors"],
      ["Weight", "about 200 g per pair"],
      ["Packing", "1 pair / box"]
    ],
    bullets: ["Ball absorbs the drop, mirror survives", "Spare balls can be sold separately", "Good fit for rental and delivery fleets"],
    idn: {
      title: "Spion dengan Bola Pelindung",
      subtitle: "Rumah ABS · pelindung plastik bisa diganti",
      blurb: "Bola plastiknya yang menahan benturan, bukan spionnya. Murah diganti, mudah dijelaskan."
    }
  },

  {
    id: "frame-hook",
    title: "Frame Hook, Bolt-On",
    subtitle: "Steel bracket · M8 bolt · 5 kg load",
    retail: 5.9,
    wholesale: "$1.80 – 2.40",
    moq: 100,
    photo: "assets/img/products/frame-hook.jpg",
    icon: "hook",
    tint: "#EDE6DC",
    blurb: "Bolts to a frame tube and takes a bag in one motion. The cheapest thing on your list that a rider will actually use every day.",
    specs: [
      ["Material", "Steel bracket, powder coated"],
      ["Fixing", "M8 bolt, fits 22–28 mm tube"],
      ["Load", "5 kg (tested)"],
      ["Colours", "Black, gold"],
      ["Weight", "about 60 g"],
      ["Packing", "1 pc / bag"]
    ],
    bullets: ["Low unit price, high attach rate", "Pairs with any bag order", "Damage test video on request"],
    idn: {
      title: "Pengait Rangka Baut",
      subtitle: "Bracket baja · baut M8 · beban 5 kg",
      blurb: "Dipasang di rangka, langsung bisa menahan tas. Barang termurah di daftar yang tetap dipakai tiap hari."
    }
  },

  {
    id: "rocker-arm",
    title: "Rocker Arm, Cast Steel",
    subtitle: "OEM-spec replacement · heat treated",
    retail: 11.9,
    wholesale: "$3.60 – 4.80",
    moq: 50,
    photo: "assets/img/products/rocker-arm.jpg",
    icon: "lever",
    tint: "#E9E4DB",
    blurb: "A wear part, not an accessory. Sells to repair shops because the old one fails, not because the new one looks good.",
    specs: [
      ["Material", "Cast steel, heat treated"],
      ["Fits", "Specify model when ordering"],
      ["Finish", "Black oxide"],
      ["Weight", "about 120 g"],
      ["Packing", "1 pc / bag"]
    ],
    bullets: ["Steady repeat demand from workshops", "Model-specific — tell us the bike", "Check sample against your original part"],
    idn: {
      title: "Rocker Arm Baja Cor",
      subtitle: "Pengganti sesuai OEM · heat treated",
      blurb: "Parts aus, bukan aksesori. Laku di bengkel karena yang lama rusak, bukan karena yang baru terlihat bagus."
    }
  },

  {
    id: "handguard-adv150",
    title: "Handguard Set, ADV150",
    subtitle: "Aluminium · model-specific · pair",
    retail: 24.9,
    wholesale: "$8.50 – 11.00",
    moq: 30,
    photo: "assets/img/products/handguard-adv150.jpg",
    icon: "shield",
    tint: "#E7E4DA",
    blurb: "ADV150 is one of the best-selling scooters in Indonesia and Thailand. This is the accessory every owner adds in the first month.",
    specs: [
      ["Material", "Aluminium bracket, ABS guard"],
      ["Fits", "Honda ADV150 (2020 onward)"],
      ["Finish", "Anodised black"],
      ["Weight", "about 320 g per pair"],
      ["Packing", "1 pair / box with bolts"]
    ],
    bullets: ["Fits a high-volume model in Indonesia and Thailand", "Bolts straight on, no drilling", "Also quote ADV160 on request"],
    idn: {
      title: "Handguard ADV150",
      subtitle: "Aluminium · khusus model · sepasang",
      blurb: "ADV150 termasuk skutik terlaris di Indonesia dan Thailand. Ini aksesori yang hampir semua pemilik pasang di bulan pertama."
    }
  },

  {
    id: "bar-end-slider",
    title: "Bar-End Slider, Anodised",
    subtitle: "Billet alloy + POM cap · black or gold",
    retail: 6.9,
    wholesale: "$2.20 – 2.90",
    moq: 100,
    photo: "assets/img/products/bar-end-slider.jpg",
    icon: "weight",
    tint: "#EDE8DE",
    blurb: "Protects the bar end when the bike goes down, and adds a bit of weight to calm the buzz. Two jobs, one cheap part.",
    specs: [
      ["Material", "Billet aluminium body, POM cap"],
      ["Fixing", "M6 and M8 bolts included"],
      ["Colours", "Black, gold"],
      ["Weight", "about 60 g per pair"],
      ["Packing", "1 pair / bag"]
    ],
    bullets: ["Pairs naturally with the bar-end mirrors", "Cuts handlebar vibration", "Very low unit cost"],
    idn: {
      title: "Slider Ujung Stang Anodized",
      subtitle: "Billet alloy + tutup POM · hitam atau emas",
      blurb: "Melindungi ujung stang saat motor jatuh, sekaligus menambah bobot untuk meredam getaran."
    }
  },

  {
    id: "plate-frame",
    title: "Licence Plate Frame, Titanium",
    subtitle: "Anodised alloy · rainbow finish · universal",
    retail: 4.9,
    wholesale: "$1.40 – 1.90",
    moq: 200,
    photo: "assets/img/products/plate-frame.jpg",
    icon: "plate",
    tint: "#E8E5DB",
    blurb: "The cheapest thing you can add to an order. Rainbow anodising is what sells it in Thailand and Vietnam right now.",
    specs: [
      ["Material", "Anodised aluminium"],
      ["Finish", "Titanium rainbow, three-tone"],
      ["Size", "Universal, fits standard plates"],
      ["Fixing", "Bolts included"],
      ["Weight", "about 70 g"],
      ["Packing", "1 pc / bag"]
    ],
    bullets: ["Impulse item, near-zero decision time", "Perfect order-filler for carton rounding", "Rainbow finish is what the market asks for"],
    idn: {
      title: "Bingkai Plat Titanium",
      subtitle: "Alloy anodized · warna rainbow · universal",
      blurb: "Barang termurah yang bisa ditambahkan ke pesanan. Warna rainbow inilah yang laku di Thailand dan Vietnam sekarang."
    }
  }
];
