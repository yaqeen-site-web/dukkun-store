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
import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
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

const CATEGORIES = [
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
  const layout = await read(path.join(SRC, "layout.html"));
  const partialsDir = path.join(SRC, "partials");
  const partials = {};
  for (const f of await readdir(partialsDir)) {
    partials[f.replace(/\.html?$/, "")] = await read(path.join(partialsDir, f));
  }

  /* ---- merchant config: single source for brand, colours, zones, payments ---- */
  const merchant = JSON.parse(await read(path.join(ROOT, "merchant.config.json"), "utf8"));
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
  const brandTokens = {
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
  };

  const bits = buildNavBits();
  const pagesDir = path.join(SRC, "pages");
  const files = (await readdir(pagesDir)).filter((f) => f.endsWith(".html"));
  const built = [];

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
      .replace(/\{\{CONTENT\}\}/g, body)
      .replace(/\{\{EXTRA_HEAD\}\}/g, meta.head ?? "")
      .replace(/\{\{EXTRA_JS\}\}/g, meta.js ?? "")
      .replace(/\{\{CATEGORY_OPTIONS\}\}/g, bits.categoryOptions)
      .replace(/\{\{NAV_CATEGORIES\}\}/g, bits.navCategories)
      .replace(/\{\{MEGA_COLUMNS\}\}/g, bits.megaColumns)
      .replace(/\{\{DRAWER_CATEGORIES\}\}/g, bits.drawerCategories)
      .replace(/\{\{FOOTER_CATEGORIES\}\}/g, bits.footerCategories)
      .replace(/(assets\/(?:css|js)\/[A-Za-z0-9._-]+\.(?:css|js))(?=["'])/g, "$1?v=" + ASSET_V);
    for (const [tok, val] of Object.entries(brandTokens)) html = html.split(tok).join(val);

    const outName = meta.output ?? file;
    await writeFile(path.join(ROOT, outName), html, "utf8");
    built.push(outName);
  }

  console.log(`built ${built.length} pages:`);
  built.sort().forEach((p) => console.log("  " + p));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
