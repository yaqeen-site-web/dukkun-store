/* ==========================================================================
   دكان — Admin import: CSV/JSON → validated catalog → downloadable files
   No build step, no server. Everything runs in the browser.
   ========================================================================== */
(function () {
  "use strict";
  const DK = window.DK;
  const { $, $$, esc, t, CFG, getCatalog } = DK;
  if (document.body.dataset.page !== "admin") return;

  /* The importer is a browser tool, not a secured backend. merchant.config.json
     keeps it switched off until the merchant enables it on purpose. */
  const ADMIN_CFG = CFG.admin || { enabled: false };
  if (!ADMIN_CFG.enabled) {
    const main = document.querySelector("main");
    if (main) {
      main.innerHTML = `<div class="wrap section"><div class="empty" style="max-width:60ch;margin-inline:auto">
        <div class="empty__art"><svg class="icon"><use href="#i-shield"></use></svg></div>
        <h1 style="margin:0;font-size:var(--step-2)" data-i18n data-en="The importer is switched off">الاستيراد متوقف</h1>
        <p data-i18n data-en="This page is part of the platform, not the shop. It ships disabled so no visitor can edit the catalogue. The merchant turns it on in merchant.config.json (admin.enabled), and puts it behind real sign-in before a backend is attached.">
          الصفحة دي جزء من المنصة، مش من المتجر. بتتبعت مقفولة عشان مفيش زائر يقدر يعدّل الكتالوج. التاجر بيفتحها من merchant.config.json (admin.enabled)، ولازم يحطها ورا تسجيل دخول حقيقي قبل ما يتربط باك اند.
        </p>
        <a class="btn" href="index.html" data-i18n data-en="Back to the shop">رجوع للمتجر</a>
      </div></div>`;
    }
    if (window.DK && window.DK.applyLang) window.DK.applyLang(window.DK.lang ? window.DK.lang() : "ar");
    return;
  }

  const CAT_IDS = (window.DUKKAN_CATEGORIES || []).map((c) => c.id);
  const BRAND_IDS = (window.DUKKAN_BRANDS || []).map((b) => b.id);

  const HEADER_MAP = {
    id: "id",
    sku: "sku",
    name: "name",
    "الاسم": "name",
    name_en: "name_en",
    "الاسم بالانجليزي": "name_en",
    category: "category",
    "القسم": "category",
    brand: "brand",
    "الماركة": "brand",
    price: "price",
    "السعر": "price",
    old_price: "old_price",
    "السعر القديم": "old_price",
    stock: "stock",
    "الكمية": "stock",
    rating: "rating",
    reviews: "reviews",
    tags: "tags",
    "الكلمات": "tags",
    images: "images",
    description: "description",
    "الوصف": "description",
    description_en: "description_en",
    specs: "specs",
    "المواصفات": "specs",
  };

  /* ---------- CSV parser (RFC4180-ish, handles quotes and newlines) ---------- */
  function parseCSV(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let inQuotes = false;
    const src = text.replace(/^\uFEFF/, "");
    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      if (inQuotes) {
        if (ch === '"') {
          if (src[i + 1] === '"') {
            cell += '"';
            i++;
          } else inQuotes = false;
        } else cell += ch;
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(cell);
        cell = "";
      } else if (ch === "\n") {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = "";
      } else if (ch === "\r") {
        /* skip */
      } else cell += ch;
    }
    if (cell.length || row.length) {
      row.push(cell);
      rows.push(row);
    }
    return rows.filter((r) => r.some((c) => String(c).trim() !== ""));
  }

  function rowsToObjects(rows) {
    if (!rows.length) return [];
    const headers = rows[0].map((h) => HEADER_MAP[String(h).trim().toLowerCase()] || HEADER_MAP[String(h).trim()] || String(h).trim());
    return rows.slice(1).map((r) => {
      const obj = {};
      headers.forEach((h, i) => (obj[h] = (r[i] ?? "").trim()));
      return obj;
    });
  }

  /* ---------- normalise one row ---------- */
  function normalise(raw, index) {
    const errors = [];
    const warnings = [];
    const p = {};

    p.id = String(raw.id || "").trim().toLowerCase().replace(/\s+/g, "-");
    if (!p.id) errors.push(t("id ناقص", "id is missing"));
    else if (!/^[a-z0-9][a-z0-9-_]{1,60}$/.test(p.id)) errors.push(t("id لازم يكون حروف إنجليزي وأرقام وشرطات", "id must be lowercase letters, digits, - or _"));

    p.name = String(raw.name || "").trim();
    if (p.name.length < 3) errors.push(t("name ناقص", "name is missing"));

    p.name_en = String(raw.name_en || "").trim() || p.name;

    p.category = String(raw.category || "").trim().toLowerCase();
    if (!p.category) errors.push(t("category ناقص", "category is missing"));
    else if (!CAT_IDS.includes(p.category)) errors.push(t("قسم مش معروف: ", "unknown category: ") + p.category);

    p.brand = String(raw.brand || "").trim().toLowerCase();
    if (!p.brand) errors.push(t("brand ناقص", "brand is missing"));
    else if (!BRAND_IDS.includes(p.brand)) errors.push(t("ماركة مش معروفة: ", "unknown brand: ") + p.brand);

    p.price = Number(String(raw.price).replace(/[^\d.]/g, ""));
    if (!Number.isFinite(p.price) || p.price <= 0) errors.push(t("price لازم رقم أكبر من صفر", "price must be a number above zero"));

    const oldRaw = String(raw.old_price || "").replace(/[^\d.]/g, "");
    p.old_price = oldRaw ? Number(oldRaw) : null;
    if (p.old_price && p.old_price <= p.price) {
      warnings.push(t("old_price أقل من السعر، هيتشال", "old_price is not above price, dropped"));
      p.old_price = null;
    }

    p.stock = Number(String(raw.stock).replace(/[^\d-]/g, ""));
    if (!Number.isFinite(p.stock) || p.stock < 0) {
      errors.push(t("stock لازم رقم صفر أو أكبر", "stock must be zero or more"));
      p.stock = 0;
    }

    p.rating = Number(raw.rating) || 0;
    if (p.rating > 5) {
      warnings.push(t("rating أكبر من 5، اتصغر لـ 5", "rating above 5, clamped to 5"));
      p.rating = 5;
    }
    p.reviews = Number(raw.reviews) || 0;

    p.sku = String(raw.sku || "").trim() || p.id.toUpperCase();

    const splitList = (v) =>
      Array.isArray(v)
        ? v.map((x) => String(x).trim()).filter(Boolean)
        : String(v || "")
            .split(/[;|]/)
            .map((x) => x.trim())
            .filter(Boolean);

    p.tags = splitList(raw.tags);
    p.images = Array.isArray(raw.images) ? raw.images : splitList(raw.images);
    if (!p.images.length) {
      p.images = ["assets/img/p/" + (p.id || "x") + "-1.svg"];
      warnings.push(t("مفيش صور، اتستخدم مسار افتراضي", "no images, default path used"));
    }

    let specs = [];
    if (Array.isArray(raw.specs)) {
      specs = raw.specs
        .map((row) => (Array.isArray(row) ? row.map(String) : null))
        .filter((r) => r && r.length >= 2)
        .map((r) => [r[0], r[1], r[2] || r[0], r[3] || r[1]]);
    } else if (typeof raw.specs === "string" && raw.specs.trim()) {
      specs = raw.specs
        .split("|")
        .map((pair) => pair.split(":"))
        .filter((pair) => pair.length >= 2)
        .map(([k, v]) => [k.trim(), v.trim(), k.trim(), v.trim()]);
    }
    p.specs = specs;

    p.description = String(raw.description || "").trim() || p.name;
    p.description_en = String(raw.description_en || "").trim() || p.name_en;
    p.demo = false;
    p._row = index + 2;

    return { product: p, errors, warnings };
  }

  /* ---------- state ---------- */
  let parsed = { products: [], errors: [], warnings: [], raw: 0 };

  /* ---------- UI wiring ---------- */
  const status = $("#import-status");

  $$("[data-src]").forEach((chip) =>
    chip.addEventListener("click", () => {
      $$("[data-src]").forEach((c) => c.classList.toggle("is-active", c === chip));
      $$("[data-pane]").forEach((p) => (p.hidden = p.dataset.pane !== chip.dataset.src));
    })
  );

  const fileInput = $("#file-input");
  const drop = $("#drop");
  drop?.addEventListener("click", () => fileInput.click());
  drop?.addEventListener("dragover", (e) => {
    e.preventDefault();
    drop.classList.add("is-over");
  });
  drop?.addEventListener("dragleave", () => drop.classList.remove("is-over"));
  drop?.addEventListener("drop", (e) => {
    e.preventDefault();
    drop.classList.remove("is-over");
    if (e.dataTransfer.files[0]) readFile(e.dataTransfer.files[0]);
  });
  fileInput?.addEventListener("change", () => fileInput.files[0] && readFile(fileInput.files[0]));

  let fileText = "";

  /* ---------- vendor loaders (only fetched when a file needs them) ---------- */
  const loaded = {};
  function loadScript(src) {
    if (loaded[src]) return loaded[src];
    loaded[src] = new Promise((resolve, reject) => {
      const el = document.createElement("script");
      el.src = src;
      el.onload = resolve;
      el.onerror = () => reject(new Error("failed to load " + src));
      document.head.appendChild(el);
    });
    return loaded[src];
  }

  function say(msg) {
    if (status) status.textContent = msg;
  }

  /* ---------- Excel (.xlsx / .xls) ---------- */
  async function rowsFromExcel(buf) {
    await loadScript("assets/vendor/xlsx.full.min.js");
    const wb = window.XLSX.read(new Uint8Array(buf), { type: "array" });
    const out = [];
    wb.SheetNames.forEach((name) => {
      const sheet = wb.Sheets[name];
      const rows = window.XLSX.utils.sheet_to_json(sheet, { defval: "", raw: false });
      rows.forEach((r) => out.push(r));
    });
    return out;
  }

  /* ---------- PDF: best effort text-table read ---------- */
  async function rowsFromPdf(buf) {
    await loadScript("assets/vendor/pdf.min.js");
    const pdfjs = window.pdfjsLib;
    pdfjs.GlobalWorkerOptions.workerSrc = "assets/vendor/pdf.worker.min.js";
    const doc = await pdfjs.getDocument({ data: new Uint8Array(buf) }).promise;
    const lines = [];
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n);
      const content = await page.getTextContent();
      const byLine = new Map();
      content.items.forEach((it) => {
        if (!it.str || !it.str.trim()) return;
        const y = Math.round(it.transform[5] / 3) * 3;
        if (!byLine.has(y)) byLine.set(y, []);
        byLine.get(y).push({ x: it.transform[4], s: it.str });
      });
      [...byLine.entries()]
        .sort((a, b) => b[0] - a[0])
        .forEach(([, parts]) => {
          const text = parts.sort((a, b) => a.x - b.x).map((p) => p.s).join(" ").replace(/\s+/g, " ").trim();
          if (text) lines.push(text);
        });
    }
    /* heuristic: a row is a line with at least one number; last number = price,
       a second integer under 1000 = stock, the rest = the product name */
    const rows = [];
    lines.forEach((line) => {
      const nums = line.match(/\d[\d.,]*/g);
      if (!nums || !nums.length) return;
      const price = Number(nums[nums.length - 1].replace(/,/g, ""));
      if (!isFinite(price) || price <= 0) return;
      let name = line;
      nums.forEach((x) => (name = name.replace(x, " ")));
      name = name.replace(/[|•·]+/g, " ").replace(/\s+/g, " ").trim();
      if (name.length < 3) return;
      const stock = nums.length > 1 ? Math.round(Number(nums[nums.length - 2].replace(/,/g, ""))) : "";
      rows.push({ name, price, stock: isFinite(stock) && stock < 10000 ? stock : "" });
    });
    return rows;
  }

  /* ---------- one entry point for every file type ---------- */
  async function readFile(file) {
    const name = (file.name || "").toLowerCase();
    const kb = Math.round(file.size / 1024);
    try {
      if (/\.(xlsx|xls|xlsm)$/.test(name)) {
        say(t("بقرأ ملف إكسل...", "Reading Excel file..."));
        const rows = await rowsFromExcel(await file.arrayBuffer());
        fileText = JSON.stringify(rows, null, 2);
        $("#paste-area").value = fileText;
        say(t("اتقرأ: ", "Loaded: ") + file.name + " (" + kb + " KB) — " + rows.length + t(" صف", " rows"));
        return;
      }
      if (/\.pdf$/.test(name)) {
        say(t("بقرأ ملف PDF...", "Reading PDF..."));
        const rows = await rowsFromPdf(await file.arrayBuffer());
        fileText = JSON.stringify(rows, null, 2);
        $("#paste-area").value = fileText;
        say(
          t("اتقرأ: ", "Loaded: ") + file.name + " (" + kb + " KB) — " +
            rows.length + t(" صف مستخرج. راجع الأسماء والأسعار قبل الحفظ: قراءة PDF تقديرية.", " rows extracted. Review names and prices before saving: PDF reading is best effort.")
        );
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        fileText = String(reader.result || "");
        say(t("اتقرأ: ", "Loaded: ") + file.name + " (" + kb + " KB)");
        $("#paste-area").value = fileText;
      };
      reader.readAsText(file, "utf-8");
    } catch (err) {
      say(t("مش عارف أقرأ الملف ده: ", "Could not read this file: ") + (err && err.message ? err.message : "error"));
    }
  }

  $("#load-demo")?.addEventListener("click", () => {
    $("#paste-area").value = JSON.stringify(getCatalog(), null, 2);
    if (status) status.textContent = t("كتالوج التجربة اتحمّل، دوس راجع واعرض", "Demo catalog loaded, press validate");
  });

  $("#download-template")?.addEventListener("click", () => {
    const header = "id,name,name_en,category,brand,price,old_price,stock,rating,reviews,sku,tags,images,specs,description,description_en";
    const sample = [
      "ank-001,سماعة أنكر,Anker headphones,electronics,anker,2650,3200,14,4.7,213,ANK-001,سماعة;بلوتوث,assets/img/p/ank-q30-1.svg,الاتصال:بلوتوث 5.0|البطارية:40 ساعة,وصف عربي,English description",
    ];
    download("catalog-template.csv", [header, ...sample].join("\n"), "text/csv;charset=utf-8");
  });

  function download(name, content, type) {
    const blob = new Blob([content], { type: type || "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 1200);
  }

  /* ---------- run ---------- */
  $("#run-import")?.addEventListener("click", () => {
    const text = ($("#paste-area").value || "").trim();
    if (!text) {
      DK.ui.toast(t("الصق بيانات أو ارفع ملف الأول", "Paste data or upload a file first"), "warn");
      return;
    }
    let objects = [];
    try {
      if (text.startsWith("[") || text.startsWith("{")) {
        const json = JSON.parse(text);
        const arr = Array.isArray(json) ? json : json.products || [];
        if (!Array.isArray(arr)) throw new Error("not an array");
        objects = arr;
      } else {
        objects = rowsToObjects(parseCSV(text));
      }
    } catch (err) {
      DK.ui.toast(t("الملف مش CSV ولا JSON صالح", "That is not valid CSV or JSON"), "bad", 3600);
      if (status) status.textContent = String(err.message || err);
      return;
    }

    const seen = new Set();
    const products = [];
    const errors = [];
    const warnings = [];
    objects.forEach((obj, i) => {
      const { product, errors: e, warnings: w } = normalise(obj, i);
      if (seen.has(product.id)) e.push(t("id مكرر", "duplicate id"));
      seen.add(product.id);
      if (e.length) errors.push({ row: i + 2, id: product.id, messages: e });
      else products.push(product);
      if (w.length) warnings.push({ row: i + 2, id: product.id, messages: w });
    });

    parsed = { products, errors, warnings, raw: objects.length };
    paintReport();
  });

  function paintReport() {
    const panel = $("#report-panel");
    panel.hidden = false;
    const stats = $("#report-stats");
    stats.innerHTML = `
      <div class="stat"><b>${parsed.raw}</b><span>${t("سطر في الملف", "rows in the file")}</span></div>
      <div class="stat stat--ok"><b>${parsed.products.length}</b><span>${t("منتج صالح", "valid products")}</span></div>
      <div class="stat stat--bad"><b>${parsed.errors.length}</b><span>${t("سطر فيه أخطاء", "rows with errors")}</span></div>
      <div class="stat"><b>${parsed.warnings.length}</b><span>${t("تحذيرات", "warnings")}</span></div>`;

    const errHost = $("#report-errors");
    if (parsed.errors.length) {
      errHost.innerHTML = `<div class="notice notice--bad"><svg class="icon"><use href="#i-alert"></use></svg>
        <span>${t(
          "الأخطاء دي لازم تتصلح قبل التوليد. السطور اللي فيها أخطاء مش هتتحفظ.",
          "These must be fixed before generating. Rows with errors are not saved."
        )}</span></div>`;
    } else {
      errHost.innerHTML = `<div class="notice notice--ok"><svg class="icon"><use href="#i-check"></use></svg>
        <span>${t("كل السطور صالحة.", "Every row is valid.")}</span></div>`;
    }

    const table = $("#report-table");
    const rows = [];
    rows.push(
      `<thead><tr><th>#</th><th>id</th><th>${t("الاسم", "Name")}</th><th>${t("القسم", "Category")}</th><th>${t("السعر", "Price")}</th><th>${t("المخزون", "Stock")}</th><th>${t("الحالة", "Status")}</th></tr></thead>`
    );
    const body = [];
    parsed.products.slice(0, 200).forEach((p) => {
      body.push(
        `<tr><td>${p._row}</td><td class="mono">${esc(p.id)}</td><td>${esc(p.name)}</td><td>${esc(p.category)}</td><td>${p.price}</td><td>${p.stock}</td><td><span class="badge badge--ok">${t("صالح", "valid")}</span></td></tr>`
      );
    });
    parsed.errors.forEach((e) => {
      body.push(
        `<tr class="is-bad"><td>${e.row}</td><td class="mono">${esc(e.id || "—")}</td><td colspan="4">${e.messages.map(esc).join(" · ")}</td><td><span class="badge badge--sale">${t("خطأ", "error")}</span></td></tr>`
      );
    });
    rows.push("<tbody>" + body.join("") + "</tbody>");
    table.innerHTML = rows.join("");

    const apply = $("#apply-panel");
    apply.hidden = false;
    const note = $("#source-note");
    if (note) {
      note.textContent =
        DK.catalogSource() === "local-override"
          ? t("المتصفح ده شغال حالياً على كتالوج مستورد محلياً، مش على الملف.", "This browser is currently running an imported local catalog, not the file.")
          : t("المتصفح ده شغال على ملف الكتالوج الأصلي.", "This browser is running the original catalog file.");
    }
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- generate ---------- */
  function catalogSource() {
    const meta = {
      version: "1.0." + Date.now().toString(36).slice(-3),
      updated: new Date().toISOString().slice(0, 10),
      currency: CFG.money.currencyEn,
      count: parsed.products.length,
      note: "Generated from admin.html import",
    };
    const clean = parsed.products.map((p) => {
      const { _row, ...rest } = p;
      return rest;
    });
    return {
      js:
        "/* Generated by admin.html on " +
        new Date().toISOString() +
        " */\n" +
        "window.DUKKAN_CATALOG_META = " +
        JSON.stringify(meta, null, 2) +
        ";\n\nwindow.DUKKAN_CATALOG = " +
        JSON.stringify(clean, null, 2) +
        ";\n",
      json: JSON.stringify({ meta, products: clean }, null, 2),
      products: clean,
    };
  }

  $("#download-catalog")?.addEventListener("click", () => {
    if (!parsed.products.length) return DK.ui.toast(t("مفيش منتجات صالحة", "No valid products"), "warn");
    const out = catalogSource();
    download("catalog.js", out.js, "text/javascript;charset=utf-8");
    DK.ui.toast(t("نزل catalog.js، حطه مكان الملف القديم", "catalog.js downloaded, replace the old file"));
  });
  $("#download-json")?.addEventListener("click", () => {
    if (!parsed.products.length) return DK.ui.toast(t("مفيش منتجات صالحة", "No valid products"), "warn");
    download("catalog.json", catalogSource().json, "application/json;charset=utf-8");
  });
  $("#apply-catalog")?.addEventListener("click", () => {
    if (!parsed.products.length) return DK.ui.toast(t("مفيش منتجات صالحة", "No valid products"), "warn");
    const out = catalogSource();
    localStorage.setItem(CFG.storageKeys.catalogOverride, JSON.stringify({ products: out.products }));
    DK.ui.toast(t("اتطبق في المتصفح ده، افتح الرئيسية", "Applied in this browser, open the home page"));
    const note = $("#source-note");
    if (note) note.textContent = t("المتصفح ده بقى شغال على الكتالوج المستورد.", "This browser now runs the imported catalog.");
  });
  $("#reset-catalog")?.addEventListener("click", () => {
    localStorage.removeItem(CFG.storageKeys.catalogOverride);
    DK.ui.toast(t("رجعت لكتالوج الملف", "Back to the file catalog"));
    const note = $("#source-note");
    if (note) note.textContent = t("المتصفح ده شغال على ملف الكتالوج الأصلي.", "This browser is running the original catalog file.");
  });
})();
