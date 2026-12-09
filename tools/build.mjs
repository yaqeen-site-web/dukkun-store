#!/usr/bin/env node
/**
 * دكان static site builder.
 *
 *   node tools/build.mjs
 *
 * Composes src/layout.html + src/pages/*.html into static HTML at the repo
 * root. No framework, no dependencies: the output is what GitHub Pages serves.
 *
 * Page files start with a front-matter block:
 *   <!--meta
 *   { "title": "...", "desc": "...", "page": "home" }
 *   -->
 */
import { readFile, writeFile, readdir, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "src");

const read = (p) => readFile(p, "utf8");

function parsePage(raw) {
  const m = raw.match(/^<!--meta\s*([\s\S]*?)-->/);
  if (!m) throw new Error("missing <!--meta ...--> front matter");
  const meta = JSON.parse(m[1]);
  const body = raw.slice(m[0].length).trimStart();
  return { meta, body };
}

/* the merchant may declare its own departments in merchant.config.json
   (shop.categories); otherwise the platform defaults below apply */
let CATEGORIES = [
  { id: "electronics", ar: "إلكترونيات", en: "Electronics", icon: "plug" },
  { id: "home", ar: "البيت والأثاث", en: "Home and furniture", icon: "home" },
  { id: "kitchen", ar: "مطبخ", en: "Kitchen", icon: "cup" },
  { id: "personal", ar: "عناية وعطور", en: "Care and fragrance", icon: "sparkle" },
  { id: "watches", ar: "ساعات", en: "Watches", icon: "star" },
  { id: "accessories", ar: "شنط ونظارات", en: "Bags and eyewear", icon: "box" },
];

function buildNavBits() {
  const categoryOptions = CATEGORIES.map(
    (c) => `            <option value="${c.id}" data-i18n data-en="${c.en}">${c.ar}</option>`
  ).join("\n");

  const navCategories = CATEGORIES.slice(0, 4)
    .map(
      (c) =>
        `          <li><a class="nav__link" href="category.html?cat=${c.id}"><span data-i18n data-en="${c.en}">${c.ar}</span></a></li>`
    )
    .join("\n");

  const megaColumns = CATEGORIES.map(
    (c) => `        <div>
          <h4 data-i18n data-en="${c.en}">${c.ar}</h4>
          <ul>
            <li><a href="category.html?cat=${c.id}" data-i18n data-en="All ${c.en.toLowerCase()}">كل ${c.ar}</a></li>
            <li><a href="search.html?cat=${c.id}&amp;sale=1" data-i18n data-en="${c.en} offers">عروض ${c.ar}</a></li>
            <li><a href="search.html?cat=${c.id}&amp;sort=new" data-i18n data-en="New in ${c.en.toLowerCase()}">الجديد في ${c.ar}</a></li>
          </ul>
        </div>`
  ).join("\n");

  const drawerCategories = CATEGORIES.map(
    (c) =>
      `        <a href="category.html?cat=${c.id}"><span data-i18n data-en="${c.en}">${c.ar}</span><svg class="icon" style="width:16px;height:16px"><use href="#i-left"></use></svg></a>`
  ).join("\n");

  const footerCategories = CATEGORIES.map(
    (c) => `            <li><a href="category.html?cat=${c.id}" data-i18n data-en="${c.en}">${c.ar}</a></li>`
  ).join("\n");

  return { categoryOptions, navCategories, megaColumns, drawerCategories, footerCategories };
}

async function main() {
  const layoutRaw = await read(path.join(SRC, "layout.html"));
  const partialsDir = path.join(SRC, "partials");
  const partials = {};
  for (const f of await readdir(partialsDir)) {
    partials[f.replace(/\.html?$/, "")] = await read(path.join(partialsDir, f));
  }

  /* ---- merchant config: single source for brand, colours, zones, payments ---- */
  const merchant = JSON.parse(await read(path.join(ROOT, "merchant.config.json"), "utf8"));
  /* optional server API: its origin (and only its origin) is added to connect-src */
  let apiOrigin = "";
  if (merchant.api && merchant.api.baseUrl) {
    const u = new URL(merchant.api.baseUrl);
    if (u.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(u.hostname)) throw new Error("api.baseUrl must be https (http only for localhost)");
    apiOrigin = u.origin;
  }
  const layout = layoutRaw.replace("{{API_ORIGIN}}", apiOrigin ? " " + apiOrigin : "");
  if (Array.isArray(merchant.shop && merchant.shop.categories) && merchant.shop.categories.length) {
    CATEGORIES = merchant.shop.categories;
  }
  await writeFile(
    path.join(ROOT, "assets/js/merchant.generated.js"),
    "/* generated from merchant.config.json by tools/build.mjs - do not edit */\n" +
      "window.DUKKAN_MERCHANT = " + JSON.stringify(merchant, null, 2) + ";\n",
    "utf8"
  );
  await writeFile(
    path.join(ROOT, "assets/css/merchant.generated.css"),
    "/* generated from merchant.config.json by tools/build.mjs - do not edit */\n" +
      (merchant.brand.accent
        ? `:root{--accent:${merchant.brand.accent};--brand:${merchant.brand.accent}}\n.brand__mark{background:${merchant.brand.accent}}\n`
        : "\n"),
    "utf8"
  );
  /* ---- catalogue validation: fail loudly, with the row number, before anything is built ---- */
  {
    const vSrc = await read(path.join(ROOT, "assets", "js", "catalog.js"));
    const vWin = {};
    try { new Function("window", vSrc)(vWin); } catch (e) { throw new Error(`catalog.js does not parse: ${e.message}`); }
    const rows = vWin.DUKKAN_CATALOG;
    if (!Array.isArray(rows)) throw new Error("catalog.js must define window.DUKKAN_CATALOG as an array");
    const catIds = new Set(CATEGORIES.map((c) => c.id));
    const seen = new Map();
    const errs = [];
    rows.forEach((r, i) => {
      const n = i + 1, tag = `catalogue row ${n}${r && r.id ? ` (${r.id})` : ""}`;
      if (!r || typeof r !== "object") return errs.push(`catalogue row ${n}: not an object`);
      if (typeof r.id !== "string" || !/^[a-z0-9][a-z0-9-]*$/i.test(r.id)) errs.push(`${tag}: "id" is missing or not url-safe`);
      else if (seen.has(r.id)) errs.push(`${tag}: duplicate id, first used in row ${seen.get(r.id)}`);
      else seen.set(r.id, n);
      if (typeof r.name !== "string" || !r.name.trim()) errs.push(`${tag}: "name" is missing`);
      if (typeof r.price !== "number" || !isFinite(r.price) || r.price < 0) errs.push(`${tag}: "price" must be a number of 0 or more`);
      if (!Array.isArray(r.images) || !r.images.length || r.images.some((x) => typeof x !== "string" || !x)) errs.push(`${tag}: "images" needs at least one image path`);
      if (r.category && !catIds.has(r.category)) errs.push(`${tag}: category "${r.category}" is not a department in the config`);
    });
    if (errs.length) throw new Error(`catalogue is invalid (${errs.length} problem${errs.length > 1 ? "s" : ""}):\n  - ${errs.join("\n  - ")}`);
  }

  const siteUrl = (merchant.site && merchant.site.url) || "";
  const ogImage = siteUrl + ((merchant.site && merchant.site.ogImage) || merchant.brand.logo || "");

  /* an offer that is live at build time reserves its strip's height in the
     static HTML, so the page does not jump before the script measures it */
  const camp = merchant.campaign || {};
  const nowMs = Date.now();
  const campaignLive =
    !!camp.enabled &&
    (!camp.startsAt || nowMs >= Date.parse(camp.startsAt)) &&
    (!camp.endsAt || nowMs <= Date.parse(camp.endsAt));
  const campaignClass = campaignLive ? "has-campaign" : "";

  /* The offer strip is rendered at build time so it is in the first paint: no
     layout jump while the script loads, and the offer still shows with JS off.
     The script only adds the live countdown and the dismiss behaviour. */
  const campaignHtml = campaignLive ? renderCampaign(merchant.campaign) : "";

  const freeShipFmt = new Intl.NumberFormat("en-US").format((merchant.money && merchant.money.freeShippingOver) || 0);
  const networkHtml = (merchant.network || []).length
    ? `<nav class="footer__network" aria-label="متاجر تجريبية من نفس المنصة"><span data-i18n data-en="Demo stores on the same platform:">متاجر تجريبية على نفس المنصة:</span> ` +
      merchant.network.map((n) => {
        const here = siteUrl && n.url === siteUrl;
        const esc2 = (x) => String(x).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
        return `<a href="${esc2(n.url)}"${here ? ' aria-current="true"' : ""} data-i18n data-en="${esc2(n.en)}">${esc2(n.ar)}</a>`;
      }).join("") + `</nav>`
    : "";
  const demo = !!merchant.demo;
  const escA = (x) => String(x).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const demoBanner = demo
    ? `<div class="demo-banner" role="note"><b data-i18n data-en="Demo store">متجر تجريبي</b><span data-i18n data-en="A sample shop on the platform. Products, prices and policies are sample text, and orders are not fulfilled.">متجر عرض على المنصة. المنتجات والأسعار والسياسات نص تجريبي، والطلبات مش بتتنفذ.</span></div>`
    : "";
  const noteHtml = (ar, en, arB, enB) =>
    `<section class="wrap demo-note-wrap"><div class="notice notice--warn demo-note" role="note"><svg class="icon"><use href="#i-info"></use></svg><div><b data-i18n data-en="${escA(enB)}">${arB}</b><p class="small" style="margin:.35em 0 0" data-i18n data-en="${escA(en)}">${ar}</p></div></div></section>`;
  const POLICY = new Set(["shipping.html", "faq.html", "about.html", "terms.html", "privacy.html", "index.html", "index-b.html", "brand.html", "onboarding.html"]);
  const COMMERCE = new Set(["cart.html", "checkout.html", "order.html", "track.html", "quote.html", "contact.html", "account.html"]);
  const demoBody = (file, body) => {
    if (!demo) return body;
    let note = "";
    if (COMMERCE.has(file))
      note = noteHtml("الطلب هنا مابيتبعتش لأي حد ومفيش شحن ولا دفع. الصفحة بتوريك الشكل بس.", "Nothing here is sent to anyone: no shipping, no payment. This page only shows how it works.", "ده متجر تجريبي", "This is a demo store");
    else if (POLICY.has(file))
      note = noteHtml("مواعيد التوصيل والضمان والاسترجاع والأسعار في الصفحة دي أمثلة مش وعود.", "Delivery times, warranty, return terms and prices on this page are sample text, not promises.", "نص تجريبي", "Sample text");
    if (!note) return body;
    if (file.startsWith("index")) return body.includes('<section class="trust"') ? body.replace('<section class="trust"', note + '\n<section class="trust"') : note + body;
    const i = body.indexOf("</section>");
    return i < 0 ? note + body : body.slice(0, i + 10) + "\n" + note + body.slice(i + 10);
  };
  const brandTokens = {
    "{{DEMO_BANNER}}": demoBanner,
    /* demo builds only: a real shop keeps the dashboard unlisted */
    "{{DASH_LINK}}": demo ? '<a href="dashboard.html" data-i18n data-en="Merchant dashboard (demo)">لوحة التاجر (تجريبية)</a>' : "",
    "{{NETWORK}}": networkHtml,
    "{{BRAND_AR}}": merchant.brand.nameAr,
    "{{BRAND_EN}}": merchant.brand.nameEn,
    "{{BRAND_INITIAL}}": merchant.brand.initial,
    "{{TAGLINE_AR}}": merchant.brand.taglineAr,
    "{{TAGLINE_EN}}": merchant.brand.taglineEn,
    "{{LOGO}}": merchant.brand.logo,
    "{{LOGO_MARK}}": merchant.brand.logo
      ? `<img src="${merchant.brand.logo}" alt="" width="30" height="30" decoding="async" />`
      : merchant.brand.initial,
    "{{PALETTE}}": merchant.brand.palette || "saffron",
    "{{CAMPAIGN_CLASS}}": campaignClass,
    "{{CAMPAIGN}}": campaignHtml,
    "{{WA_NUMBER}}": (merchant.whatsapp && merchant.whatsapp.number) || "",
    "{{WA_DISPLAY}}": (merchant.whatsapp && merchant.whatsapp.display) || "",
    "{{CONTACT_EMAIL}}": (merchant.contact && merchant.contact.email) || "",
    "{{CONTACT_ADDRESS_AR}}": (merchant.contact && merchant.contact.addressAr) || "",
    "{{CONTACT_ADDRESS_EN}}": (merchant.contact && merchant.contact.addressEn) || "",
    "{{CONTACT_HOURS_AR}}": (merchant.contact && merchant.contact.hoursAr) || "",
    "{{CONTACT_HOURS_EN}}": (merchant.contact && merchant.contact.hoursEn) || "",
    "{{SITE_URL}}": siteUrl,
    "{{FREE_SHIP_AR}}": freeShipFmt,
    "{{FREE_SHIP_EN}}": freeShipFmt,
  };

  const crypto2 = await import("node:crypto");
  const bits = buildNavBits();
  const pagesDir = path.join(SRC, "pages");
  const files = (await readdir(pagesDir)).filter((f) => f.endsWith(".html"));
  const built = [];

  /* analytics: emitted only when the merchant set an id, so an unconfigured
     deployment ships an empty file and makes no third-party request */
  const an = merchant.analytics || {};
  const ga = (an.ga4 || "").trim();
  const px = (an.metaPixel || "").trim();
  let analytics = "/* no analytics id configured: nothing loads, nothing is sent */\nwindow.DUKKAN_ANALYTICS = function () {};\n";
  if (ga || px) {
    analytics = `/* analytics loaded from merchant config */
window.DUKKAN_ANALYTICS = function () {
${ga ? `  var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=${ga}"; document.head.appendChild(s);
  window.dataLayer = window.dataLayer || []; function gtag(){ dataLayer.push(arguments); } window.gtag = gtag;
  gtag("js", new Date()); gtag("config", "${ga}");` : ""}
${px ? `  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
  fbq("init", "${px}"); fbq("track", "PageView");` : ""}
};
`;
  }
  await writeFile(path.join(ROOT, "assets", "js", "analytics.js"), analytics, "utf8");

  /* ---------- bundle: one css + one js request instead of 17 ----------
     Concatenation only, in the dependency order the layout used, so behaviour
     is unchanged; the versioned query string already busts caches per deploy. */
  const CSS_ORDER = [
    "fonts.css", "tokens.css", "merchant.generated.css", "base.css", "components.css", "components-2.css",
    "components-3.css", "pages.css", "pages-2.css", "pages-3.css", "print.css", "footer-network.css", "demo.css", "dashboard.css",
  ];
  const JS_ORDER = [
    "merchant.generated.js", "config.js", "catalog.js", "core.js", "ui.js",
    "pages.js", "pages-shop.js", "assistant.js",
  ];
  {
    /* CSS is minified here: comments dropped, runs of whitespace collapsed and
       space around punctuation removed, while quoted strings, url() and calc()
       stay intact. JS is left readable on purpose: it ships gzipped, and a
       hand-rolled JS minifier is a bug factory. Run a real minifier (esbuild)
       in a CI step if the bundle ever needs to shrink further. */
    /* Guard against the minifier eating calc(): a dropped calc() declaration
       fails silently in the browser, which is how the assistant button once
       ended up parked at the top of the page. Runs on every build. */
    const assertCss = (src, out) => {
      /* comments go away in the bundle, so count them out of the source first */
      const count = (s) => (s.match(/calc\(/g) || []).length;
      const srcCount = count(src.replace(/\/\*[\s\S]*?\*\//g, ""));
      if (srcCount !== count(out)) {
        throw new Error(`css minify dropped calc(): ${srcCount} in source, ${count(out)} in bundle`);
      }
      const bad = [];
      const re = /calc\(/g;
      let m;
      while ((m = re.exec(out))) {
        let depth = 0;
        let j = m.index + 4;
        for (; j < out.length; j++) {
          if (out[j] === "(") depth++;
          else if (out[j] === ")") {
            depth--;
            if (depth === 0) break;
          }
        }
        const body = out.slice(m.index + 5, j);
        for (let k = 0; k < body.length; k++) {
          const c = body[k];
          if (c === "-" && body[k + 1] === "-") {
            const close = body.indexOf(")", k);
            k = close < 0 ? body.length : close;
            continue;
          }
          if (c !== "+" && c !== "-") continue;
          const prev = body[k - 1] || "";
          const next = body[k + 1] || "";
          if (prev === "(" || prev === "," || prev === "") continue;
          if (prev === " " && next === " ") continue;
          /* a hyphen inside a name such as safe-area-inset-bottom is not an operator */
          if (/[A-Za-z0-9_.]/.test(prev) && /[A-Za-z0-9_.]/.test(next)) continue;
          bad.push(body.slice(Math.max(0, k - 16), k + 16));
        }
      }
      if (bad.length) {
        throw new Error(`css minify broke calc() spacing in ${bad.length} place(s): ${bad.slice(0, 3).join(" | ")}`);
      }
    };
    const minifyCss = (src) => {
      /* calc()/min()/max()/clamp() need the space around + and -: without it
         the browser drops the whole declaration. Collect their ranges first so
         the whitespace pass knows where it must keep a space. */
      const mathRanges = [];
      {
        const re = /\b(?:calc|min|max|clamp)\(/g;
        let m;
        while ((m = re.exec(src))) {
          let depth = 0;
          let j = m.index + m[0].length - 1;
          for (; j < src.length; j++) {
            if (src[j] === "(") depth++;
            else if (src[j] === ")") {
              depth--;
              if (depth === 0) break;
            }
          }
          mathRanges.push([m.index, j]);
        }
      }
      const inMath = (pos) => mathRanges.some(([a, b]) => pos > a && pos < b);
      let out = "";
      let i = 0;
      const n = src.length;
      while (i < n) {
        const c = src[i];
        if (c === "/" && src[i + 1] === "*") {
          const end = src.indexOf("*/", i + 2);
          i = end < 0 ? n : end + 2;
          continue;
        }
        if (c === '"' || c === "'") {
          let j = i + 1;
          while (j < n && src[j] !== c) j += src[j] === "\\" ? 2 : 1;
          out += src.slice(i, j + 1);
          i = j + 1;
          continue;
        }
        if (/\s/.test(c)) {
          let j = i;
          while (j < n && /\s/.test(src[j])) j++;
          const prev = out[out.length - 1] || "";
          const next = src[j] || "";
          const tight = /[{};:,>~+()]/.test(prev) || /[{};:,>~+()]/.test(next);
          out += tight && !(inMath(i) && prev !== "(" && prev !== "," && next !== ")" && next !== ",") ? "" : " ";
          i = j;
          continue;
        }
        out += c;
        i++;
      }
      return out.replace(/;}/g, "}").trim();
    };
    const cssParts = [];
    for (const f of CSS_ORDER) cssParts.push(`/* ==== ${f} ==== */\n` + (await read(path.join(ROOT, "assets", "css", f))));
    const cssSource = cssParts.join("\n");
    const cssBundle = minifyCss(cssSource);
    assertCss(cssSource, cssBundle);
    await writeFile(path.join(ROOT, "assets", "css", "app.css"), cssBundle, "utf8");
    const jsParts = [];
    for (const f of JS_ORDER) jsParts.push(`/* ==== ${f} ==== */\n` + (await read(path.join(ROOT, "assets", "js", f))));
    await writeFile(path.join(ROOT, "assets", "js", "app.js"), jsParts.join("\n"), "utf8");
  }

  /* asset version: hash every css/js file so a deploy busts browser caches */
  const crypto = await import("node:crypto");
  const hash = crypto.createHash("sha1");
  for (const dir of ["css", "js"]) {
    const d = path.join(ROOT, "assets", dir);
    for (const f of (await readdir(d)).sort()) {
      if (/\.(css|js)$/.test(f)) hash.update(f).update(await read(path.join(d, f)));
    }
  }
  const ASSET_V = hash.digest("hex").slice(0, 10);

  for (const file of files) {
    const { meta, body } = parsePage(await read(path.join(pagesDir, file)));

    let html = layout.replace(/\{\{> (\w+)\}\}/g, (_, name) => partials[name] ?? "");
    html = html
      .replace(/\{\{TITLE\}\}/g, meta.title ?? "دكان")
      .replace(/\{\{DESC\}\}/g, meta.desc ?? "")
      .replace(/\{\{PAGE\}\}/g, meta.page ?? "")
      .replace(/\{\{CONTENT\}\}/g, () => demoBody(file, body))
      .replace(/\{\{EXTRA_HEAD\}\}/g, meta.head ?? "")
      .replace(/\{\{CANONICAL\}\}/g, siteUrl ? siteUrl + (meta.output ?? file) : "")
      .replace(/\{\{OG_IMAGE\}\}/g, ogImage)
      .replace(/\{\{EXTRA_JS\}\}/g, meta.js ?? "")
      .replace(/<script src="assets\/js\/app\.js"><\/script>/, '<script src="assets/js/analytics.js"></script>\n  <script src="assets/js/app.js"></script>')
      .replace(/\{\{CATEGORY_OPTIONS\}\}/g, bits.categoryOptions)
      .replace(/\{\{NAV_CATEGORIES\}\}/g, bits.navCategories)
      .replace(/\{\{MEGA_COLUMNS\}\}/g, bits.megaColumns)
      .replace(/\{\{DRAWER_CATEGORIES\}\}/g, bits.drawerCategories)
      .replace(/\{\{FOOTER_CATEGORIES\}\}/g, bits.footerCategories)
      .replace(/(assets\/(?:css|js)\/[A-Za-z0-9._-]+\.(?:css|js))(?=["'])/g, "$1?v=" + ASSET_V);
    /* structured data: one graph per page, hashed so the CSP allows it without
       opening script-src to arbitrary inline code */
    const ldGraph = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Store",
          "@id": siteUrl + "#store",
          name: merchant.brand.nameAr,
          alternateName: merchant.brand.nameEn,
          url: siteUrl,
          image: ogImage,
          logo: siteUrl + (merchant.brand.logo || ""),
          currenciesAccepted: (merchant.money && merchant.money.currencyAr) || "EGP",
          paymentAccepted: (merchant.payments || []).filter((m) => m.enabled !== false).map((m) => m.en),
          areaServed: "EG",
          telephone: (merchant.whatsapp && merchant.whatsapp.number) || "",
          contactPoint: {
            "@type": "ContactPoint",
            telephone: (merchant.whatsapp && merchant.whatsapp.number) || "",
            contactType: "customer service",
            availableLanguage: ["ar", "en"],
          },
        },
        {
          "@type": "WebSite",
          "@id": siteUrl + "#website",
          url: siteUrl,
          name: merchant.brand.nameAr,
          inLanguage: "ar",
          publisher: { "@id": siteUrl + "#store" },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: merchant.brand.nameAr, item: siteUrl },
            ...(meta.output === "index.html" ? [] : [{ "@type": "ListItem", position: 2, name: meta.title ?? "", item: siteUrl + (meta.output ?? file) }]),
          ],
        },
      ],
    };
    const ldText = JSON.stringify(ldGraph).replace(/</g, "\\u003c");
    const ldHash = "'sha256-" + crypto2.createHash("sha256").update(ldText).digest("base64") + "'";
    html = html.replace("{{LD_HASH}}", ldHash).replace("{{JSONLD}}", ldText);
    if (demo) {
      html = html
        .split('href="https://wa.me/{{WA_NUMBER}}" target="_blank" rel="noopener"').join('href="contact.html"')
        .split('https://wa.me/{{WA_NUMBER}}').join("contact.html")
        .split("tel:+{{WA_NUMBER}}").join("contact.html");
    }
    for (const [tok, val] of Object.entries(brandTokens)) html = html.split(tok).join(val);

    const outName = meta.output ?? file;
    await writeFile(path.join(ROOT, outName), html, "utf8");
    built.push(outName);
  }

  /* ---------- static product pages ----------
     One real HTML file per product under /p/, with its own title, description,
     canonical and Product/Offer structured data, so a crawler and a link
     preview get the product without running the app. The page still boots the
     app: <body data-product-id> tells it which product to render. */
  const catSrc = await read(path.join(ROOT, "assets", "js", "catalog.js"));
  const catWin = {};
  new Function("window", catSrc)(catWin);
  const products = catWin.DUKKAN_CATALOG || [];
  const brands = catWin.DUKKAN_BRANDS || [];
  const productPage = await read(path.join(ROOT, "product.html"));
  const escAttr = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const productFiles = [];
  /* stale product pages from an earlier catalogue must not stay deployed */
  await rm(path.join(ROOT, "p"), { recursive: true, force: true });
  if (products.length) await mkdir(path.join(ROOT, "p"), { recursive: true });
  for (const p of products) {
    const url = siteUrl + "p/" + p.id + ".html";
    const img = siteUrl + ((p.images && p.images[0]) || "");
    const title = `${p.name} | ${merchant.brand.nameAr}`;
    const desc = String(p.description || p.description_en || "").slice(0, 155);
    const brandName = (brands.find((x) => x.id === p.brand) || {}).ar || p.brand || "";
    const ld = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Product",
          name: p.name,
          alternateName: p.name_en,
          description: p.description || p.description_en,
          image: (p.images || []).map((i) => siteUrl + i),
          sku: p.sku || p.id,
          brand: { "@type": "Brand", name: brandName },
          ...(p.rating
            ? { aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviews || 0 } }
            : {}),
          offers: {
            "@type": "Offer",
            url,
            price: String(p.price),
            priceCurrency: (merchant.money && merchant.money.currencyCode) || "EGP",
            availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            itemCondition: "https://schema.org/NewCondition",
            seller: { "@type": "Organization", name: merchant.brand.nameAr },
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: merchant.brand.nameAr, item: siteUrl },
            { "@type": "ListItem", position: 2, name: p.name, item: url },
          ],
        },
      ],
    };
    const ldText = JSON.stringify(ld).replace(/</g, "\\u003c");
    const ldHash = "'sha256-" + crypto2.createHash("sha256").update(ldText).digest("base64") + "'";
    let html = productPage
      .replace(/<title>[^<]*<\/title>/, `<title>${escAttr(title)}</title>`)
      .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${escAttr(desc)}"`)
      .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${escAttr(title)}"`)
      .replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${escAttr(desc)}"`)
      .replace(/(<meta property="og:image" content=")[^"]*"/, `$1${escAttr(img)}"`)
      .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${escAttr(url)}"`)
      .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${escAttr(url)}"`)
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${ldText}</script>`)
      .replace(/'sha256-[^']*'/, ldHash)
      .replace(
        /<head>/,
        `<head>\n  <base href="../" />\n  <link rel="preload" as="image" href="${escAttr(p.images[0])}" fetchpriority="high" />`
      )
      .replace(/<body /, `<body data-product-id="${escAttr(p.id)}" `)
      .replace(
        /(<div class="pdp" id="pdp">)/,
        `$1<div class="gallery"><div class="gallery__main"><img src="${escAttr(p.images[0])}" alt="${escAttr(p.name)}" width="800" height="800" fetchpriority="high" decoding="async" /></div></div>` +
          `<noscript><h1>${escAttr(p.name)}</h1><p>${escAttr(desc)}</p><p>${p.price} ${(merchant.money && merchant.money.currencyAr) || "EGP"}</p></noscript>`
      );
    await writeFile(path.join(ROOT, "p", p.id + ".html"), html, "utf8");
    productFiles.push("p/" + p.id + ".html");
  }
  built.push(...productFiles);

  /* crawler files: a sitemap of every built page plus a robots file that points
     at it, both generated from the same page list so they cannot drift */
  if (siteUrl) {
    const urls = built
      .filter((f) => !["404.html", "admin.html", "dashboard.html"].includes(f))
      .map((f) => `  <url><loc>${siteUrl}${f}</loc><changefreq>weekly</changefreq></url>`)
      .join("\n");
    await writeFile(
      path.join(ROOT, "sitemap.xml"),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      "utf8"
    );
    await writeFile(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /admin.html\nDisallow: /dashboard.html\nSitemap: ${siteUrl}sitemap.xml\n`, "utf8");
  }

  console.log(`built ${built.length} pages:`);
  built.sort().forEach((p) => console.log("  " + p));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

/* Static markup for the campaign strip (same classes the runtime uses). */
function renderCampaign(c) {
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const href = c.collection ? "category.html?cat=" + encodeURIComponent(c.collection) : "search.html?sale=1";
  const timer = c.countdown && c.endsAt ? '<span class="campaign__timer" data-campaign-timer aria-live="off"></span>' : "";
  const x = c.dismissible
    ? '<button type="button" class="campaign__x" aria-label="اقفل العرض" data-en-aria-label="Dismiss offer"><svg class="icon"><use href="#i-close"></use></svg></button>'
    : "";
  return (
    '<div class="campaign" role="region" aria-label="عرض حالي" data-en-aria-label="Current offer">' +
    '<div class="campaign__in">' +
    '<svg class="icon" aria-hidden="true"><use href="#i-tag"></use></svg>' +
    '<span class="campaign__text" data-i18n data-en="' + esc(c.en) + '">' + esc(c.ar) + "</span>" +
    timer +
    '<a class="campaign__cta" href="' + href + '" data-i18n data-en="' + esc(c.ctaEn) + '">' + esc(c.ctaAr) + "</a>" +
    x +
    "</div></div>"
  );
}
