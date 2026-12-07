/* =========================================================
   MOTO — 站点配置与产品数据
   改这一个文件，全站跟着变。
   ========================================================= */

window.SHOP = {
  brand: "Long Moto",
  tagline: "Parts for the daily ride.",
  accentNote: "Factory-side supply · Indonesia · Vietnam · Gulf",

  /* WhatsApp：国家码 + 号码，不要加 + 和空格
     ↑ 上线前务必核对这个号码 */
  whatsapp: "8613336122183",
  whatsappDisplay: "+86 133 3612 2183",

  email: "hello@longmoto.example",
  currency: "USD",
  currencySymbol: "$",

  /* 本地货币估算（只做展示，不参与计算） */
  fx: [
    { code: "IDR", rate: 15800, prefix: "Rp " },
    { code: "AED", rate: 3.67, prefix: "AED " }
  ],

  /* 询价表单可选填 Formspree 地址；留空则直接跳 WhatsApp */
  formEndpoint: ""
};

window.PRODUCTS = [
  /* =========================================================
     ★★★ 只改这三个数字就能上线 ★★★

     retail    = 零售价（打样价，客户买 1 件测试用）—— 客户看得见
     wholesale = 批发价区间（纯展示，真实报价在 WhatsApp 里谈）
     moq       = 起订量（数量选择器的起点）

     换算参考（1 USD ≈ 7.2 CNY）：
       批发 $6.80 ≈ ¥49 ｜ 采购成本 ¥8–15 → 毛利约 ¥34–41
       批发 $4.90 ≈ ¥35 ｜ 采购成本 ¥10–18 → 毛利约 ¥17–25
       批发 $1.30 ≈  ¥9 ｜ 采购成本 ¥3–6  → 毛利约  ¥3–6
     以上都不含运费（报 FOB 价，运费单独报）。

     改完直接保存，刷新页面就生效，不用重新构建。
     ========================================================= */

  {
    id: "handlebar-mount",
    title: "Handlebar Phone Mount",
    subtitle: "Aluminium clamp · silicone ball joint",
    retail: 14.9,
    wholesale: "$6.80 – 8.20",
    moq: 50,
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
    bullets: ["Fits scooter and motorcycle bars", "Screen stays readable in sunlight", "Sample available before bulk"]
  },
  {
    id: "seat-cover",
    title: "Sun-Proof Seat Cover",
    subtitle: "Reflective weave · elastic hem",
    retail: 11.5,
    wholesale: "$4.90 – 6.10",
    moq: 100,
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
    bullets: ["Fits most scooters and underbones", "Folds into the underseat box", "Colour options: silver / black"]
  },
  {
    id: "cargo-hook",
    title: "Steel Cargo Hook",
    subtitle: "Load-rated 5 kg · no tools",
    retail: 3.9,
    wholesale: "$1.30 – 1.80",
    moq: 200,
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
    bullets: ["Ten-second install, one bolt", "Holds a 1.5 L bottle without swinging", "Great as a free add-on to bulk orders"]
  }
];
