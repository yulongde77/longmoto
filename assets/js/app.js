(function () {
  "use strict";
  var S = window.SHOP || {}, P = window.PRODUCTS || [];
  var KEY = "moto_quote_v1";

  function money(n) { return (S.currencySymbol || "$") + (Math.round(n * 100) / 100).toFixed(2); }
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  function toast(msg) {
    var t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.style.opacity = "1"; t.style.transform = "translate(-50%,0)";
    clearTimeout(t._t);
    t._t = setTimeout(function () { t.style.opacity = "0"; t.style.transform = "translate(-50%,20px)"; }, 3000);
  }

  var ICONS = {
    mount: '<rect x="23" y="12" width="18" height="26" rx="3"/><path d="M10 46h44"/><path d="M27 38v8"/><path d="M37 38v8"/><path d="M25 46h14"/><path d="M29 20h6"/>',
    seat: '<path d="M10 42h44"/><path d="M13 42c0-8 6-13 13-14l10-2c6-1 10 3 10 8v8"/><path d="M26 34c5-2 9-2 13-1"/>',
    hook: '<rect x="24" y="10" width="16" height="7" rx="2"/><path d="M32 17v13"/><path d="M32 30c0 7-5 12-12 12s-12-5-12-12"/>'
  };
  function icon(n, cls) {
    return '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round" class="' + (cls || "") + '">' +
      (ICONS[n] || ICONS.mount) + "</svg>";
  }

  /* ---------- quote cart ---------- */
  var mem = null;
  function readQ() {
    if (mem) return mem;
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function writeQ(items) {
    mem = items;
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
    paintCount(); if ($("#quote-page")) paintQuote();
  }
  function lines() {
    return readQ().map(function (l) { var p = byId(l.id); return p ? { p: p, qty: l.qty } : null; }).filter(Boolean);
  }
  function addQuote(id, qty) {
    var items = readQ(), hit = null;
    for (var i = 0; i < items.length; i++) if (items[i].id === id) hit = items[i];
    if (hit) hit.qty += qty; else items.push({ id: id, qty: qty });
    writeQ(items);
    toast("Added to quote request — " + byId(id).title);
  }
  function setQty(id, qty) {
    var items = readQ();
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id) { items[i].qty = qty; if (qty <= 0) items.splice(i, 1); break; }
    }
    writeQ(items);
  }
  function paintCount() {
    var n = readQ().reduce(function (a, l) { return a + l.qty; }, 0);
    $$("[data-quote-count]").forEach(function (el) { el.textContent = n; el.style.display = n ? "" : "none"; });
  }

  /* ---------- render ---------- */
  function card(p) {
    return '<article class="card">' +
      '<a class="card-media" href="product.html?id=' + p.id + '" style="background:' + p.tint + '">' +
      (p.tag ? '<span class="tag">' + p.tag + "</span>" : "") + icon(p.icon) + "</a>" +
      '<div class="card-body">' +
      '<a href="product.html?id=' + p.id + '"><h3 class="card-title">' + p.title + "</h3></a>" +
      '<div class="card-sub">' + p.subtitle + "</div>" +
      '<div class="card-price"><b>' + money(p.retail) + "</b><span>retail · MOQ " + p.moq + "</span></div>" +
      "</div></article>";
  }
  function paintGrids() {
    $$("[data-grid]").forEach(function (box) { box.innerHTML = P.map(card).join(""); });
  }

  function paintProduct() {
    var root = $("#pdp"); if (!root) return;
    var id = new URLSearchParams(location.search).get("id");
    var p = byId(id) || P[0]; if (!p) return;
    document.title = p.title + " — " + S.brand;

    var ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "Product", name: p.title,
      description: p.blurb, sku: p.id, brand: { "@type": "Brand", name: S.brand },
      offers: { "@type": "Offer", price: p.retail.toFixed(2), priceCurrency: S.currency || "USD",
        availability: "https://schema.org/InStock" }
    });
    document.head.appendChild(ld);

    root.innerHTML =
      '<div class="pdp-media"><div class="pdp-main" style="background:' + p.tint + '">' + icon(p.icon) + "</div></div>" +
      "<div>" +
        '<div class="eyebrow">' + p.subtitle + "</div>" +
        "<h1>" + p.title + "</h1>" +
        '<p class="lead">' + p.blurb + "</p>" +
        '<div class="pdp-price"><b>' + money(p.retail) + "</b><span>retail · wholesale " + p.wholesale + " · MOQ " + p.moq + "</span></div>" +
        '<div class="buy-row">' +
          '<div class="qty"><button data-q="-1" aria-label="Less">−</button><span id="pdp-qty">' + p.moq + '</span><button data-q="1" aria-label="More">+</button></div>' +
          '<button class="btn" id="pdp-add">Add to quote request</button>' +
        "</div>" +
        '<p class="hint">No payment online. Add to the request list, then send it on WhatsApp.</p>' +
        '<div class="spec">' + p.specs.map(function (s) { return "<div><dt>" + s[0] + "</dt><dd>" + s[1] + "</dd></div>"; }).join("") + "</div>" +
        '<ul class="num-list" style="margin-top:28px">' + p.bullets.map(function (b, i) {
          return '<li><span class="i">0' + (i + 1) + "</span><div>" + b + "</div></li>";
        }).join("") + "</ul>" +
      "</div>";

    var qty = p.moq;
    $$("[data-q]", $("#pdp")).forEach(function (b) {
      b.addEventListener("click", function () {
        qty = Math.max(p.moq, qty + Number(b.getAttribute("data-q")));
        $("#pdp-qty").textContent = qty;
      });
    });
    $("#pdp-add").addEventListener("click", function () { addQuote(p.id, qty); });
  }

  /* ---------- quote page ---------- */
  function paintQuote() {
    var box = $("[data-quote-items]"); if (!box) return;
    var ls = lines();
    box.innerHTML = ls.length ? ls.map(function (l) {
      return '<div class="line">' +
        '<div class="line-thumb" style="background:' + l.p.tint + '">' + icon(l.p.icon) + "</div>" +
        "<div><div class=\"line-name\">" + l.p.title + "</div>" +
        '<div class="line-meta">MOQ ' + l.p.moq + " · wholesale " + l.p.wholesale + "</div></div>" +
        '<div style="display:flex;align-items:center;gap:16px">' +
          '<input class="qty-input" type="number" min="' + l.p.moq + '" value="' + l.qty + '" data-qty-for="' + l.p.id + '">' +
          '<button class="link-arrow" data-remove="' + l.p.id + '" style="background:none;border:0;border-bottom:1px solid var(--ink)">Remove</button>' +
        "</div></div>";
    }).join("") : '<div class="empty"><h2>Nothing requested yet.</h2><p>Pick a part, then come back and send the list.</p><a class="btn btn-ghost" href="products.html">Browse parts</a></div>';
    var send = $("#send-quote");
    if (send) send.style.display = ls.length ? "" : "none";
    var form = $("#quote-form");
    if (form) form.style.display = ls.length ? "" : "none";
  }

  function waLink() {
    var ls = lines();
    var who = ($("#f-name") || {}).value || "";
    var country = ($("#f-country") || {}).value || "";
    var msg = ($("#f-msg") || {}).value || "";
    var body = "Hi " + (S.brand || "") + ", I would like a quotation.\n\n";
    ls.forEach(function (l) { body += "• " + l.p.title + " — " + l.qty + " pcs\n"; });
    body += "\nName: " + who + "\nCountry: " + country;
    if (msg) body += "\nNotes: " + msg;
    return "https://wa.me/" + (S.whatsapp || "") + "?text=" + encodeURIComponent(body);
  }

  function bind() {
    document.addEventListener("click", function (e) {
      var rm = e.target.closest("[data-remove]");
      if (rm) { setQty(rm.getAttribute("data-remove"), 0); return; }
      var nt = e.target.closest(".nav-toggle");
      if (nt) { var n = $(".nav"); if (n) n.classList.toggle("open"); }
    });
    document.addEventListener("change", function (e) {
      var q = e.target.closest("[data-qty-for]");
      if (q) {
        var id = q.getAttribute("data-qty-for");
        var p = byId(id);
        var v = Math.max(p ? p.moq : 1, parseInt(q.value, 10) || 1);
        q.value = v; setQty(id, v);
      }
    });
    var send = $("#send-quote");
    if (send) send.addEventListener("click", function (e) {
      e.preventDefault();
      if (!lines().length) { toast("Your request list is empty."); return; }
      var url = waLink();
      if (S.formEndpoint) {
        fetch(S.formEndpoint, {
          method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ items: lines().map(function (l) { return l.p.title + " x" + l.qty; }),
            name: ($("#f-name") || {}).value, country: ($("#f-country") || {}).value,
            message: ($("#f-msg") || {}).value })
        }).catch(function () {});
      }
      window.open(url, "_blank");
      toast("Opening WhatsApp — press send there.");
    });
    var wa = $(".wa-float");
    if (wa) wa.href = "https://wa.me/" + (S.whatsapp || "") + "?text=" +
      encodeURIComponent("Hi " + (S.brand || "") + ", I saw your site and would like to ask about pricing.");
  }

  function boot() {
    if (S.brand) $$("[data-brand]").forEach(function (e) { e.textContent = S.brand; });
    paintGrids(); paintProduct(); paintCount();
    if ($("#quote-page")) paintQuote();
    bind();
    var wa = $(".wa-float"); if (wa) wa.target = "_blank";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
