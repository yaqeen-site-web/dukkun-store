/* ==========================================================================
   دكان — Core: helpers, i18n, state, catalog access, search index
   ========================================================================== */
(function () {
  "use strict";

  const CFG = window.DUKKAN_CONFIG;
  const KEY = CFG.storageKeys;

  /* ---------- tiny DOM helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const el = (tag, attrs = {}, html) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (v === null || v === undefined || v === false) return;
      if (k === "class") node.className = v;
      else if (k === "dataset") Object.assign(node.dataset, v);
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    });
    if (html !== undefined) node.innerHTML = html;
    return node;
  };
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* ---------- image loading / broken states ---------- */
  const markImg = (img, cls) => {
    img.classList.remove(cls === "is-loaded" ? "is-failed" : "is-loaded");
    img.classList.add(cls);
  };
  document.addEventListener("load", (e) => {
    if (e.target && e.target.tagName === "IMG") markImg(e.target, "is-loaded");
  }, true);
  document.addEventListener("error", (e) => {
    if (e.target && e.target.tagName === "IMG") markImg(e.target, "is-failed");
  }, true);
  const sweepImgs = () =>
    $$("img").forEach((img) => {
      if (img.complete) markImg(img, img.naturalWidth ? "is-loaded" : "is-failed");
    });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sweepImgs);
  else sweepImgs();

  const debounce = (fn, ms = 180) => {
    let id;
    return (...a) => {
      clearTimeout(id);
      id = setTimeout(() => fn(...a), ms);
    };
  };
  const safeParse = (raw, fallback) => {
    try {
      const v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  };

  /* ---------- language ---------- */
  /* One place that touches web storage. Private mode, blocked cookies and a
     full quota all fall back to memory, so the cart and the wishlist keep
     working for the visit instead of throwing on first write. */
  const mem = new Map();
  const store = {
    get(k) {
      try {
        const v = localStorage.getItem(k);
        if (v != null) return v;
      } catch (e) {}
      return mem.has(k) ? mem.get(k) : null;
    },
    set(k, v) {
      mem.set(k, String(v));
      try {
        localStorage.setItem(k, String(v));
        return true;
      } catch (e) {
        return false;
      }
    },
    remove(k) {
      mem.delete(k);
      try {
        localStorage.removeItem(k);
      } catch (e) {}
    },
    available() {
      try {
        localStorage.setItem("__dk_probe", "1");
        localStorage.removeItem("__dk_probe");
        return true;
      } catch (e) {
        return false;
      }
    },
  };

  let lang = store.get(KEY.lang) === "en" ? "en" : "ar";
  const isRTL = () => lang === "ar";
  const t = (ar, en) => (lang === "en" ? en : ar);
  const L = (obj, base) => (lang === "en" ? obj[base + "_en"] || obj[base] : obj[base]);

  function applyLang(next, opts = {}) {
    lang = next === "en" ? "en" : "ar";
    store.set(KEY.lang, lang);
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("is-en", lang === "en");

    $$("[data-i18n]").forEach((node) => {
      if (!node.dataset.arText && node.dataset.arText !== "") {
        node.dataset.arText = node.innerHTML;
      }
      const en = node.dataset.en;
      node.innerHTML = lang === "en" && en ? en : node.dataset.arText;
    });
    $$("[data-en-placeholder]").forEach((node) => {
      if (node.dataset.arPlaceholder === undefined) node.dataset.arPlaceholder = node.getAttribute("placeholder") || "";
      node.setAttribute("placeholder", lang === "en" ? node.dataset.enPlaceholder : node.dataset.arPlaceholder);
    });
    $$("[data-en-aria-label]").forEach((node) => {
      if (node.dataset.arAriaLabel === undefined) node.dataset.arAriaLabel = node.getAttribute("aria-label") || "";
      node.setAttribute("aria-label", lang === "en" ? node.dataset.enAriaLabel : node.dataset.arAriaLabel);
    });
    $$("[data-en-title]").forEach((node) => {
      if (node.dataset.arTitle === undefined) node.dataset.arTitle = node.getAttribute("title") || "";
      node.setAttribute("title", lang === "en" ? node.dataset.enTitle : node.dataset.arTitle);
    });
    $$("[data-lang-btn]").forEach((b) => {
      b.textContent = lang === "ar" ? "EN" : "ع";
      b.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    });
    document.title = document.title.replace(/\s*\|\s*Dukkan$/, "") + (lang === "en" ? "" : "");
    if (!opts.silent) {
      document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
    }
  }

  /* ---------- money ---------- */
  const fmt = new Intl.NumberFormat("en-US");
  /* delivery zone for a governorate: fees, ETA and the carrier note */
  /* canonical product URL: static page under /p/ so crawlers get real HTML.
     Pages generated inside /p/ carry data-root="../" on <body>. */
  function productUrl(id) {
    const root = (document.body && document.body.dataset && document.body.dataset.root) || "";
    return root + "p/" + encodeURIComponent(id) + ".html";
  }

  function zoneFor(gov) {
    const zones = (CFG.deliveryZones || []);
    const hit = zones.find((z) => (z.governorates || []).indexOf(gov) >= 0);
    return hit || zones[zones.length - 1] || null;
  }

  function money(value, opts = {}) {
    const n = Number(value) || 0;
    const cur = lang === "en" ? CFG.money.currencyEn : CFG.money.currencyAr;
    const num = fmt.format(Math.round(n));
    return opts.plain ? num : num + " " + cur;
  }
  function discountPct(p) {
    if (!p.old_price || p.old_price <= p.price) return 0;
    return Math.round((1 - p.price / p.old_price) * 100);
  }

  /* ---------- storage-backed collections ---------- */
  function readList(key) {
    const v = safeParse(store.get(key), []);
    return Array.isArray(v) ? v : [];
  }
  function writeList(key, list) {
    store.set(key, JSON.stringify(list));
  }
  const bus = new EventTarget();
  const emit = (name, detail) => bus.dispatchEvent(new CustomEvent(name, { detail }));

  const cart = {
    items() {
      return readList(KEY.cart).filter((i) => i && i.id && i.qty > 0);
    },
    count() {
      return this.items().reduce((s, i) => s + i.qty, 0);
    },
    /* never let the cart hold more than the shelf does: an imported catalogue
       can say stock 0 for a product that is already in someone's cart */
    add(id, qty = 1) {
      const p = productById(id);
      const max = p ? Math.max(0, Number(p.stock) || 0) : 0;
      const list = readList(KEY.cart);
      const found = list.find((i) => i.id === id);
      const want = (found ? found.qty : 0) + Math.max(1, Number(qty) || 1);
      const capped = Math.min(want, max);
      if (capped <= 0) {
        emit("cart:change");
        return this.count();
      }
      if (found) found.qty = capped;
      else list.push({ id, qty: capped });
      writeList(KEY.cart, list);
      emit("cart:change");
      return this.count();
    },
    setQty(id, qty) {
      const list = readList(KEY.cart);
      const found = list.find((i) => i.id === id);
      if (!found) return;
      const p = productById(id);
      const max = p ? Math.max(0, Number(p.stock) || 0) : 0;
      if (qty <= 0) {
        writeList(KEY.cart, list.filter((i) => i.id !== id));
      } else {
        found.qty = Math.min(Math.floor(Number(qty) || 1), max || 1);
        writeList(KEY.cart, list);
      }
      emit("cart:change");
    },
    remove(id) {
      writeList(KEY.cart, readList(KEY.cart).filter((i) => i.id !== id));
      emit("cart:change");
    },
    clear() {
      writeList(KEY.cart, []);
      emit("cart:change");
    },
    detailed() {
      const products = getCatalog();
      return this.items()
        .map((i) => {
          const p = products.find((x) => x.id === i.id);
          return p ? { ...i, product: p, line: p.price * i.qty } : null;
        })
        .filter(Boolean);
    },
    subtotal() {
      return this.detailed().reduce((s, i) => s + i.line, 0);
    },
    /* the delivery fee is a per-zone merchant setting: pass the chosen
       governorate so the summary matches what the courier zone actually costs */
    shipping(governorate) {
      const sub = this.subtotal();
      if (!sub) return 0;
      if (sub >= (CFG.money.freeShippingOver || 0)) return 0;
      const zone = governorate ? zoneFor(governorate) : null;
      const fee = zone && typeof zone.fee === "number" ? zone.fee : CFG.money.shippingFlat;
      return fee + (CFG.money.codFee || 0) * 0;
    },
    total(governorate) {
      return this.subtotal() + this.shipping(governorate);
    },
  };

  const wishlist = {
    ids() {
      return readList(KEY.wishlist);
    },
    has(id) {
      return this.ids().includes(id);
    },
    toggle(id) {
      const list = readList(KEY.wishlist);
      const i = list.indexOf(id);
      if (i >= 0) list.splice(i, 1);
      else list.push(id);
      writeList(KEY.wishlist, list);
      emit("wishlist:change");
      return i < 0;
    },
    remove(id) {
      writeList(KEY.wishlist, readList(KEY.wishlist).filter((x) => x !== id));
      emit("wishlist:change");
    },
  };

  const compare = {
    ids() {
      return readList(KEY.compare);
    },
    has(id) {
      return this.ids().includes(id);
    },
    toggle(id) {
      const list = readList(KEY.compare);
      const i = list.indexOf(id);
      if (i >= 0) {
        list.splice(i, 1);
        writeList(KEY.compare, list);
        emit("compare:change");
        return false;
      }
      if (list.length >= CFG.shop.compareLimit) {
        ui.toast(t("المقارنة بتاخد 4 منتجات بس", "You can compare up to 4 products"), "warn");
        return false;
      }
      list.push(id);
      writeList(KEY.compare, list);
      emit("compare:change");
      return true;
    },
    remove(id) {
      writeList(KEY.compare, readList(KEY.compare).filter((x) => x !== id));
      emit("compare:change");
    },
    clear() {
      writeList(KEY.compare, []);
      emit("compare:change");
    },
  };

  const orders = {
    all() {
      return readList(KEY.orders);
    },
    add(order) {
      const list = readList(KEY.orders);
      list.unshift(order);
      writeList(KEY.orders, list.slice(0, 20));
      emit("orders:change");
      return order;
    },
    find(number, phone) {
      /* an order number alone must never reveal a buyer: the last 9 digits of
         the phone are required, and a short phone is treated as no match */
      const norm = (s) => String(s || "").replace(/[^0-9]/g, "");
      const want = norm(phone).slice(-9);
      if (want.length < 9) return undefined;
      return this.all().find(
        (o) => o.number === String(number).trim().toUpperCase() && norm(o.phone).slice(-9) === want
      );
    },
    /* the browser that just placed this order may open its confirmation
       without retyping the phone; every other browser must prove the phone */
    markOwn(number) {
      try {
        sessionStorage.setItem("dukkan:own-order", String(number));
      } catch (e) {}
    },
    own(number) {
      try {
        if (sessionStorage.getItem("dukkan:own-order") !== String(number)) return undefined;
      } catch (e) {
        return undefined;
      }
      return this.all().find((o) => o.number === String(number));
    },
    remove(number) {
      const list = readList(KEY.orders).filter((o) => o.number !== number);
      writeList(KEY.orders, list);
      emit("orders:change");
    },
  };

  /* ---------- catalog ---------- */
  /* One normalisation pass for the whole app: prices, stock, ratings and lists
     are coerced to the types every consumer expects, so no view has to defend
     against a row that came from a spreadsheet cell. Cached until the imported
     catalogue changes. */
  function normaliseRow(p) {
    const num = (v, d) => {
      const n = Number(String(v == null ? "" : v).replace(/[^0-9.\-]/g, ""));
      return Number.isFinite(n) ? n : d;
    };
    const asList = (v) =>
      Array.isArray(v) ? v.filter((x) => x != null && x !== "") : String(v || "").split(",").map((x) => x.trim()).filter(Boolean);
    return Object.assign({}, p, {
      id: String(p.id || "").trim(),
      name: String(p.name || p.name_en || "").trim(),
      price: num(p.price, 0),
      old_price: p.old_price == null || p.old_price === "" ? null : num(p.old_price, null),
      stock: Math.max(0, num(p.stock, 0)),
      rating: Math.min(5, Math.max(0, num(p.rating, 0))),
      reviews: Math.max(0, num(p.reviews, 0)),
      images: asList(p.images).length ? asList(p.images) : asList(p.image),
      tags: asList(p.tags).map(String),
      specs: Array.isArray(p.specs) ? p.specs : [],
      demo: p.demo !== false,
    });
  }
  let catCache = null;
  let catKey = null;
  function getCatalog() {
    const raw = store.get(KEY.catalogOverride);
    const key = raw ? "o:" + raw.length + ":" + raw.slice(0, 48) : "f";
    if (catCache && catKey === key) return catCache;
    const override = safeParse(raw, null);
    const list =
      override && Array.isArray(override.products) && override.products.length ? override.products : window.DUKKAN_CATALOG || [];
    catCache = list.map(normaliseRow);
    catKey = key;
    return catCache;
  }
  function catalogSource() {
    return store.get(KEY.catalogOverride) ? "local-override" : "file";
  }
  const productById = (id) => getCatalog().find((p) => p.id === id) || null;
  const categoryById = (id) => (window.DUKKAN_CATEGORIES || []).find((c) => c.id === id) || { id, ar: id, en: id };
  const brandById = (id) => (window.DUKKAN_BRANDS || []).find((b) => b.id === id) || { id, ar: id, en: id };
  const catName = (id) => (lang === "en" ? categoryById(id).en : categoryById(id).ar);
  const brandName = (id) => (lang === "en" ? brandById(id).en : brandById(id).ar);
  const pName = (p) => (lang === "en" ? p.name_en || p.name : p.name);
  const pDesc = (p) => (lang === "en" ? p.description_en || p.description : p.description);
  const specPair = (row) => (lang === "en" ? [row[2] || row[0], row[3] || row[1]] : [row[0], row[1]]);

  /* ---------- search index ---------- */
  const AR_DIACRITICS = /[\u064B-\u0652\u0670\u0640]/g;
  function normalize(str) {
    return String(str || "")
      .toLowerCase()
      .replace(AR_DIACRITICS, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  let INDEX = null;
  let INDEX_VERSION = null;
  function buildIndex() {
    const products = getCatalog();
    const version = catalogSource() + ":" + products.length + ":" + (window.DUKKAN_CATALOG_META || {}).version;
    if (INDEX && INDEX_VERSION === version) return INDEX;
    const docs = products.map((p, i) => {
      const hay = normalize(
        [p.name, p.name_en, p.brand, brandName(p.brand), brandById(p.brand).en, p.category, categoryById(p.category).ar, categoryById(p.category).en, (p.tags || []).join(" "), p.sku, p.id].join(" ")
      );
      return {
        i,
        p,
        hay,
        tokens: hay.split(" ").filter(Boolean),
        weight: 1 + (p.rating || 0) / 10,
      };
    });
    INDEX = { docs, products };
    INDEX_VERSION = version;
    return INDEX;
  }

  /** Ranked search: every query token must appear (prefix match allowed),
   *  exact-name hits and better-rated products float up. */
  function search(query, opts = {}) {
    const { docs } = buildIndex();
    const q = normalize(query);
    if (!q) return docs.map((d) => d.p);
    const terms = q.split(" ").filter(Boolean);
    const scored = [];
    for (const d of docs) {
      let score = 0;
      let matchedAll = true;
      for (const term of terms) {
        let best = 0;
        for (const tok of d.tokens) {
          if (tok === term) {
            best = Math.max(best, 3);
          } else if (tok.startsWith(term) && term.length >= 2) {
            best = Math.max(best, 2);
          } else if (term.length >= 3 && tok.includes(term)) {
            best = Math.max(best, 1);
          }
        }
        if (!best) {
          matchedAll = false;
          break;
        }
        score += best;
      }
      if (!matchedAll) continue;
      if (d.hay.includes(q)) score += 2;
      scored.push({ p: d.p, score: score * d.weight });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.map((s) => s.p);
  }

  /* ---------- UI bits ---------- */
  const ui = {
    toast(message, kind = "ok", ms = 2600) {
      let host = $(".toasts");
      if (!host) {
        host = el("div", { class: "toasts", role: "status", "aria-live": "polite" });
        document.body.appendChild(host);
      }
      const icons = {
        ok: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 6 9 17l-5-5"/></svg>',
        warn: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg>',
        bad: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6m0-6 6 6"/></svg>',
      };
      const node = el("div", { class: "toast" }, (icons[kind] || icons.ok) + "<span>" + esc(message) + "</span>");
      host.appendChild(node);
      setTimeout(() => {
        node.classList.add("is-out");
        setTimeout(() => node.remove(), 220);
      }, ms);
    },
    stars(rating) {
      const full = Math.round((Number(rating) || 0) * 2) / 2;
      let out = "";
      for (let i = 1; i <= 5; i++) {
        const fill = full >= i ? "currentColor" : full >= i - 0.5 ? "url(#half)" : "none";
        out += `<svg viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.4-5.8-3-5.8 3 1.1-6.4L2.6 9.4l6.5-.9Z"/></svg>`;
      }
      return '<span class="stars" aria-hidden="true">' + out + "</span>";
    },
    stockLine(p) {
      if (p.stock <= 0) return '<span class="stock-line out"><span class="dot"></span>' + t("غير متوفر", "Out of stock") + "</span>";
      if (p.stock <= CFG.shop.lowStockAt)
        return '<span class="stock-line low"><span class="dot"></span>' + t("آخر " + p.stock + " قطع", "Only " + p.stock + " left") + "</span>";
      return '<span class="stock-line"><span class="dot"></span>' + t("متوفر", "In stock") + "</span>";
    },
    productCard(p, opts = {}) {
      const off = discountPct(p);
      const inWish = wishlist.has(p.id);
      const inComp = compare.has(p.id);
      const out = p.stock <= 0;
      const flags = [];
      if (off) flags.push('<span class="badge badge--sale">-' + off + "%</span>");
      if (out) flags.push('<span class="badge badge--out">' + t("نفد", "Sold out") + "</span>");
      if (!out && p.stock <= CFG.shop.lowStockAt) flags.push('<span class="badge badge--brand">' + t("آخر قطع", "Low stock") + "</span>");

      return `
      <article class="pcard reveal" data-id="${esc(p.id)}">
        <div class="pcard__media">
          <div class="pcard__flags">${flags.join("")}</div>
          <div class="pcard__tools">
            <button class="pcard__tool ${inWish ? "is-on" : ""}" data-wish="${esc(p.id)}" aria-pressed="${inWish}"
              aria-label="${t("أضف للمفضلة", "Add to wishlist")}" data-en-aria-label="Add to wishlist">
              <svg class="icon" viewBox="0 0 24 24" fill="${inWish ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.7-7.6 1.1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>
            </button>
            <button class="pcard__tool ${inComp ? "is-on" : ""}" data-compare="${esc(p.id)}" aria-pressed="${inComp}"
              aria-label="${t("أضف للمقارنة", "Add to compare")}" data-en-aria-label="Add to compare">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10m6 10V4m6 16v-7m4 7H2"/></svg>
            </button>
          </div>
          <img src="${esc(p.images[0])}" alt="${esc(pName(p))}" loading="lazy" width="600" height="600" />
        </div>
        <div class="pcard__body">
          <span class="pcard__brand">${esc(brandName(p.brand))}</span>
          <h3 class="pcard__title"><a href="${productUrl(p.id)}">${esc(pName(p))}</a></h3>
          <div class="pcard__rate">${ui.stars(p.rating)} <span>${p.rating.toFixed(1)} (${p.reviews})</span></div>
          <div class="pcard__price">
            <span class="price">${money(p.price)}</span>
            ${p.old_price ? '<span class="price--old">' + money(p.old_price) + "</span>" : ""}
          </div>
        </div>
        <div class="pcard__foot">
          <button class="btn btn--soft btn--sm pcard__add" data-add="${esc(p.id)}" ${out ? "disabled" : ""}>
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M6 6 5 3H2"/></svg>
            ${out ? t("نفد المخزون", "Sold out") : t("أضف للسلة", "Add to cart")}
          </button>
        </div>
      </article>`;
    },
  };

  /* ---------- expose ---------- */
  window.DK = {
    CFG,
    $,
    $$,
    el,
    esc,
    debounce,
    safeParse,
    t,
    L,
    lang: () => lang,
    isRTL,
    applyLang,
    money,
    zoneFor,
    productUrl,
    store,
    discountPct,
    cart,
    wishlist,
    compare,
    orders,
    bus,
    getCatalog,
    catalogSource,
    productById,
    categoryById,
    brandById,
    catName,
    brandName,
    pName,
    pDesc,
    specPair,
    normalize,
    search,
    buildIndex,
    ui,
  };
})();
