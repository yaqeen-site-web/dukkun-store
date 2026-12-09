/* ==========================================================================
   دكان — Page renderers: home, category, search, product
   ========================================================================== */
(function () {
  "use strict";
  const DK = window.DK;
  const { $, $$, el, esc, t, money, ui, cart, getCatalog, productById, categoryById, brandById, catName, brandName, pName, pDesc, specPair, CFG } = DK;

  const PAGE = document.body.dataset.page;
  const observe = () => window.DK.observeReveals && window.DK.observeReveals();

  /* ---------- shared ---------- */
  function skeletonGrid(host, n = 4) {
    host.innerHTML = Array.from({ length: n })
      .map(
        () => `<div class="pcard"><div class="skeleton pcard__media" style="border-radius:0"></div>
        <div class="pcard__body"><div class="skeleton" style="height:10px;width:40%"></div>
        <div class="skeleton" style="height:14px;width:90%"></div><div class="skeleton" style="height:14px;width:60%"></div>
        <div class="skeleton" style="height:20px;width:35%;margin-top:8px"></div></div></div>`
      )
      .join("");
  }

  function paintGrid(host, products, opts = {}) {
    if (!products.length) {
      host.innerHTML = `
        <div class="empty" style="grid-column:1/-1">
          <div class="empty__art"><svg class="icon"><use href="#i-search"></use></svg></div>
          <h3>${t("مفيش نتايج", "No products found")}</h3>
          <p>${t("جرّب كلمة أبسط أو شيل بعض الفلاتر.", "Try a simpler word, or remove some filters.")}</p>
          <a class="btn btn--soft btn--sm" href="search.html">${t("شوف كل المنتجات", "Browse everything")}</a>
        </div>`;
      return;
    }
    host.innerHTML = products.map((p) => ui.productCard(p)).join("");
    observe();
  }

  function afterPaint(fn) {
    requestAnimationFrame(() => requestAnimationFrame(fn));
  }

  /* ---------- home ---------- */

  /* brands index: every brand in the catalogue with its live item count */
  function renderBrands() {
    const host = $("[data-brands]");
    if (!host) return;
    const products = getCatalog();
    const list = window.DUKKAN_BRANDS || [];
    host.innerHTML = list
      .map((b) => {
        const items = products.filter((p) => p.brand === b.id);
        if (!items.length) return "";
        const from = Math.min(...items.map((p) => p.price));
        return `<a class="card reveal" href="search.html?brand=${esc(b.id)}" style="text-decoration:none;display:grid;gap:var(--sp-2)">
          <div style="font-weight:700;font-size:var(--step-1)">${esc(brandName(b.id))}</div>
          <div class="small muted">${items.length} ${t("منتج", "products")} · ${t("من", "from")} ${money(from)}</div>
          <div class="cluster" style="gap:.35rem;flex-wrap:wrap">
            ${items
              .slice(0, 3)
              .map((p) => `<img src="${esc(p.images[1] || p.images[0])}" alt="" width="44" height="44" loading="lazy" style="border-radius:8px;object-fit:cover" />`)
              .join("")}
          </div>
        </a>`;
      })
      .join("");
    observe();
  }

  /* merchant-authored testimonials: name, city, stars, quote, optional product */
  function renderTestimonials() {
    const host = $("[data-testimonials]");
    if (!host) return;
    const list = CFG.testimonials || [];
    if (!list.length) {
      $("[data-testimonials-section]").hidden = true;
      return;
    }
    const en = DK.lang() === "en";
    host.innerHTML = list
      .map((r) => {
        const p = r.product ? productById(r.product) : null;
        const stars = "★★★★★".slice(0, Math.max(1, Math.min(5, Number(r.rating) || 5)));
        return `<figure class="card reveal" style="margin:0;display:grid;gap:var(--sp-2)">
          <div style="color:var(--brand);letter-spacing:.12em" aria-label="${esc(String(r.rating || 5))}/5">${stars}</div>
          <blockquote style="margin:0">${esc(en ? r.en || r.ar : r.ar)}</blockquote>
          <figcaption class="small muted" style="margin:0">
            <b style="color:var(--text)">${esc(en && r.nameEn ? r.nameEn : r.name)}</b> · ${esc(en ? r.cityEn || r.city : r.city)}
            ${p ? ` · <a href="${DK.productUrl(p.id)}">${esc(pName(p))}</a>` : ""}
          </figcaption>
        </figure>`;
      })
      .join("");
    observe();
  }


  /* second home layout: same data, magazine arrangement */
  function renderHomeB() {
    const products = getCatalog();
    const hero = [...products].sort((a, b) => b.rating - a.rating)[0];
    const heroLink = $("[data-b-hero]");
    if (hero && heroLink) {
      const img = $("[data-b-hero-img]");
      if (img) {
        img.src = hero.images[0];
        img.alt = pName(hero);
      }
      $("[data-b-hero-name]").textContent = pName(hero);
      $("[data-b-hero-price]").textContent = money(hero.price);
      heroLink.href = DK.productUrl(hero.id);
    }
    const picks = $("[data-b-picks]");
    if (picks) paintGrid(picks, [...products].sort((a, b) => b.rating - a.rating).slice(1, 4));
    const cats = $("[data-b-cats]");
    if (cats) {
      cats.innerHTML = (window.DUKKAN_CATEGORIES || [])
        .map((c) => {
          const n = products.filter((p) => p.category === c.id).length;
          return `<a class="card reveal" href="category.html?cat=${esc(c.id)}" style="display:flex;justify-content:space-between;align-items:center;gap:var(--sp-3);text-decoration:none">
            <span style="font-weight:700">${esc(catName(c.id))}</span>
            <span class="small muted">${n} ${t("منتج", "products")}</span>
          </a>`;
        })
        .join("");
      observe();
    }
  }

  function renderHome() {
    const products = getCatalog();
    renderTestimonials();

    /* hero pick card: rotate the three best-rated products */
    const heroPicks = [...products].sort((a, b) => b.rating - a.rating).slice(0, 3);
    const heroImg = $("[data-hero-img]");
    const heroName = $("[data-hero-name]");
    const heroCount = $("[data-hero-count]");
    if (heroImg && heroPicks.length) {
      let hi = 0;
      const paintHero = () => {
        const p = heroPicks[hi % heroPicks.length];
        heroImg.src = p.images[0];
        heroImg.alt = DK.lang() === "en" ? p.name_en || p.name : p.name;
        if (heroName) heroName.textContent = DK.lang() === "en" ? p.name_en || p.name : p.name;
        if (heroCount) heroCount.textContent = String((hi % heroPicks.length) + 1).padStart(2, "0") + " / " + String(heroPicks.length).padStart(2, "0");
        if (heroImg.animate) heroImg.animate([{ opacity: 0.15 }, { opacity: 1 }], { duration: 420, easing: "ease-out" });
        hi += 1;
      };
      paintHero();
      clearInterval(window.__heroTimer);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.__heroTimer = setInterval(paintHero, 4500);
      }
    }

    const catHost = $('[data-render="categories"]');
    if (catHost) {
      catHost.innerHTML = (window.DUKKAN_CATEGORIES || [])
        .map((c) => {
          const count = products.filter((p) => p.category === c.id).length;
          return `<a class="cat-tile reveal" href="category.html?cat=${esc(c.id)}">
            <span class="cat-tile__art"><svg class="icon"><use href="#i-${c.icon}"></use></svg></span>
            <b data-i18n data-en="${esc(c.en)}">${esc(c.ar)}</b>
            <span>${count} ${t("منتج", "items")}</span>
          </a>`;
        })
        .join("");
      observe();
    }

    const deals = products.filter((p) => p.old_price && p.old_price > p.price).slice(0, 4);
    const best = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 4);
    const fresh = [...products].slice(-4).reverse();

    [
      ["deals", deals],
      ["best", best],
      ["new", fresh],
    ].forEach(([key, list]) => {
      const host = $(`[data-render="${key}"]`);
      if (!host) return;
      skeletonGrid(host, 4);
      afterPaint(() => paintGrid(host, list));
    });

    const brandHost = $('[data-render="brands"]');
    if (brandHost) {
      brandHost.innerHTML = (window.DUKKAN_BRANDS || [])
        .map(
          (b) =>
            `<a href="search.html?brand=${esc(b.id)}" style="font-weight:700;font-size:1.05rem;letter-spacing:-.01em;color:var(--muted)">${
              DK.lang() === "en" ? b.en : b.ar
            }</a>`
        )
        .join("");
    }

    const stat = $("[data-stat='products']");
    if (stat) stat.textContent = products.length;

    $("#hero-ask")?.addEventListener("click", () => window.DK.openAssistant && window.DK.openAssistant());
    window.DK.bindAssistantButtons && window.DK.bindAssistantButtons();

    const news = $("[data-newsletter]");
    if (news) {
      news.addEventListener("submit", (e) => {
        e.preventDefault();
        ui.toast(t("اتسجلت، شكراً!", "You are subscribed, thanks!"));
        news.reset();
      });
    }
  }

  /* ---------- listing (category + search share the engine) ---------- */
  const state = {
    q: "",
    cat: "",
    brands: [],
    min: 0,
    max: 0,
    inStock: false,
    sale: false,
    sort: "relevance",
    page: 1,
  };

  function readParams() {
    const p = new URLSearchParams(location.search);
    state.q = p.get("q") || "";
    state.cat = p.get("cat") || "";
    state.brands = (p.get("brand") || "").split(",").filter(Boolean);
    state.min = Number(p.get("min") || 0);
    state.max = Number(p.get("max") || 0);
    state.inStock = p.get("stock") === "1";
    state.sale = p.get("sale") === "1";
    state.sort = p.get("sort") || "relevance";
    state.page = Math.max(1, Number(p.get("page") || 1));
  }

  /* a filter change is a real navigation: push it so Back returns to the
     previous result set instead of leaving the page */
  function writeParams(replace = false) {
    const p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.cat) p.set("cat", state.cat);
    if (state.brands.length) p.set("brand", state.brands.join(","));
    if (state.min) p.set("min", state.min);
    if (state.max) p.set("max", state.max);
    if (state.inStock) p.set("stock", "1");
    if (state.sale) p.set("sale", "1");
    if (state.sort !== "relevance") p.set("sort", state.sort);
    if (state.page > 1) p.set("page", state.page);
    const url = location.pathname + (p.toString() ? "?" + p : "");
    history[replace ? "replaceState" : "pushState"]({ state: { ...state } }, "", url);
  }

  function applyFilters(base) {
    let list = base;
    if (state.cat) list = list.filter((p) => p.category === state.cat);
    if (state.brands.length) list = list.filter((p) => state.brands.includes(p.brand));
    if (state.min) list = list.filter((p) => p.price >= state.min);
    if (state.max) list = list.filter((p) => p.price <= state.max);
    if (state.inStock) list = list.filter((p) => p.stock > 0);
    if (state.sale) list = list.filter((p) => p.old_price && p.old_price > p.price);

    switch (state.sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case "discount":
        list = [...list].sort((a, b) => DK.discountPct(b) - DK.discountPct(a));
        break;
      case "new":
        list = [...list].reverse();
        break;
      default:
        break;
    }
    return list;
  }

  function renderListing() {
    const products = getCatalog();
    const isSearch = PAGE === "search";
    const base = isSearch && state.q ? DK.search(state.q) : products;

    // ----- filters UI -----
    const filterHost = $("#filters");
    if (filterHost) {
      const inScope = state.cat ? products.filter((p) => p.category === state.cat) : products;
      const catCounts = {};
      inScope.forEach((p) => (catCounts[p.category] = (catCounts[p.category] || 0) + 1));
      const brandCounts = {};
      inScope.forEach((p) => (brandCounts[p.brand] = (brandCounts[p.brand] || 0) + 1));
      const prices = inScope.map((p) => p.price);
      const lo = Math.floor(Math.min(...prices, 0) / 100) * 100;
      const hi = Math.ceil(Math.max(...prices, 1000) / 100) * 100;

      filterHost.innerHTML = `
        <div class="filters__group">
          <h4>${t("الأقسام", "Categories")} <button class="link-btn" type="button" data-clear="cat">${t("مسح", "Clear")}</button></h4>
          <div class="filters__list">
            <label><input type="radio" name="f-cat" value="" ${!state.cat ? "checked" : ""}> ${t("كل الأقسام", "All categories")} <span class="n">${inScope.length}</span></label>
            ${(window.DUKKAN_CATEGORIES || [])
              .filter((c) => catCounts[c.id])
              .map(
                (c) =>
                  `<label><input type="radio" name="f-cat" value="${esc(c.id)}" ${state.cat === c.id ? "checked" : ""}> ${
                    DK.lang() === "en" ? c.en : c.ar
                  } <span class="n">${catCounts[c.id]}</span></label>`
              )
              .join("")}
          </div>
        </div>
        <div class="filters__group">
          <h4>${t("الماركة", "Brand")} <button class="link-btn" type="button" data-clear="brands">${t("مسح", "Clear")}</button></h4>
          <div class="filters__list">
            ${(window.DUKKAN_BRANDS || [])
              .filter((b) => brandCounts[b.id])
              .map(
                (b) =>
                  `<label><input type="checkbox" name="f-brand" value="${esc(b.id)}" ${
                    state.brands.includes(b.id) ? "checked" : ""
                  }> ${DK.lang() === "en" ? b.en : b.ar} <span class="n">${brandCounts[b.id]}</span></label>`
              )
              .join("")}
          </div>
        </div>
        <div class="filters__group">
          <h4>${t("السعر", "Price")}</h4>
          <div class="price-range">
            <input class="range" type="range" min="${lo}" max="${hi}" step="50" value="${state.max || hi}" data-price-range aria-label="${t("أقصى سعر", "Max price")}">
            <div class="price-range__inputs">
              <input class="input" type="number" inputmode="numeric" min="0" placeholder="${lo}" value="${state.min || ""}" data-price-min aria-label="${t("من", "From")}">
              <span class="muted">—</span>
              <input class="input" type="number" inputmode="numeric" min="0" placeholder="${hi}" value="${state.max || ""}" data-price-max aria-label="${t("إلى", "To")}">
            </div>
            <div class="row-between small muted"><span>${money(lo, { plain: true })}</span><span data-price-label>${money(state.max || hi)}</span></div>
          </div>
        </div>
        <div class="filters__group">
          <h4>${t("متاح", "Availability")}</h4>
          <div class="filters__list">
            <label><input type="checkbox" name="f-stock" ${state.inStock ? "checked" : ""}> ${t("المتوفر بس", "In stock only")}</label>
            <label><input type="checkbox" name="f-sale" ${state.sale ? "checked" : ""}> ${t("عليه خصم", "On sale")}</label>
          </div>
        </div>
        <button class="btn btn--ghost btn--sm" type="button" data-clear="all">${t("مسح كل الفلاتر", "Clear all filters")}</button>`;

      filterHost.addEventListener("change", (e) => {
        const tgt = e.target;
        if (tgt.name === "f-cat") state.cat = tgt.value;
        if (tgt.name === "f-brand") {
          state.brands = $$('input[name="f-brand"]:checked', filterHost).map((i) => i.value);
        }
        if (tgt.name === "f-stock") state.inStock = tgt.checked;
        if (tgt.name === "f-sale") state.sale = tgt.checked;
        if (tgt.matches("[data-price-range]")) {
          state.max = Number(tgt.value);
          const label = $("[data-price-label]", filterHost);
          if (label) label.textContent = money(state.max);
        }
        state.page = 1;
        writeParams();
        renderListing();
      });

      const minI = $("[data-price-min]", filterHost);
      const maxI = $("[data-price-max]", filterHost);
      const onPrice = DK.debounce(() => {
        state.min = Number(minI.value) || 0;
        state.max = Number(maxI.value) || 0;
        state.page = 1;
        writeParams();
        renderListing();
      }, 420);
      minI.addEventListener("input", onPrice);
      maxI.addEventListener("input", onPrice);

      filterHost.addEventListener("click", (e) => {
        const clr = e.target.closest("[data-clear]");
        if (!clr) return;
        const what = clr.dataset.clear;
        if (what === "cat" || what === "all") state.cat = "";
        if (what === "brands" || what === "all") state.brands = [];
        if (what === "all") {
          state.min = 0;
          state.max = 0;
          state.inStock = false;
          state.sale = false;
          state.sort = "relevance";
          if (PAGE === "search") state.q = "";
          const qIn = $("#search-input");
          if (qIn) qIn.value = "";
        }
        state.page = 1;
        writeParams();
        renderListing();
      });
    }

    const filtered = applyFilters(base);
    const per = CFG.shop.pageSize;
    const pages = Math.max(1, Math.ceil(filtered.length / per));
    state.page = Math.min(state.page, pages);
    const slice = filtered.slice((state.page - 1) * per, state.page * per);

    // ----- toolbar -----
    const countHost = $("[data-result-count]");
    if (countHost) {
      countHost.textContent = filtered.length
        ? `${filtered.length} ${t("منتج", filtered.length === 1 ? "product" : "products")}`
        : t("مفيش نتايج", "No results");
    }
    const sortSel = $("[data-sort]");
    if (sortSel) sortSel.value = state.sort;
    const titleHost = $("[data-list-title]");
    if (titleHost) {
      if (PAGE === "search" && state.q) {
        titleHost.textContent = t("نتايج البحث عن: ", "Results for: ") + state.q;
      } else if (state.cat) {
        titleHost.textContent = catName(state.cat);
      } else if (state.sale) {
        titleHost.textContent = t("كل العروض", "All deals");
      }
    }
    const crumb = $("[data-crumb]");
    if (crumb && state.cat) crumb.textContent = catName(state.cat);

    // ----- active filter chips -----
    const chipsHost = $("[data-active-filters]");
    if (chipsHost) {
      const chips = [];
      if (state.cat) chips.push(`<button class="chip is-active" data-chip="cat">${esc(catName(state.cat))} <svg class="x"><use href="#i-close"></use></svg></button>`);
      state.brands.forEach((b) =>
        chips.push(`<button class="chip is-active" data-chip="brand" data-val="${esc(b)}">${esc(brandName(b))} <svg class="x"><use href="#i-close"></use></svg></button>`)
      );
      if (state.inStock) chips.push(`<button class="chip is-active" data-chip="stock">${t("متوفر", "In stock")} <svg class="x"><use href="#i-close"></use></svg></button>`);
      if (state.sale) chips.push(`<button class="chip is-active" data-chip="sale">${t("عليه خصم", "On sale")} <svg class="x"><use href="#i-close"></use></svg></button>`);
      if (state.min || state.max)
        chips.push(
          `<button class="chip is-active" data-chip="price">${money(state.min, { plain: true })} - ${money(state.max || "∞", { plain: true })} <svg class="x"><use href="#i-close"></use></svg></button>`
        );
      chipsHost.innerHTML = chips.join("");
      chipsHost.onclick = (e) => {
        const c = e.target.closest("[data-chip]");
        if (!c) return;
        if (c.dataset.chip === "cat") state.cat = "";
        if (c.dataset.chip === "brand") state.brands = state.brands.filter((b) => b !== c.dataset.val);
        if (c.dataset.chip === "stock") state.inStock = false;
        if (c.dataset.chip === "sale") state.sale = false;
        if (c.dataset.chip === "price") {
          state.min = 0;
          state.max = 0;
        }
        state.page = 1;
        writeParams();
        renderListing();
      };
    }

    // ----- grid -----
    const gridHost = $("[data-results]");
    if (gridHost) {
      skeletonGrid(gridHost, Math.min(8, per));
      afterPaint(() => {
        paintGrid(gridHost, slice);
        gridHost.dataset.view = "grid";
      });
    }

    // ----- pager -----
    const pager = $("[data-pager]");
    if (pager) {
      if (pages <= 1) {
        pager.innerHTML = "";
      } else {
        const btn = (label, page, opts = {}) =>
          `<button type="button" data-page="${page}" ${opts.current ? 'aria-current="page"' : ""} ${opts.disabled ? "disabled" : ""} ${
            opts.aria ? `aria-label="${opts.aria}"` : ""
          }>${label}</button>`;
        let html = btn(t("السابق", "Prev"), state.page - 1, { disabled: state.page === 1 });
        const windowSize = 2;
        for (let i = 1; i <= pages; i++) {
          if (i === 1 || i === pages || Math.abs(i - state.page) <= windowSize) {
            html += btn(i, i, { current: i === state.page });
          } else if (Math.abs(i - state.page) === windowSize + 1) {
            html += '<span class="muted" style="padding:0 4px">…</span>';
          }
        }
        html += btn(t("التالي", "Next"), state.page + 1, { disabled: state.page === pages });
        pager.innerHTML = html;
        pager.onclick = (e) => {
          const b = e.target.closest("[data-page]");
          if (!b || b.disabled) return;
          state.page = Number(b.dataset.page);
          writeParams();
          renderListing();
          $(".toolbar")?.scrollIntoView({ behavior: "smooth", block: "start" });
        };
      }
    }

    // ----- controls -----
    const sort = $("[data-sort]");
    if (sort && !sort.dataset.bound) {
      sort.dataset.bound = "1";
      sort.addEventListener("change", () => {
        state.sort = sort.value;
        state.page = 1;
        writeParams();
        renderListing();
      });
    }
    const searchInput = $("#search-input");
    if (searchInput && !searchInput.dataset.bound) {
      searchInput.dataset.bound = "1";
      searchInput.value = state.q;
      searchInput.addEventListener(
        "input",
        DK.debounce(() => {
          state.q = searchInput.value.trim();
          state.page = 1;
          writeParams();
          renderListing();
        }, 260)
      );
    }
    $$("[data-toggle-filters]").forEach((b) => {
      if (b.dataset.bound) return;
      b.dataset.bound = "1";
      b.addEventListener("click", () => $("#filters")?.classList.toggle("is-open"));
    });
  }

  function renderCategoryOrSearch() {
    readParams();
    window.addEventListener("popstate", () => {
      readParams();
      const q = $("#search-input");
      if (q) q.value = state.q || "";
      renderListing();
    });
    renderListing();
    document.addEventListener("langchange", () => renderListing());
  }

  /* ---------- product detail ---------- */
  function renderProduct() {
    const id = (document.body.dataset && document.body.dataset.productId) || new URLSearchParams(location.search).get("id");
    const p = productById(id);
    const host = $("#pdp");
    if (!host) return;

    if (!p) {
      document.title = t("المنتج مش موجود", "Product not found") + " | " + (CFG.brand.nameAr || "دكان");
      const crumbNav = $("[data-crumb-name]")?.closest("nav, .crumbs, .breadcrumb");
      if (crumbNav) crumbNav.hidden = true;
      const catCrumb = $("[data-crumb-cat]");
      if (catCrumb) catCrumb.hidden = true;
      host.innerHTML = `<div class="empty">
        <div class="empty__art"><svg class="icon"><use href="#i-box"></use></svg></div>
        <h1 style="margin:0;font-size:var(--step-2)">${t("المنتج مش موجود", "Product not found")}</h1>
        <p>${t("يمكن الرابط قديم أو المنتج اتشال من الكتالوج.", "The link may be old, or the product left the catalog.")}</p>
        <a class="btn" href="search.html">${t("شوف كل المنتجات", "Browse everything")}</a>
      </div>`;
      return;
    }

    document.title = pName(p) + " | " + (CFG.brand.nameAr || "دكان");
    const off = DK.discountPct(p);
    const out = p.stock <= 0;
    const cat = categoryById(p.category);
    const crumbCat = $("[data-crumb-cat]");
    if (crumbCat) {
      crumbCat.textContent = DK.lang() === "en" ? cat.en : cat.ar;
      crumbCat.href = "category.html?cat=" + p.category;
    }
    const crumbName = $("[data-crumb-name]");
    if (crumbName) crumbName.textContent = pName(p);

    host.innerHTML = `
      <div class="gallery">
        <div class="gallery__main" data-zoom>
          <img src="${esc(p.images[0])}" alt="${esc(pName(p))}" width="800" height="800" id="pdp-main-img" fetchpriority="high" decoding="async" />
        </div>
        <div class="gallery__thumbs">
          ${p.images
            .map(
              (src, i) =>
                `<button class="gallery__thumb" type="button" data-thumb="${esc(src)}" aria-pressed="${i === 0}" aria-label="${t("صورة", "Image")} ${i + 1}"><img src="${esc(src)}" alt="" width="150" height="150" loading="lazy"></button>`
            )
            .join("")}
        </div>
      </div>

      <div class="pdp__info">
        <div class="cluster" style="justify-content:space-between">
          <span class="pdp__brand">${esc(brandName(p.brand))}</span>
          ${p.sku ? `<span class="small muted">${t("كود المنتج", "SKU")}: ${esc(p.sku)}</span>` : ""}
        </div>
        <h1>${esc(pName(p))}</h1>
        <div class="pdp__meta">
          <span>${ui.stars(p.rating)} ${p.rating.toFixed(1)} · ${p.reviews} ${t("تقييم", "reviews")}</span>
          ${ui.stockLine(p)}
          <span class="badge badge--soft">${esc(DK.lang() === "en" ? cat.en : cat.ar)}</span>
        </div>
        <div class="pdp__price">
          <span class="price">${money(p.price)}</span>
          ${p.old_price ? `<span class="price--old">${money(p.old_price)}</span><span class="badge badge--sale">-${off}%</span>` : ""}
          <span class="small muted" style="margin-inline-start:auto">${t("السعر شامل الضريبة", "Price includes VAT")}</span>
        </div>
        <p class="pdp__desc">${esc(pDesc(p))}</p>

        <div class="buybox">
          <div class="buybox__row">
            <div class="qty">
              <button type="button" data-qty-step="-1" aria-label="${t("أقل", "Less")}">−</button>
              <input type="number" value="1" min="1" max="${Math.max(1, p.stock)}" data-qty-input aria-label="${t("الكمية", "Quantity")}" />
              <button type="button" data-qty-step="1" aria-label="${t("أكثر", "More")}">+</button>
            </div>
            <button class="btn btn--lg" type="button" data-add="${esc(p.id)}" data-pdp-add ${out ? "disabled" : ""}>
              <svg class="icon"><use href="#i-cart"></use></svg>
              ${out ? t("نفد المخزون", "Sold out") : t("أضف للسلة", "Add to cart")}
            </button>
          </div>
          <div class="buybox__row">
            <a class="btn btn--dark" style="flex:1" href="checkout.html">
              <svg class="icon"><use href="#i-bolt"></use></svg>
              ${t("اشتري الآن", "Buy now")}
            </a>
            <button class="btn btn--ghost" type="button" data-wish="${esc(p.id)}" aria-pressed="${DK.wishlist.has(p.id)}">
              <svg class="icon"><use href="#i-heart"></use></svg>
              ${t("المفضلة", "Wishlist")}
            </button>
            <button class="btn btn--ghost" type="button" data-compare="${esc(p.id)}" aria-pressed="${DK.compare.has(p.id)}">
              <svg class="icon"><use href="#i-compare"></use></svg>
              ${t("قارن", "Compare")}
            </button>
          </div>
          <div class="pdp__assure">
            <div><svg class="icon"><use href="#i-truck"></use></svg> ${t(
              `توصيل ${p.price >= CFG.money.freeShippingOver ? "مجاني" : money(CFG.money.shippingFlat)} · 24-48 ساعة`,
              `${p.price >= CFG.money.freeShippingOver ? "Free" : money(CFG.money.shippingFlat)} delivery · 24-48 hours`
            )}</div>
            <div><svg class="icon"><use href="#i-shield"></use></svg> ${t("منتج أصلي، والدفع عند الاستلام", "Original product, pay on delivery")}</div>
            <div><svg class="icon"><use href="#i-return"></use></svg> ${t("استرجاع خلال 14 يوم", "14-day returns")}</div>
          </div>
          ${CFG.demo ? `<p class="small muted">${t("نص تجريبي: مواعيد التوصيل والضمان والاسترجاع هنا أمثلة مش وعود.", "Sample text: the delivery, warranty and return lines above are examples, not promises.")}</p>` : `<a class="btn btn--ghost btn--sm" href="https://wa.me/${CFG.whatsapp.number}?text=${encodeURIComponent(
            t("استفسار عن: ", "Question about: ") + pName(p) + " (" + p.id + ")"
          )}" target="_blank" rel="noopener">
            <svg class="icon"><use href="#i-whatsapp"></use></svg>
            ${t("اسأل عن المنتج على واتساب", "Ask about this on WhatsApp")}
          </a>`}
          <button class="btn btn--ghost btn--sm" type="button" data-open-assistant>
            <svg class="icon"><use href="#i-support"></use></svg>
            ${t("اسأل المساعد", "Ask the assistant")}
          </button>
        </div>

        <div>
          <div class="tabs" role="tablist" aria-label="${t("تفاصيل المنتج", "Product details")}">
            <button class="tab" id="tab-specs" role="tab" aria-selected="true" aria-controls="panel-specs" tabindex="0" data-tab="specs">${t("المواصفات", "Specs")}</button>
            <button class="tab" id="tab-desc" role="tab" aria-selected="false" aria-controls="panel-desc" tabindex="-1" data-tab="desc">${t("الوصف", "Description")}</button>
            <button class="tab" id="tab-reviews" role="tab" aria-selected="false" aria-controls="panel-reviews" tabindex="-1" data-tab="reviews">${t("التقييمات", "Reviews")} (${p.reviews})</button>
            <button class="tab" id="tab-ship" role="tab" aria-selected="false" aria-controls="panel-ship" tabindex="-1" data-tab="ship">${t("الشحن والاسترجاع", "Shipping")}</button>
          </div>
          <div class="tabpanel" role="tabpanel" id="panel-specs" aria-labelledby="tab-specs" tabindex="0" data-panel="specs">
            <dl class="specs">
              ${(p.specs || []).map((row) => {
                const [k, v] = specPair(row);
                return `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`;
              }).join("")}
              ${p.sku ? `<dt>${t("كود المنتج", "SKU")}</dt><dd>${esc(p.sku)}</dd>` : ""}
              <dt>${t("الماركة", "Brand")}</dt><dd>${esc(brandName(p.brand))}</dd>
            </dl>
          </div>
          <div class="tabpanel" role="tabpanel" id="panel-desc" aria-labelledby="tab-desc" tabindex="0" data-panel="desc" hidden><p class="pdp__desc">${esc(pDesc(p))}</p></div>
          <div class="tabpanel" role="tabpanel" id="panel-reviews" aria-labelledby="tab-reviews" tabindex="0" data-panel="reviews" hidden>
            ${[
              { n: t("محمود ع.", "Mahmoud A."), r: 5, txt: t("وصل في يومين والتغليف ممتاز، زي الوصف بالظبط.", "Arrived in two days, well packed, exactly as described.") },
              { n: t("سارة م.", "Sara M."), r: 4, txt: t("المنتج كويس جداً، بس كنت عايزة لون تاني.", "Very good product, I just wanted another colour.") },
              { n: t("كريم ح.", "Karim H."), r: 5, txt: t("اتعاملت معاهم على واتساب والرد كان سريع.", "Ordered over WhatsApp, the reply was quick.") },
            ]
              .map(
                (rv) => `<div class="review">
                <div class="review__head"><span class="avatar">${esc(rv.n.slice(0, 1))}</span><b>${esc(rv.n)}</b>${ui.stars(rv.r)}</div>
                <p>${esc(rv.txt)}</p></div>`
              )
              .join("")}
            <p class="small muted" style="margin-top:1rem">${t("التقييمات دي عيّنة توضيحية للتصميم.", "These reviews are sample content for the design.")}</p>
          </div>
          <div class="tabpanel" role="tabpanel" id="panel-ship" aria-labelledby="tab-ship" tabindex="0" data-panel="ship" hidden>
            <ul style="display:grid;gap:8px;padding-inline-start:1.2rem;list-style:disc">
              <li>${t("التوصيل للقاهرة والجيزة والإسكندرية خلال 24-48 ساعة.", "Cairo, Giza and Alexandria: 24-48 hours.")}</li>
              <li>${t("باقي المحافظات من 2 لـ 4 أيام عمل.", "Other governorates: 2-4 working days.")}</li>
              <li>${t("الشحن 60 ج.م، ومجاني للطلبات فوق 1,500 ج.م.", "Shipping 60 EGP, free over 1,500 EGP.")}</li>
              <li>${t("الاسترجاع خلال 14 يوم للمنتجات المقفولة.", "Returns within 14 days on unopened items.")}</li>
            </ul>
            <a class="btn btn--ghost btn--sm" href="shipping.html" style="margin-top:1rem">${t("كل تفاصيل الشحن", "All shipping details")}</a>
          </div>
        </div>
      </div>`;

    // gallery
    $$("[data-thumb]").forEach((b) =>
      b.addEventListener("click", () => {
        $("#pdp-main-img").src = b.dataset.thumb;
        $$("[data-thumb]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      })
    );
    $("[data-zoom]")?.addEventListener("click", (e) => e.currentTarget.classList.toggle("is-zoom"));

    // qty
    $$("[data-qty-step]").forEach((b) =>
      b.addEventListener("click", () => {
        const input = $("[data-qty-input]");
        const next = Math.max(1, Math.min(p.stock || 1, (Number(input.value) || 1) + Number(b.dataset.qtyStep)));
        input.value = next;
      })
    );

    // tabs: one tab in the tab order, arrows move between them (WAI-ARIA tabs pattern)
    const activateTab = (tab) => {
      $$(".tab").forEach((x) => {
        const on = x === tab;
        x.setAttribute("aria-selected", String(on));
        x.tabIndex = on ? 0 : -1;
      });
      $$("[data-panel]").forEach((panel) => (panel.hidden = panel.dataset.panel !== tab.dataset.tab));
    };
    const tabs = $$(".tab");
    tabs.forEach((tab, i) =>
      tab.addEventListener("click", () => activateTab(tab))
    );
    tabs.forEach((tab, i) =>
      tab.addEventListener("keydown", (e) => {
        const last = tabs.length - 1;
        let next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = i === last ? 0 : i + 1;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = i === 0 ? last : i - 1;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = last;
        if (next === null) return;
        e.preventDefault();
        activateTab(tabs[next]);
        tabs[next].focus();
      })
    );

    // related
    /* the floating button is hidden on product pages (it covered the buy box),
       so the buy box carries its own way into the assistant */
    window.DK.bindAssistantButtons && window.DK.bindAssistantButtons(host);

    const rel = getCatalog().filter((x) => x.id !== p.id && (x.category === p.category || x.brand === p.brand)).slice(0, 4);
    const relHost = $("[data-related]");
    if (relHost && rel.length) paintGrid(relHost, rel);
    const relSection = $("[data-related-section]");
    if (relSection && !rel.length) relSection.hidden = true;
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    /* the stored language must be applied to static markup on load, not only on toggle */
    try {
      DK.applyLang(DK.lang());
    } catch (e) {}
    if (PAGE === "home") renderHome();
    if (PAGE === "home-b") renderHomeB();
    if (PAGE === "brands") renderBrands();
    if (PAGE === "category" || PAGE === "search") renderCategoryOrSearch();
    if (PAGE === "product") renderProduct();
    /* rendered markup can carry data-en text: re-apply the chosen language so a
       shopper who picked English does not see Arabic labels appear after render */
    try {
      DK.applyLang(DK.lang());
    } catch (e) {}
  });
})();
