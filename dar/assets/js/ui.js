/* ==========================================================================
   دكان — UI shell: header, drawer, search suggestions, theme, reveal, badges
   ========================================================================== */
(function () {
  "use strict";
  const { $, $$, el, esc, t, applyLang, cart, wishlist, compare, productById, pName, money, search, CFG, ui } = window.DK;

  /* ---------- theme ---------- */
  function currentTheme() {
    const saved = DK.store.get(CFG.storageKeys.theme);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    DK.store.set(CFG.storageKeys.theme, theme);
    $$("[data-theme-btn]").forEach((b) => {
      b.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      b.innerHTML =
        theme === "dark"
          ? '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2m0 16v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M2 12h2m16 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/></svg>'
          : '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';
      b.setAttribute("aria-label", theme === "dark" ? t("الوضع النهاري", "Light mode") : t("الوضع الليلي", "Dark mode"));
    });
  }
  setTheme(currentTheme());

  /* ---------- counters ---------- */
  function paintCounts(bump) {
    const c = cart.count();
    const w = wishlist.ids().length;
    const cp = compare.ids().length;
    $$("[data-cart-count]").forEach((n) => {
      n.textContent = c;
      n.classList.toggle("is-on", c > 0);
      n.hidden = c === 0;
      if (bump) {
        n.classList.remove("bump");
        void n.offsetWidth;
        n.classList.add("bump");
      }
    });
    $$("[data-wish-count]").forEach((n) => {
      n.textContent = w;
      n.classList.toggle("is-on", w > 0);
    });
    $$("[data-compare-count]").forEach((n) => {
      n.textContent = cp;
      n.classList.toggle("is-on", cp > 0);
    });
  }
  paintCounts(false);
  window.DK.bus.addEventListener("cart:change", () => paintCounts(true));
  window.DK.bus.addEventListener("wishlist:change", () => paintCounts(false));
  window.DK.bus.addEventListener("compare:change", () => paintCounts(false));

  /* ---------- header stuck shadow, and the compact bar on scroll ----------
     Any header taller than a fifth of the viewport collapses once the page
     scrolls, whatever the width, so the page keeps the screen it needs. */
  const header = $(".header");
  if (header) {
    const narrow = window.matchMedia("(max-width: 900px)");
    let expandedH = 0;
    const measure = () => {
      if (!header.classList.contains("is-compact")) expandedH = header.offsetHeight;
    };
    const onScroll = () => {
      header.classList.toggle("is-stuck", window.scrollY > 8);
      if (!expandedH) measure();
      const tall = expandedH > window.innerHeight * 0.2;
      const compact = (narrow.matches || tall) && window.scrollY > 96;
      header.classList.toggle("is-compact", compact);
      if (!compact) header.classList.remove("header--searching");
    };
    const onResize = () => {
      const wasCompact = header.classList.contains("is-compact");
      header.classList.remove("is-compact");
      expandedH = header.offsetHeight;
      if (wasCompact) onScroll();
    };
    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    if (narrow.addEventListener) narrow.addEventListener("change", onResize);
    $$("[data-search-toggle]").forEach((b) =>
      b.addEventListener("click", () => {
        const open = header.classList.toggle("header--searching");
        if (open) {
          const q = $("#q");
          if (q) setTimeout(() => q.focus(), 60);
        }
      })
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") header.classList.remove("header--searching");
    });
  }

  /* ---------- the floating assistant never covers something tappable ----------
     A fixed bubble in the corner will eventually land on a category tile, a card
     or a button. Sample what is under it and step it aside while that is true;
     it comes back as soon as the area is clear. */
  const fab = $(".assistant-fab");
  if (fab) {
    const TAPPABLE = 'a,button,input,select,textarea,label,summary,[role="button"],[data-ask]';
    const busy = () => {
      const r = fab.getBoundingClientRect();
      if (!r.width || !r.height) return false;
      const pts = [
        [r.left + 6, r.top + 6],
        [r.right - 6, r.top + 6],
        [r.left + 6, r.bottom - 6],
        [r.right - 6, r.bottom - 6],
        [(r.left + r.right) / 2, (r.top + r.bottom) / 2]
      ];
      for (const [x, y] of pts) {
        const hit = document
          .elementsFromPoint(x, y)
          .find((el) => el !== fab && !fab.contains(el) && !(el.contains && el.contains(fab)));
        if (hit && hit.closest(TAPPABLE)) return true;
      }
      return false;
    };
    let timer = 0;
    const check = () => {
      timer = 0;
      fab.classList.toggle("assistant-fab--aside", busy());
    };
    const queue = () => {
      if (!timer) timer = setTimeout(check, 140);
    };
    check();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue, { passive: true });
    document.addEventListener("langchange", queue);
  }

  /* ---------- drawer ---------- */
  const drawer = $("#drawer");
  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add("is-open");
    document.body.style.overflow = "hidden";
    const first = drawer.querySelector("a, button");
    if (first) first.focus();
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("is-open");
    document.body.style.overflow = "";
  }
  $$("[data-drawer-open]").forEach((b) => b.addEventListener("click", openDrawer));
  $$("[data-drawer-close]").forEach((b) => b.addEventListener("click", closeDrawer));
  if (drawer) {
    drawer.querySelector(".drawer__scrim")?.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
    });
  }

  /* ---------- mega menu ---------- */
  const mega = $("#mega");
  const megaBtn = $("[data-mega-btn]");
  if (mega && megaBtn) {
    let hideTimer;
    const open = () => {
      clearTimeout(hideTimer);
      mega.classList.add("is-open");
      megaBtn.setAttribute("aria-expanded", "true");
    };
    const close = () => {
      mega.classList.remove("is-open");
      megaBtn.setAttribute("aria-expanded", "false");
    };
    megaBtn.addEventListener("click", () => (mega.classList.contains("is-open") ? close() : open()));
    megaBtn.addEventListener("mouseenter", open);
    const zone = $(".header");
    zone.addEventListener("mouseleave", () => {
      hideTimer = setTimeout(close, 220);
    });
    zone.addEventListener("mouseenter", () => clearTimeout(hideTimer));
    document.addEventListener("keydown", (e) => e.key === "Escape" && close());
    document.addEventListener("click", (e) => {
      if (!zone.contains(e.target)) close();
    });
  }

  /* ---------- search suggestions ---------- */
  $$("[data-search-form]").forEach((form) => {
    const input = form.querySelector('input[type="search"]');
    const box = form.parentElement.querySelector(".suggest");
    if (box) {
      box.setAttribute("role", "listbox");
      box.id = box.id || "search-suggest";
      input.setAttribute("aria-autocomplete", "list");
      input.setAttribute("aria-controls", "search-suggest");
      input.setAttribute("aria-expanded", "false");
    }
    const setExpanded = (on) => input.setAttribute("aria-expanded", on ? "true" : "false");
    const catSel = form.querySelector("select");
    if (!input || !box) return;

    const render = () => {
      const q = input.value.trim();
      if (q.length < 2) {
        box.innerHTML = "";
        box.hidden = true;
        setExpanded(false);
        return;
      }
      const hits = search(q).slice(0, 6);
      if (!hits.length) {
        box.innerHTML =
          '<div class="suggest__group">' + t("مفيش نتايج", "No results") + "</div>" +
          '<button type="button" role="option" aria-selected="false" class="suggest__item" data-suggest-query="' + esc(q) + '">' +
          t("ابحث عن كل حاجة فيها", "Search everywhere for") + " &laquo;" + esc(q) + "&raquo;</button>";
        box.hidden = false;
        setExpanded(true);
        return;
      }
      box.innerHTML =
        '<div class="suggest__group">' + t("منتجات", "Products") + "</div>" +
        hits
          .map(
            (p) =>
              '<button type="button" role="option" aria-selected="false" class="suggest__item" data-suggest-id="' + esc(p.id) + '">' +
              '<img src="' + esc(p.images[0]) + '" alt="" width="38" height="38" loading="lazy">' +
              '<span class="meta"><b>' + esc(pName(p)) + "</b><span>" + money(p.price) + "</span></span></button>"
          )
          .join("");
      box.hidden = false;
      setExpanded(true);
    };
    input.addEventListener("input", window.DK.debounce(render, 140));
    input.addEventListener("focus", render);
    box.addEventListener("click", (e) => {
      const item = e.target.closest("[data-suggest-id]");
      if (item) {
        location.href = DK.productUrl(item.dataset.suggestId);
        return;
      }
      const q = e.target.closest("[data-suggest-query]");
      if (q) {
        form.submit();
      }
    });
    document.addEventListener("click", (e) => {
      if (!form.parentElement.contains(e.target)) {
        box.hidden = true;
      }
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = input.value.trim();
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (catSel && catSel.value) params.set("cat", catSel.value);
      location.href = "search.html" + (params.toString() ? "?" + params : "");
    });
  });

  /* ---------- global click delegation: add / wish / compare ---------- */
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) {
      const id = add.dataset.add;
      const qtyEl = document.querySelector("[data-qty-input]");
      const qty = add.dataset.qty ? Number(add.dataset.qty) : qtyEl && document.querySelector("[data-pdp-add]") === add ? Number(qtyEl.value) || 1 : 1;
      const p = productById(id);
      if (p && p.stock > 0) {
        cart.add(id, qty);
        ui.toast(t("اتضاف للسلة", "Added to cart"));
      }
      return;
    }
    const wish = e.target.closest("[data-wish]");
    if (wish) {
      const on = wishlist.toggle(wish.dataset.wish);
      wish.classList.toggle("is-on", on);
      wish.setAttribute("aria-pressed", String(on));
      const icon = wish.querySelector("path");
      if (icon) icon.setAttribute("fill", on ? "currentColor" : "none");
      ui.toast(on ? t("اتضاف للمفضلة", "Saved to wishlist") : t("اتشال من المفضلة", "Removed from wishlist"));
      return;
    }
    const cmp = e.target.closest("[data-compare]");
    if (cmp) {
      const on = compare.toggle(cmp.dataset.compare);
      cmp.classList.toggle("is-on", on);
      cmp.setAttribute("aria-pressed", String(on));
      if (on) ui.toast(t("اتضاف للمقارنة", "Added to compare"));
      return;
    }
  });

  /* ---------- reveal on scroll ---------- */
  const io =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-in");
                io.unobserve(entry.target);
              }
            });
          },
          { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
        )
      : null;
  function observeReveals(root = document) {
    if (!io) {
      $$(".reveal", root).forEach((n) => n.classList.add("is-in"));
      return;
    }
    $$(".reveal:not(.is-in)", root).forEach((n) => io.observe(n));
  }
  /* one binder for every assistant trigger, static or rendered later */
  const bindAssistantButtons = (root = document) =>
    $$("[data-open-assistant]", root).forEach((b) => {
      if (b.dataset.assistantBound) return;
      b.dataset.assistantBound = "1";
      b.addEventListener("click", () => window.DK.openAssistant && window.DK.openAssistant());
    });
  window.DK.bindAssistantButtons = bindAssistantButtons;

  window.DK.observeReveals = observeReveals;
  observeReveals();
  bindAssistantButtons();
  /* anything rendered after load must reveal too: watch for .reveal nodes
     arriving in the DOM (product grids, brand cards, testimonials) */
  if (window.MutationObserver) {
    const revealAdded = (node) => {
      if (!node || node.nodeType !== 1) return;
      if (node.classList.contains("reveal") && !node.classList.contains("is-in")) {
        if (io) io.observe(node);
        else node.classList.add("is-in");
      }
      node.querySelectorAll && node.querySelectorAll(".reveal:not(.is-in)").forEach((n) => (io ? io.observe(n) : n.classList.add("is-in")));
    };
    new MutationObserver((records) => {
      records.forEach((r) => r.addedNodes.forEach(revealAdded));
    }).observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- toggles ---------- */
  $$("[data-theme-btn]").forEach((b) =>
    b.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"))
  );
  $$("[data-lang-btn]").forEach((b) => b.addEventListener("click", () => applyLang(window.DK.lang() === "ar" ? "en" : "ar")));

  /* ---------- year ---------- */
  $$("[data-year]").forEach((n) => (n.textContent = new Date().getFullYear()));

  /* ---------- offline notice ---------- */
  window.addEventListener("offline", () => ui.toast(t("مفيش نت", "You are offline"), "warn"));

  /* ---------- campaign strip ----------
     A dated offer from merchant config: shown only inside its window, with an
     optional countdown, its own accent, and a link to the featured collection.
     Dismissal lasts the session, and the countdown only rewrites text, so it is
     harmless under prefers-reduced-motion. */
  function initCampaign() {
    const c = CFG.campaign || {};
    /* the strip may already be in the HTML (the build renders it): keep one
       way to clear it and its reserved space */
    const prebuilt = document.querySelector(".campaign");
    const clear = () => {
      if (prebuilt) prebuilt.remove();
      document.documentElement.classList.remove("has-campaign");
    };
    if (!c.enabled) return clear();
    const now = Date.now();
    const start = c.startsAt ? Date.parse(c.startsAt) : null;
    const end = c.endsAt ? Date.parse(c.endsAt) : null;
    if (start && now < start) return clear();
    if (end && now > end) return clear();
    try {
      if (c.dismissible && sessionStorage.getItem("dukkan:campaign-off") === "1") return clear();
    } catch (e) {}
    if (c.accent) document.documentElement.style.setProperty("--campaign-accent", c.accent);
    /* built into the page already? reuse it, otherwise create it */
    let strip = prebuilt;
    if (!strip) {
      strip = document.createElement("div");
      strip.className = "campaign";
    strip.setAttribute("role", "region");
    strip.setAttribute("aria-label", t("عرض حالي", "Current offer"));
    const href = c.collection ? "category.html?cat=" + encodeURIComponent(c.collection) : "search.html?sale=1";
      strip.innerHTML =
        '<div class="campaign__in">' +
      '<svg class="icon" aria-hidden="true"><use href="#i-tag"></use></svg>' +
      '<span class="campaign__text">' + esc(DK.lang() === "en" ? c.en : c.ar) + "</span>" +
      (c.countdown && end ? '<span class="campaign__timer" data-campaign-timer aria-live="off"></span>' : "") +
      '<a class="campaign__cta" href="' + href + '">' + esc(DK.lang() === "en" ? c.ctaEn : c.ctaAr) + "</a>" +
      (c.dismissible
        ? '<button type="button" class="campaign__x" aria-label="' + t("اقفل العرض", "Dismiss offer") + '"><svg class="icon"><use href="#i-close"></use></svg></button>'
        : "") +
        "</div>";
      document.body.insertBefore(strip, document.body.firstChild);
    }
    /* the strip is fixed so it survives scrolling: push the header and the page
       down by its measured height, and re-measure when it wraps on a narrow screen */
    const fit = () => {
      if (!strip.isConnected) return;
      document.documentElement.style.setProperty("--campaign-h", strip.offsetHeight + "px");
    };
    /* the language toggle, the countdown and the webfont all change how the
       banner wraps: every one of them re-measures, so the reserved space and
       the sticky header offset are always the strip's real height */
    window.DK.fitCampaignHeight = fit;
    document.addEventListener("langchange", fit);
    document.documentElement.classList.add("has-campaign");
    fit();
    /* the strip wraps to two or three lines on a narrow screen, and the Arabic
       webfont changes those line boxes: re-measure until it settles */
    requestAnimationFrame(fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    if (window.ResizeObserver) new ResizeObserver(fit).observe(strip);
    window.addEventListener("resize", fit, { passive: true });
    const timer = strip.querySelector("[data-campaign-timer]");
    if (timer && end) {
      const tick = () => {
        const left = end - Date.now();
        if (left <= 0) {
          timer.textContent = "";
          strip.remove();
          return;
        }
        const d = Math.floor(left / 86400000);
        const h = Math.floor((left % 86400000) / 3600000);
        const m = Math.floor((left % 3600000) / 60000);
        const sec = Math.floor((left % 60000) / 1000);
        timer.textContent = (d ? d + t(" ي ", "d ") : "") + String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
      };
      tick();
      setInterval(tick, 1000);
    }
    strip.querySelector(".campaign__x")?.addEventListener("click", () => {
      try {
        sessionStorage.setItem("dukkan:campaign-off", "1");
      } catch (e) {}
      strip.remove();
      document.documentElement.classList.remove("has-campaign");
    });
  }

  /* ---------- analytics slots ----------
     Inert until an id exists in merchant config. When one does, the build emits
     assets/js/analytics.js and adds the host to the CSP; with no id, this is a
     no-op and the page makes no third-party request. */
  function initAnalytics() {
    if (window.DUKKAN_ANALYTICS) window.DUKKAN_ANALYTICS();
  }

  /* run once the shell is in the DOM (this file is loaded at the end of body) */
  initCampaign();
  initAnalytics();
})();

/* search bar: no inline handlers (CSP forbids them), so both the form submit and
   the round button are handled here for every page that has a search bar */
document.addEventListener("submit", (e) => {
  if (e.target.closest(".searchbar__form")) e.preventDefault();
});
document.addEventListener("click", (e) => {
  const go = e.target.closest("[data-search-go]");
  if (!go) return;
  const form = go.closest(".searchbar__form");
  const input = form ? form.querySelector("input") : document.getElementById("search-input");
  if (input) input.dispatchEvent(new Event("input", { bubbles: true }));
});
