/* =========================================================
   Long Moto — 站点逻辑 (v2)
   新增：统计埋点、产品页直连 WhatsApp、移动端吸底、订单条款、
        询价单邮件/复制兜底、多语言、canonical、Organization 结构化数据
   ========================================================= */
(function () {
  "use strict";

  var S = window.SHOP || {}, P = window.PRODUCTS || [];
  var KEY = "moto_quote_v1";
  var LANG = (document.documentElement.lang || "en").toLowerCase().indexOf("id") === 0 ? "id" : "en";

  var TXT = {
    en: {
      add: "Add to quote",
      wa: "Get price on WhatsApp",
      ask: "Ask for price",
      retail: "retail · MOQ ",
      src: "sourcing · price on request",
      sendEmail: "Send by email",
      orEmail: "or email us",
      copy: "Copy list",
      copied: "List copied — paste it anywhere",
      emptyH: "Nothing requested yet.",
      emptyP: "Pick a part, then come back and send the list.",
      browse: "Browse parts",
      more: "Don't see your part?",
      moreSub: "Send a photo, we source it",
      tradeH: "Order terms",
      notice: "Specs shown are typical for this category. The final spec is confirmed on the sample."
    },
    id: {
      add: "Tambah ke daftar",
      wa: "Tanya harga via WhatsApp",
      ask: "Tanya harga",
      retail: "harga · min. ",
      src: "sourcing · harga menyusul",
      sendEmail: "Kirim lewat email",
      orEmail: "atau email kami",
      copy: "Salin daftar",
      copied: "Daftar tersalin",
      emptyH: "Belum ada permintaan.",
      emptyP: "Pilih spare part, lalu kirim daftarnya.",
      browse: "Lihat spare part",
      more: "Tidak ada yang cocok?",
      moreSub: "Kirim foto, kami carikan",
      tradeH: "Ketentuan pesanan",
      notice: "Spesifikasi di atas umum untuk kategori ini. Spesifikasi akhir dikonfirmasi lewat sampel."
    }
  };
  function T(k) { return (TXT[LANG] && TXT[LANG][k]) || TXT.en[k]; }
  function pf(p, f) { return (LANG !== "en" && p.idn && p.idn[f]) ? p.idn[f] : (p[f] || ""); }
  /* 数据里为了 HTML 好看用了实体，纯文本场景（title / WhatsApp / 复制）要还原 */
  function plain(s) {
    return String(s || "")
      .replace(/&amp;/g, "&").replace(/&ndash;/g, "–")
      .replace(/&middot;/g, "·").replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
  }

  function money(n) { return (S.currencySymbol || "$") + (Math.round(n * 100) / 100).toFixed(2); }
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* ---------- 注入 v2 样式（不动 style.css） ---------- */
  function ensureStyle() {
    if ($("#lm-v2")) return;
    var st = document.createElement("style");
    st.id = "lm-v2";
    st.textContent = [
      '.lang-switch{font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);border:1px solid var(--line);padding:6px 10px;border-radius:2px}',
      '.lang-switch:hover{color:var(--ink);border-color:var(--ink)}',
      '.mail-alt{display:inline-flex;align-items:center;font-size:12.5px;color:var(--muted);border-bottom:1px solid var(--line);padding-bottom:1px;margin-left:14px;white-space:nowrap}',
      '.mail-alt:hover{color:var(--ink);border-color:var(--ink)}',
      '@media (max-width:640px){.mail-alt{margin-left:0;margin-top:10px}}',
      '.card.is-sourcing .card-media{border:1px dashed var(--line)}',
      /* 实拍图：有图时铺满卡片，没图维持线条图标 */
      '.card-media.has-photo{background:#fff}',
      '.card-photo{display:block;width:100%;height:100%;object-fit:cover}',
      '.pdp-main.has-photo{padding:0;background:#fff;overflow:hidden}',
      '.pdp-main.has-photo .card-photo{max-height:520px;object-fit:contain;background:#fff}',
      '.line-thumb.has-photo{padding:0;overflow:hidden;background:#fff}',
      '.line-thumb.has-photo .card-photo{object-fit:cover}',
      '.card.is-sourcing .card-price b{font-family:var(--sans);font-size:14px;letter-spacing:.02em}',
      '.notice{margin:18px 0 0;padding:12px 14px;border-left:2px solid var(--accent);background:#fff;font-size:12.5px;color:var(--muted)}',
      '.trade{margin-top:34px;border-top:1px solid var(--line);padding-top:26px}',
      '.trade>div{display:grid;grid-template-columns:150px 1fr;gap:18px;padding:11px 0;border-bottom:1px solid var(--line);font-size:14px}',
      '.trade dt{color:var(--muted)}',
      '.copy-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}',
      '.sticky-bar{display:none}',
      '.srci-hero{padding:76px 0 0}',
      '.src-steps{counter-reset:s}',
      '.src-steps li{display:grid;grid-template-columns:44px 1fr;gap:18px;padding:24px 0;border-top:1px solid var(--line);color:#3E3A32;font-size:15px}',
      '.src-steps li b{display:block;color:var(--ink);font-weight:600;margin-bottom:4px;font-size:16px}',
      '.src-steps li span.n{font-family:var(--serif);color:var(--accent);font-size:16px}',
      '.two-list{display:grid;grid-template-columns:1fr 1fr;gap:44px;margin:34px 0 0}',
      '.two-list h3{font-family:var(--sans);font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:14px}',
      '.two-list li{padding:9px 0 9px 20px;position:relative;font-size:14.5px;color:#3E3A32;border-top:1px solid var(--line)}',
      '.two-list li::before{content:"";position:absolute;left:4px;top:19px;width:5px;height:1px;background:var(--accent)}',
      '.two-list.no li::before,.two-list .no li::before{background:var(--muted)}',
      '.two-list.rows{grid-template-columns:1fr;gap:0;margin:18px 0 0}',
      '@media(max-width:1000px){',
      '.pdp .buy-row{display:none}',
      '.sticky-bar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:130;gap:10px;padding:10px 14px;background:rgba(255,255,255,.97);border-top:1px solid var(--line);backdrop-filter:blur(10px)}',
      '.sticky-bar .btn{flex:1;padding:15px 12px}',
      'body.has-sticky{padding-bottom:104px}',
      'body.has-sticky .wa-float{display:none}',
      '.two-list{grid-template-columns:1fr;gap:26px}',
      '.header-inner{gap:10px}',
      '.head-right{gap:10px;flex:0 0 auto}',
      '.logo{font-size:19px}',
      '.quote-link{font-size:11px;letter-spacing:.06em;white-space:nowrap}',
      '.lang-switch{display:none}',
      '}',
      '@media(max-width:430px){',
      '.sticky-bar{gap:8px;padding:8px 10px}',
      '.sticky-bar .btn{padding:13px 8px;font-size:10.5px;letter-spacing:.05em}',
      '.announce{font-size:9.5px;letter-spacing:.1em;padding:8px 12px}',
      '}'
    ].join("\n");
    document.head.appendChild(st);
  }

  /* ---------- 统计 ---------- */
  function ensureGtag() {
    if (!S.ga4 || window.gtag) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(S.ga4);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", S.ga4);
  }
  function ensureBeacon() {
    if (!S.cfBeacon || $("script[data-cf-beacon]")) return;
    var s = document.createElement("script");
    s.defer = true;
    s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", JSON.stringify({ token: S.cfBeacon }));
    document.head.appendChild(s);
  }
  function track(name, params) {
    var d = Object.assign({ page: location.pathname + location.search, lang: LANG }, params || {});
    try { if (S.ga4) { ensureGtag(); window.gtag("event", name, d); } } catch (e) {}
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: name }, d));
  }

  /* ---------- 小工具 ---------- */
  function toast(msg) {
    var t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.style.opacity = "1"; t.style.transform = "translate(-50%,0)";
    clearTimeout(t._t);
    t._t = setTimeout(function () { t.style.opacity = "0"; t.style.transform = "translate(-50%,20px)"; }, 3000);
  }
  function waLink(text) { return "https://wa.me/" + (S.whatsapp || "") + "?text=" + encodeURIComponent(text); }

  var ICONS = {
    mount: '<rect x="23" y="12" width="18" height="26" rx="3"/><path d="M10 46h44"/><path d="M27 38v8"/><path d="M37 38v8"/><path d="M25 46h14"/><path d="M29 20h6"/>',
    seat: '<path d="M10 42h44"/><path d="M13 42c0-8 6-13 13-14l10-2c6-1 10 3 10 8v8"/><path d="M26 34c5-2 9-2 13-1"/>',
    hook: '<rect x="24" y="10" width="16" height="7" rx="2"/><path d="M32 17v13"/><path d="M32 30c0 7-5 12-12 12s-12-5-12-12"/>',
    lock: '<rect x="24" y="28" width="16" height="20" rx="3"/><path d="M28 28v-6a4 4 0 0 1 8 0v6"/><path d="M32 36v6"/>',
    mirror: '<rect x="12" y="18" width="14" height="10" rx="3"/><rect x="38" y="18" width="14" height="10" rx="3"/><path d="M19 28v16M45 28v16M12 46h40"/>',
    usb: '<rect x="24" y="26" width="16" height="22" rx="3"/><path d="M28 26v-6M36 26v-6"/><path d="M32 33l-2 5h4l-2 5"/>',
    cover: '<path d="M12 44c0-16 9-26 20-26s20 10 20 26"/><path d="M12 44h40"/><path d="M18 50h28"/>',
    lever: '<path d="M10 42h22l12-12"/><circle cx="46" cy="26" r="4"/><path d="M10 36v12"/>',
    mat: '<rect x="12" y="24" width="40" height="20" rx="4"/><path d="M20 30v8M28 30v8M36 30v8M44 30v8"/>',
    shield: '<path d="M32 10l16 6v13c0 12-8 20-16 25-8-5-16-13-16-25V16z"/><path d="M32 24v10"/>',
    weight: '<rect x="22" y="18" width="20" height="26" rx="7"/><path d="M26 18v-4h12v4"/><path d="M22 30h20"/><path d="M28 44v6M36 44v6"/>',
    plate: '<rect x="9" y="20" width="46" height="24" rx="2"/><rect x="15" y="26" width="34" height="12" rx="1"/>'
  };
  function icon(n, cls) {
    return '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round" class="' + (cls || "") + '">' +
      (ICONS[n] || ICONS.mount) + "</svg>";
  }

  /* ---------- 询价车 ---------- */
  var mem = null;
  function readQ() {
    if (mem) return mem;
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function writeQ(items) {
    mem = items;
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
    paintCount();
    if ($("#quote-page")) paintQuote();
  }
  function lines() {
    return readQ().map(function (l) { var p = byId(l.id); return p ? { p: p, qty: l.qty } : null; }).filter(Boolean);
  }
  function addQuote(id, qty) {
    var items = readQ(), hit = null, i;
    for (i = 0; i < items.length; i++) if (items[i].id === id) hit = items[i];
    if (hit) hit.qty += qty; else items.push({ id: id, qty: qty });
    writeQ(items);
    track("add_to_quote", { item: id, qty: qty });
    toast("Added to quote request — " + plain(byId(id).title));
  }
  function setQty(id, qty) {
    var items = readQ(), i;
    for (i = 0; i < items.length; i++) {
      if (items[i].id === id) { items[i].qty = qty; if (qty <= 0) items.splice(i, 1); break; }
    }
    writeQ(items);
  }
  function paintCount() {
    var n = readQ().reduce(function (a, l) { return a + l.qty; }, 0);
    $$("[data-quote-count]").forEach(function (el) { el.textContent = n; el.style.display = n ? "" : "none"; });
  }
  function plainList() {
    var out = lines().map(function (l) { return plain(l.p.title) + " x" + l.qty; }).join("\n");
    var n = ($("#f-name") || {}).value || "", c = ($("#f-country") || {}).value || "", m = ($("#f-msg") || {}).value || "";
    return out + "\n\n" + (n ? "Name: " + n + "\n" : "") + (c ? "Country: " + c + "\n" : "") + (m ? "Notes: " + m : "");
  }

  /* ---------- 列表渲染 ---------- */
  /* 有实图就用实图，没有就退回线条图标 */
  function media(p) {
    if (p.photo) {
      return '<img class="card-photo" src="' + p.photo + '" alt="' + pf(p, "title") + '" loading="lazy">';
    }
    return icon(p.icon);
  }
  function card(p) {
    var price = (p.retail == null)
      ? '<div class="card-price"><b>' + T("ask") + '</b><span>' + T("src") + '</span></div>'
      : '<div class="card-price"><b>' + money(p.retail) + '</b><span>' + T("retail") + p.moq + '</span></div>';
    return '<article class="card' + (p.retail == null ? " is-sourcing" : "") + '">' +
      '<a class="card-media' + (p.photo ? " has-photo" : "") + '" href="product.html?id=' + p.id + '" style="background:' + p.tint + '">' +
      (p.tag ? '<span class="tag">' + p.tag + '</span>' : "") + media(p) + '</a>' +
      '<div class="card-body">' +
      '<a href="product.html?id=' + p.id + '"><h3 class="card-title">' + pf(p, "title") + '</h3></a>' +
      '<div class="card-sub">' + pf(p, "subtitle") + '</div>' + price + '</div></article>';
  }
  function sourcingCard() {
    return '<article class="card is-sourcing"><a class="card-media" href="sourcing.html" style="background:#EFE9DE">' +
      '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M32 20v24M20 32h24"/></svg>' +
      '</a><div class="card-body"><a href="sourcing.html"><h3 class="card-title">' + T("more") + '</h3></a>' +
      '<div class="card-sub">' + T("moreSub") + '</div></div></article>';
  }
  function paintGrids() {
    $$("[data-grid]").forEach(function (box) { box.innerHTML = P.map(card).join("") + sourcingCard(); });
  }

  /* ---------- 产品页 ---------- */
  var pdpItem = null, pdpQty = 1;

  function pdpWaText() {
    if (!pdpItem) return "Hi " + (S.brand || "") + ", I would like a price for a part.";
    return "Hi " + S.brand + ", I would like the price for:\n" +
      plain(pf(pdpItem, "title")) + " — " + pdpQty + " pcs\n" +
      "Country / city: ";
  }
  function refreshWa() {
    var href = waLink(pdpWaText());
    $$('[data-wa="pdp"]').forEach(function (a) { a.href = href; });
  }
  function tradeRows() {
    if (!S.trade || !S.trade.length) return "";
    return '<div class="trade"><div class="eyebrow">' + T("tradeH") + '</div>' +
      S.trade.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("") +
      "</div>";
  }

  function paintProduct() {
    var root = $("#pdp");
    if (!root) return;
    var id = new URLSearchParams(location.search).get("id");
    var p = byId(id) || P[0];
    if (!p) return;
    pdpItem = p; pdpQty = p.moq;

    document.title = plain(pf(p, "title")) + " — " + S.brand;
    var md = $('meta[name="description"]');
    if (md) md.setAttribute("content", plain(pf(p, "blurb")).slice(0, 155));

    if (p.retail != null) {
      var ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.textContent = JSON.stringify({
        "@context": "https://schema.org", "@type": "Product", name: p.title,
        description: p.blurb, sku: p.id, brand: { "@type": "Brand", name: S.brand },
        offers: {
          "@type": "Offer", price: p.retail.toFixed(2), priceCurrency: S.currency || "USD",
          availability: "https://schema.org/InStock"
        }
      });
      document.head.appendChild(ld);
    }

    root.innerHTML =
      '<div class="pdp-media"><div class="pdp-main' + (p.photo ? " has-photo" : "") + '" style="background:' + p.tint + '">' + media(p) + "</div></div>" +
      "<div>" +
        '<div class="eyebrow">' + pf(p, "subtitle") + "</div>" +
        "<h1>" + pf(p, "title") + "</h1>" +
        '<p class="lead">' + pf(p, "blurb") + "</p>" +
        '<div class="pdp-price">' + (p.retail != null
          ? "<b>" + money(p.retail) + '</b><span>retail · wholesale ' + p.wholesale + " · MOQ " + p.moq + "</span>"
          : "<b>" + T("ask") + '</b><span>' + T("src") + " · MOQ " + p.moq + "</span>") + "</div>" +
        '<div class="buy-row">' +
          '<div class="qty"><button data-q="-1" aria-label="Less">&minus;</button>' +
            '<span id="pdp-qty">' + p.moq + "</span>" +
            '<button data-q="1" aria-label="More">+</button></div>' +
          '<a class="btn" data-wa="pdp" href="#" target="_blank" rel="noopener">' + T("wa") + "</a>" +
          '<button class="btn btn-ghost" id="pdp-add">' + T("add") + "</button>" +
        "</div>" +
        '<p class="hint">No payment online. Send the list, we reply with price and freight to your city.</p>' +
        (p.retail == null ? '<p class="notice">' + T("notice") + "</p>" : "") +
        '<div class="spec">' + p.specs.map(function (s) { return "<div><dt>" + s[0] + "</dt><dd>" + s[1] + "</dd></div>"; }).join("") + "</div>" +
        tradeRows() +
        '<ul class="num-list" style="margin-top:28px">' + p.bullets.map(function (b, i) {
          return '<li><span class="i">0' + (i + 1) + "</span><div>" + b + "</div></li>";
        }).join("") + "</ul>" +
      "</div>";

    $$("[data-q]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        pdpQty = Math.max(p.moq, pdpQty + Number(b.getAttribute("data-q")));
        $("#pdp-qty").textContent = pdpQty;
        refreshWa();
        track("qty_change", { item: p.id, qty: pdpQty });
      });
    });
    $("#pdp-add").addEventListener("click", function () { addQuote(p.id, pdpQty); });

    var bar = document.createElement("div");
    bar.className = "sticky-bar";
    bar.innerHTML = '<a class="btn" data-wa="pdp" href="#" target="_blank" rel="noopener">' + T("wa") + "</a>" +
      '<button class="btn btn-ghost" id="pdp-add-2">' + T("add") + "</button>";
    document.body.appendChild(bar);
    document.body.classList.add("has-sticky");
    $("#pdp-add-2").addEventListener("click", function () { addQuote(p.id, pdpQty); });

    refreshWa();
  }

  /* ---------- 询价页 ---------- */
  function mailtoLink() {
    if (!S.email) return "#";
    var body = "Hello " + S.brand + ",\n\nI would like a quotation:\n\n" + plainList() + "\n";
    return "mailto:" + S.email + "?subject=" + encodeURIComponent("Quotation request — " + S.brand) +
      "&body=" + encodeURIComponent(body);
  }

  function paintQuoteExtras() {
    var send = $("#send-quote");
    if (!send || send.getAttribute("data-extras") === "1") return;
    send.setAttribute("data-extras", "1");
    var row = document.createElement("div");
    row.className = "copy-row";
    row.id = "quote-extras";

    if (S.email) {
      var a = document.createElement("a");
      a.className = "btn btn-ghost btn-sm";
      a.textContent = T("sendEmail");
      a.href = mailtoLink();
      a.addEventListener("click", function () { a.href = mailtoLink(); track("email_request"); });
      row.appendChild(a);
    }
    var c = document.createElement("button");
    c.type = "button";
    c.className = "btn btn-ghost btn-sm";
    c.textContent = T("copy");
    c.addEventListener("click", function () {
      var txt = plainList();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { toast(T("copied")); }).catch(function () { toast(txt); });
      } else { toast(txt); }
      track("copy_list", { items: lines().length });
    });
    row.appendChild(c);
    send.parentNode.insertBefore(row, send.nextSibling);
  }

  function paintQuote() {
    var box = $("[data-quote-items]");
    if (!box) return;
    var ls = lines();
    box.innerHTML = ls.length ? ls.map(function (l) {
      return '<div class="line">' +
        '<div class="line-thumb' + (l.p.photo ? " has-photo" : "") + '" style="background:' + l.p.tint + '">' + media(l.p) + "</div>" +
        '<div><div class="line-name">' + pf(l.p, "title") + "</div>" +
        '<div class="line-meta">MOQ ' + l.p.moq + " · wholesale " + l.p.wholesale + "</div></div>" +
        '<div style="display:flex;align-items:center;gap:16px">' +
          '<input class="qty-input" type="number" min="' + l.p.moq + '" value="' + l.qty + '" data-qty-for="' + l.p.id + '">' +
          '<button class="link-arrow" data-remove="' + l.p.id + '" style="background:none;border:0;border-bottom:1px solid var(--ink)">Remove</button>' +
        "</div></div>";
    }).join("") : '<div class="empty"><h2>' + T("emptyH") + "</h2><p>" + T("emptyP") + '</p><a class="btn btn-ghost" href="products.html">' + T("browse") + "</a></div>";

    var send = $("#send-quote");
    if (send) send.style.display = ls.length ? "" : "none";
    var form = $("#quote-form");
    if (form) form.style.display = ls.length ? "" : "none";
    var extras = $("#quote-extras");
    if (extras) extras.style.display = ls.length ? "" : "none";
  }

  function waQuoteLink() {
    var ls = lines();
    var who = ($("#f-name") || {}).value || "";
    var country = ($("#f-country") || {}).value || "";
    var msg = ($("#f-msg") || {}).value || "";
    var body = "Hi " + (S.brand || "") + ", I would like a quotation.\n\n";
    ls.forEach(function (l) { body += "• " + plain(l.p.title) + " — " + l.qty + " pcs\n"; });
    body += "\nName: " + who + "\nCountry: " + country;
    if (msg) body += "\nNotes: " + msg;
    return waLink(body);
  }

  /* ---------- 页面级修补 ---------- */
  function fixEmail() {
    /* 页脚 Email 项在 HTML 里带 hidden，只有 data.js 填了 email 才显示，
       这样源码里不会出现 .example 之类的假地址，JS 失效时也不会露出来 */
    var subject = encodeURIComponent("Enquiry — " + (S.brand || "") + " parts");
    $$("li.ft-mail").forEach(function (li) {
      if (!S.email) { li.parentNode.removeChild(li); return; }
      var a = li.querySelector("a");
      if (!a) return;
      a.href = "mailto:" + S.email + "?subject=" + subject;
      a.addEventListener("click", function () { track("email_click", { where: "footer" }); });
      li.hidden = false;
    });
    $$('a[href^="mailto:"]').forEach(function (a) {
      if (!S.email) {
        var li = a.closest("li");
        if (li) { li.parentNode.removeChild(li); } else { a.style.display = "none"; }
      } else if (a.getAttribute("href").indexOf("subject=") < 0) {
        a.href = "mailto:" + S.email + "?subject=" + subject;
      }
    });
  }
  /* 双通道：每个 WhatsApp 主按钮后面补一个「or email us」文字链 */
  function addEmailCTA() {
    if (!S.email) return;
    var subject = encodeURIComponent("Enquiry — " + (S.brand || "") + " parts");
    var body = encodeURIComponent("Hi " + (S.brand || "") + ", I would like a price for a part.");
    $$("a[data-wa]").forEach(function (a) {
      if (!a.className || a.className.indexOf("btn") < 0) return;
      if (a.className.indexOf("wa-float") >= 0) return;
      if (a.getAttribute("data-mail-added") === "1") return;
      a.setAttribute("data-mail-added", "1");
      var m = document.createElement("a");
      m.className = "mail-alt";
      m.href = "mailto:" + S.email + "?subject=" + subject + "&body=" + body;
      m.textContent = T("orEmail");
      m.addEventListener("click", function () {
        track("email_click", { where: a.getAttribute("data-wa") || "" });
      });
      a.parentNode.insertBefore(m, a.nextSibling);
    });
  }
  function fixWaFloat() {
    var wa = $(".wa-float");
    if (!wa) return;
    wa.href = waLink("Hi " + (S.brand || "") + ", I saw your site and would like a price for a part.");
    wa.target = "_blank";
    wa.rel = "noopener";
    wa.setAttribute("data-wa", "float");
  }
  function addSourcingNav() {
    var nav = $(".nav");
    if (!nav || nav.querySelector('a[href="sourcing.html"]')) return;
    var a = document.createElement("a");
    a.href = "sourcing.html";
    a.textContent = "Sourcing";
    var anchor = nav.querySelector('a[href="products.html"]');
    if (anchor && anchor.parentNode === nav) nav.insertBefore(a, anchor.nextSibling);
    else nav.appendChild(a);
  }
  function addCanonical() {
    if ($('link[rel="canonical"]')) return;
    var l = document.createElement("link");
    l.rel = "canonical";
    l.href = (S.baseUrl || location.origin) + location.pathname.replace(/\/index\.html$/, "/") + (location.search || "");
    document.head.appendChild(l);
  }
  function addOrgSchema() {
    if ($('script[data-org]')) return;
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.setAttribute("data-org", "1");
    s.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: S.brand,
      url: S.baseUrl,
      description: "Motorcycle and scooter parts, sourced and quality-checked in China for buyers in Southeast Asia and the Gulf.",
      address: { "@type": "PostalAddress", addressLocality: "Hangzhou", addressCountry: "CN" },
      contactPoint: [{
        "@type": "ContactPoint", contactType: "sales",
        telephone: "+" + (S.whatsapp || ""), availableLanguage: ["en", "zh", "id"]
      }]
    });
    document.head.appendChild(s);
  }

  function bind() {
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.closest) return;

      var rm = t.closest("[data-remove]");
      if (rm) { setQty(rm.getAttribute("data-remove"), 0); track("remove_item", { item: rm.getAttribute("data-remove") }); return; }

      var nt = t.closest(".nav-toggle");
      if (nt) { var n = $(".nav"); if (n) n.classList.toggle("open"); return; }

      var wa = t.closest('a[href*="wa.me"],a[data-wa]');
      if (wa) {
        track("whatsapp_click", { where: wa.getAttribute("data-wa") || "link", path: location.pathname });
      }
    });

    document.addEventListener("change", function (e) {
      var q = e.target.closest ? e.target.closest("[data-qty-for]") : null;
      if (!q) return;
      var id = q.getAttribute("data-qty-for");
      var p = byId(id);
      var v = Math.max(p ? p.moq : 1, parseInt(q.value, 10) || 1);
      q.value = v;
      setQty(id, v);
    });

    var send = $("#send-quote");
    if (send) send.addEventListener("click", function (e) {
      e.preventDefault();
      if (!lines().length) { toast("Your request list is empty."); return; }
      var url = waQuoteLink();
      track("quote_send", { items: lines().length });

      if (S.formEndpoint) {
        try {
          fetch(S.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              items: lines().map(function (l) { return l.p.title + " x" + l.qty; }),
              name: ($("#f-name") || {}).value,
              country: ($("#f-country") || {}).value,
              message: ($("#f-msg") || {}).value
            })
          }).catch(function () {});
        } catch (err) {}
      }
      window.location.href = url;
    });
  }

  function boot() {
    try {
      ensureStyle();
      ensureBeacon();
      ensureGtag();

      if (S.brand) $$("[data-brand]").forEach(function (e) { e.textContent = S.brand; });

      fixEmail();
      fixWaFloat();
      addEmailCTA();
      addSourcingNav();
      addCanonical();
      addOrgSchema();

      paintGrids();
      paintProduct();
      paintCount();
      if ($("#quote-page")) { paintQuote(); paintQuoteExtras(); }
      bind();

      if (S.ga4) track("page_view", { title: document.title });
    } catch (err) {
      if (window.console) console.error("[lm] boot failed", err);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
