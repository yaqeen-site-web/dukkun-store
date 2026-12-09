/* ==========================================================================
   دكان — Shop pages: cart, checkout, wishlist, compare, account, track, contact
   ========================================================================== */
(function () {
  "use strict";
  const DK = window.DK;
  const { $, $$, esc, t, money, ui, cart, wishlist, compare, orders, CFG, productById, getCatalog, pName, brandName, catName, specPair } = DK;
  const PAGE = document.body.dataset.page;

  const emptyState = (icon, title, text, cta, href) => `
    <div class="empty">
      <div class="empty__art"><svg class="icon"><use href="#${icon}"></use></svg></div>
      <h3>${esc(title)}</h3>
      <p>${esc(text)}</p>
      <a class="btn btn--soft btn--sm" href="${href}">${esc(cta)}</a>
    </div>`;


  /* ---------------- optional server API (merchant.config.json: api.baseUrl) ----------------
     Empty baseUrl = static mode (orders stay in this browser, WhatsApp confirms).
     With a baseUrl the order is created on the server: prices, stock and totals come from there. */
  const API_BASE = ((CFG.api && CFG.api.baseUrl) || "").replace(/\/+$/, "");
  const API_ERR = {
    insufficient_stock: ["الكمية المطلوبة مش متوفرة دلوقتي", "That quantity is not in stock right now"],
    product_unavailable: ["منتج في السلة مش متاح دلوقتي", "A product in your cart is no longer available"],
    rate_limited: ["محاولات كتير، جرب بعد شوية", "Too many attempts, try again shortly"],
    invalid_phone: ["رقم الموبايل غير صحيح", "The mobile number is not valid"],
  };
  async function apiCall(path, opts) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 12000);
    try {
      const r = await fetch(API_BASE + path, { ...opts, signal: ctl.signal, credentials: "omit" });
      let body = null;
      try { body = await r.json(); } catch (e) {}
      return { ok: r.ok, status: r.status, body };
    } finally {
      clearTimeout(timer);
    }
  }
  const apiErrText = (res) => {
    const m = res && res.body && API_ERR[res.body.error];
    return m ? t(m[0], m[1]) : t("تعذر إرسال الطلب للسيرفر، جرب تاني", "Could not reach the server, please try again");
  };

  /* ---------------- cart ---------------- */
  function renderCart() {
    const list = $("#cart-list");
    if (!list) return;
    const items = cart.detailed();
    const emptyHost = $("#cart-empty");

    if (!items.length) {
      list.innerHTML = "";
      emptyHost.hidden = false;
      emptyHost.innerHTML = emptyState(
        "i-cart",
        t("سلتك فاضية", "Your cart is empty"),
        t("ابدأ من الأقسام أو من العروض، واللي يعجبك ضيفه للسلة.", "Start from the categories or the deals, and add what you like."),
        t("ابدأ التسوق", "Start shopping"),
        "search.html"
      );
      $("#to-checkout")?.setAttribute("aria-disabled", "true");
      $("#cart-related-section")?.setAttribute("hidden", "");
    } else {
      emptyHost.hidden = true;
      $("#to-checkout")?.removeAttribute("aria-disabled");
      list.innerHTML = items
        .map(
          (it) => `
        <article class="cart-item" data-line="${esc(it.id)}">
          <img class="cart-item__img" src="${esc(it.product.images[0])}" alt="" width="104" height="104" loading="lazy" />
          <div class="cart-item__main">
            <a href="${DK.productUrl(it.id)}">${esc(pName(it.product))}</a>
            <span class="small muted">${esc(brandName(it.product.brand))} · ${esc(it.product.sku)}</span>
            <div class="cart-item__actions">
              <div class="qty">
                <button type="button" data-line-step="-1" aria-label="${t("أقل", "Less")}">−</button>
                <input type="number" value="${it.qty}" min="1" max="${Math.max(1, it.product.stock)}" data-line-qty aria-label="${t("الكمية", "Quantity")}" />
                <button type="button" data-line-step="1" aria-label="${t("أكثر", "More")}">+</button>
              </div>
              <button class="link-btn" type="button" data-line-remove>
                <svg class="icon"><use href="#i-trash"></use></svg>
                ${t("شيل", "Remove")}
              </button>
            </div>
          </div>
          <div class="cart-item__price">
            <span class="price">${money(it.line)}</span>
            ${it.qty > 1 ? `<span class="small muted">${money(it.product.price)} × ${it.qty}</span>` : ""}
          </div>
        </article>`
        )
        .join("");

      list.onclick = (e) => {
        const row = e.target.closest("[data-line]");
        if (!row) return;
        const id = row.dataset.line;
        const step = e.target.closest("[data-line-step]");
        if (step) {
          const input = row.querySelector("[data-line-qty]");
          cart.setQty(id, Math.max(0, Number(input.value) + Number(step.dataset.lineStep)));
          renderCart();
        }
        if (e.target.closest("[data-line-remove]")) {
          cart.remove(id);
          ui.toast(t("اتشال من السلة", "Removed from cart"));
          renderCart();
        }
      };
      list.onchange = (e) => {
        const input = e.target.closest("[data-line-qty]");
        if (!input) return;
        const row = input.closest("[data-line]");
        cart.setQty(row.dataset.line, Math.max(1, Number(input.value) || 1));
        renderCart();
      };

      const rel = getCatalog().filter((p) => !items.some((i) => i.id === p.id) && p.stock > 0).slice(0, 4);
      const relHost = $("#cart-related");
      if (relHost && rel.length) {
        relHost.innerHTML = rel.map((p) => ui.productCard(p)).join("");
        $("#cart-related-section").removeAttribute("hidden");
        window.DK.observeReveals();
      }
    }

    const set = (sel, val) => {
      const n = $(sel);
      if (n) n.textContent = val;
    };
    set("[data-sum-subtotal]", money(cart.subtotal()));
    set("[data-sum-shipping]", cart.subtotal() && cart.shipping() === 0 ? t("مجاني", "Free") : money(cart.shipping()));
    set("[data-sum-count]", cart.count());
    set("[data-sum-total]", money(cart.total()));
  }

  $("#cart-clear")?.addEventListener("click", () => {
    if (!cart.count()) return;
    cart.clear();
    ui.toast(t("السلة اتفضت", "Cart emptied"));
    renderCart();
  });

  /* ---------------- checkout ---------------- */
  function renderCheckout() {
    const items = cart.detailed();
    if (!items.length) {
      const layout = $("#checkout-layout");
      if (layout) layout.hidden = true;
      const done = $("#order-done");
      if (done) {
        done.hidden = false;
        done.innerHTML = emptyState(
          "i-cart",
          t("مفيش حاجة في السلة", "Nothing in the cart"),
          t("ضيف منتجات الأول وبعدين كمّل الطلب.", "Add products first, then come back to checkout."),
          t("شوف المنتجات", "Browse products"),
          "search.html"
        );
      }
      return;
    }

    const gov = $("#co-gov");
    if (gov && gov.options.length <= 1) {
      CFG.shop.governorates.forEach((g) => gov.appendChild(DK.el("option", { value: g }, g)));
    }

    const itemsHost = $("#co-items");
    if (itemsHost) {
      itemsHost.innerHTML = items
        .map(
          (it) => `<div class="summary__row" style="align-items:flex-start">
            <span style="display:flex;gap:8px;min-width:0">
              <img src="${esc(it.product.images[0])}" alt="" width="40" height="40" style="border-radius:6px;flex:none" />
              <span style="min-width:0"><b style="color:var(--text);font-weight:600">${esc(pName(it.product))}</b><br><span class="small muted">× ${it.qty}</span></span>
            </span>
            <b>${money(it.line)}</b>
          </div>`
        )
        .join("");
    }
    const set = (sel, val) => {
      const n = $(sel);
      if (n) n.textContent = val;
    };
    /* payment methods are merchant settings, not hardcoded markup */
    const payHost = $("#co-payments");
    if (payHost && !payHost.dataset.bound) {
      payHost.dataset.bound = "1";
      const methods = (CFG.payments || []).filter((m) => m.enabled !== false || m.id === "card");
      payHost.innerHTML = methods
        .map((m, i) => {
          const off = m.enabled === false;
          return `<label class="pay-option"${off ? ' style="opacity:.6"' : ""}>
            <input type="radio" name="payment" value="${esc(m.id)}" ${off ? "disabled" : ""} ${!off && i === 0 ? "checked" : ""} />
            <span>
              <b>${esc(DK.lang() === "en" ? m.en : m.ar)}</b>
              <span>${esc(DK.lang() === "en" ? m.noteEn || "" : m.noteAr || "")}</span>
              ${off ? `<span class="badge" style="margin-top:.35em">${t("تكامل جاهز — مش مفعّل", "Integration ready — not switched on")}</span>` : ""}
            </span>
          </label>`;
        })
        .join("");
    }
    const govSel = $("#co-gov");
    const govNow = govSel ? govSel.value : "";
    const shipNow = cart.shipping(govNow);
    set("[data-sum-subtotal]", money(cart.subtotal()));
    set("[data-sum-shipping]", shipNow === 0 ? t("مجاني", "Free") : money(shipNow));
    set("[data-sum-total]", money(cart.subtotal() + shipNow));
    if (govSel && !govSel.dataset.bound) {
      govSel.dataset.bound = "1";
      govSel.addEventListener("change", () => {
        const fee = cart.shipping(govSel.value);
        set("[data-sum-shipping]", fee === 0 ? t("مجاني", "Free") : money(fee));
        set("[data-sum-total]", money(cart.subtotal() + fee));
        const z = DK.zoneFor(govSel.value);
        const hint = $("[data-zone-hint]");
        if (hint && z) hint.textContent = t("التوصيل: " + z.daysAr, "Delivery: " + z.daysEn);
      });
    }

    const form = $("#checkout-form");
    if (!form || form.dataset.bound) return;
    form.dataset.bound = "1";

    let idemKey = null;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = {
        name: form.name.value.trim(),
        phone: form.phone.value.trim(),
        governorate: form.governorate.value,
        city: form.city.value.trim(),
        address: form.address.value.trim(),
        notes: form.notes.value.trim(),
        payment: form.querySelector('input[name="payment"]:checked').value,
      };
      const errors = {};
      if (data.name.length < 3) errors.name = true;
      if (!/^01[0-9]{9}$/.test(data.phone.replace(/\s|-/g, ""))) errors.phone = true;
      if (!data.governorate) errors.governorate = true;
      if (data.city.length < 2) errors.city = true;
      if (data.address.length < 8) errors.address = true;

      $$("[data-err]", form).forEach((n) => n.classList.remove("is-on"));
      Object.keys(errors).forEach((k) => {
        const field = form.querySelector(`[name="${k}"]`);
        if (field) field.setAttribute("aria-invalid", "true");
        const msg = form.querySelector(`[data-err="${k}"]`);
        if (msg) msg.classList.add("is-on");
      });
      if (Object.keys(errors).length) {
        const first = form.querySelector("[aria-invalid='true']");
        first?.focus();
        ui.toast(t("راجع البيانات الناقصة", "Check the missing details"), "warn");
        return;
      }

      let serverOrder = null;
      if (API_BASE && data.payment !== "quote") {
        const btn = form.querySelector('[type="submit"]');
        if (btn) btn.disabled = true;
        if (!idemKey) idemKey = "ck-" + Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");
        let res = null;
        try {
          res = await apiCall("/api/orders", {
            method: "POST",
            headers: { "content-type": "application/json", "idempotency-key": idemKey },
            body: JSON.stringify({
              items: items.map((i) => ({ id: i.id, qty: i.qty })),
              customer_name: data.name,
              phone: data.phone.replace(/\s|-/g, ""),
              governorate: data.governorate,
              address: (data.city + "، " + data.address).slice(0, 300),
              notes: data.notes || null,
              payment_method: data.payment === "cod" ? "cod" : "instapay",
            }),
          });
        } catch (err) {
          res = null;
        }
        if (btn) btn.disabled = false;
        if (!res || !res.ok) {
          ui.toast(apiErrText(res), "bad", 4200);
          return;
        }
        serverOrder = res.body.order;
      }

      const rnd = new Uint8Array(4);
      if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(rnd);
      else rnd.forEach((_, i) => (rnd[i] = Math.floor(Math.random() * 256)));
      const number = serverOrder ? serverOrder.number : "DK-" + Array.from(rnd).map((b) => b.toString(36).padStart(2, "0")).join("").slice(0, 6).toUpperCase();
      const order = {
        number,
        date: new Date().toISOString(),
        ...data,
        items: items.map((i) => ({ id: i.id, name: pName(i.product), qty: i.qty, price: i.product.price })),
        subtotal: serverOrder ? serverOrder.subtotal : cart.subtotal(),
        shipping: serverOrder ? serverOrder.shipping : cart.shipping(data.governorate),
        total: serverOrder ? serverOrder.total : cart.subtotal() + cart.shipping(data.governorate),
        server: !!serverOrder,
        status: "awaiting_confirmation",
        statusHistory: [
          { state: "placed", at: new Date().toISOString() },
          { state: "awaiting_confirmation", at: new Date().toISOString() },
        ],
        payment: { method: data.payment, state: data.payment === "cod" ? "pending_cod" : "pending" },
        zone: DK.zoneFor(data.governorate),
      };
      orders.add(order);
      orders.markOwn(number);

      const payLabel = {
        cod: t("الدفع عند الاستلام", "Cash on delivery"),
        wallet: t("فودافون كاش / إنستا باي", "Vodafone Cash / InstaPay"),
        quote: t("عرض سعر الأول", "Quote first"),
      }[data.payment];

      const lines = [
        t("طلب جديد من " + CFG.brand.nameAr, "New " + CFG.brand.nameEn + " order"),
        t("رقم الطلب: ", "Order number: ") + number,
        "",
        ...order.items.map((i) => `• ${i.name} × ${i.qty} = ${money(i.price * i.qty)}`),
        "",
        t("الإجمالي الفرعي: ", "Subtotal: ") + money(order.subtotal),
        t("الشحن: ", "Shipping: ") + (order.shipping ? money(order.shipping) : t("مجاني", "Free")),
        t("الإجمالي: ", "Total: ") + money(order.total),
        t("طريقة الدفع: ", "Payment: ") + payLabel,
        "",
        t("الاسم: ", "Name: ") + data.name,
        t("الموبايل: ", "Phone: ") + data.phone,
        t("المحافظة: ", "Governorate: ") + data.governorate,
        t("المدينة: ", "City: ") + data.city,
        t("العنوان: ", "Address: ") + data.address,
        data.notes ? t("ملاحظات: ", "Notes: ") + data.notes : "",
      ].filter(Boolean);

      const url = "https://wa.me/" + CFG.whatsapp.number + "?text=" + encodeURIComponent(lines.join("\n"));
      /* a blocked popup must not look like a placed order: keep the cart and
         hand the buyer a visible link to the same message */
      let opened = null;
      try {
        if (!CFG.demo) opened = window.open(url, "_blank", "noopener");
      } catch (e) {
        opened = null;
      }
      const demo = !!CFG.demo;
      const blocked = !demo && (!opened || opened.closed === true);
      if (!blocked) cart.clear();
      $("#checkout-layout").hidden = true;
      const sideSummary = document.querySelector("aside.summary");
      if (sideSummary) sideSummary.style.display = "none"; /* the totals card sits outside the layout block, hide it with the form */
      const done = $("#order-done");
      const demoSummary = CFG.demo
        ? `<ul class="small" style="margin:0;padding:0;list-style:none;display:grid;gap:4px;text-align:start;width:100%">${order.items
            .map((i) => `<li>${esc(i.name)} × ${i.qty} = ${money(i.price * i.qty)}</li>`)
            .join("")}<li><b>${t("الإجمالي: ", "Total: ")}${money(order.total)}</b></li></ul>`
        : "";
      done.hidden = false;
      done.innerHTML = `
        <div class="panel" style="max-width:640px;margin-inline:auto;text-align:center;display:grid;gap:var(--sp-3);justify-items:center">
          <span class="empty__art" style="background:var(--success-soft);color:var(--success)"><svg class="icon"><use href="#i-check"></use></svg></span>
          <h2 style="margin:0">${demo ? t("ملخص الطلب (تجريبي)", "Order summary (demo)") : t("الطلب جاهز", "Order ready")}</h2>
          <p class="muted" style="margin:0">${t(
            demo ? "ده متجر تجريبي: الطلب ده ماتبعتش لأي حد ومش هيتنفذ ولا هيتحاسب عليه. دي صورة من الطلب بس." : "فتحنا لك واتساب والطلب مكتوب. دوس إرسال هناك، وإحنا هنرد عليك بالسعر النهائي ويوم التوصيل.",
            demo ? "This is a demo store: this order was not sent to anyone and will not be fulfilled or charged. This is only a copy of the order." : "We opened WhatsApp with your order written out. Press send there, and we will reply with the final price and the delivery day."
          )}</p>
          <div class="badge badge--brand" style="font-size:var(--step-0);padding:.5em 1em">${esc(number)}</div>
          ${demoSummary}
          <div class="cluster" style="justify-content:center">
            ${demo ? "" : `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener">
              <svg class="icon"><use href="#i-whatsapp"></use></svg>
              ${t("افتح واتساب تاني", "Open WhatsApp again")}
            </a>`}
            <a class="btn btn--ghost" href="order.html?number=${encodeURIComponent(number)}">
              <svg class="icon"><use href="#i-box"></use></svg>
              ${t("صفحة الطلب", "Order page")}
            </a>
          </div>
          ${blocked ? `<div class="notice notice--warn" style="text-align:start"><svg class="icon"><use href="#i-info"></use></svg><div><b>${t("المتصفح منع فتح واتساب", "The browser blocked WhatsApp")}</b><p class="small" style="margin:.35em 0 0">${t("سلة الطلب زي ما هي. دوس الزرار ده عشان تفتح الرسالة وتبعت التأكيد.", "Your cart is untouched. Press this button to open the message and send the confirmation.")}</p></div></div>` : ""}
          <p class="small muted">${t("الطلب محفوظ في المتصفح ده عشان تقدر تتابعه.", "The order is saved in this browser so you can track it.")}</p>
        </div>`;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------------- wishlist ---------------- */
  function renderWishlist() {
    const grid = $("#wishlist-grid");
    if (!grid) return;
    const ids = wishlist.ids();
    const products = ids.map(productById).filter(Boolean);
    const label = $("[data-wish-count-label]");
    if (label) label.textContent = products.length ? `${products.length} ${t("منتج محفوظ", "saved products")}` : "";

    if (!products.length) {
      grid.innerHTML = "";
      const empty = $("#wishlist-empty");
      empty.hidden = false;
      empty.innerHTML = emptyState(
        "i-heart",
        t("المفضلة فاضية", "Your wishlist is empty"),
        t("دوس على القلب في أي منتج وهيتحفظ هنا.", "Tap the heart on any product and it lands here."),
        t("شوف المنتجات", "Browse products"),
        "search.html"
      );
      return;
    }
    $("#wishlist-empty").hidden = true;
    grid.innerHTML = products.map((p) => ui.productCard(p)).join("");
    window.DK.observeReveals();
  }

  $("#wish-add-all")?.addEventListener("click", () => {
    const list = wishlist.ids().map(productById).filter((p) => p && p.stock > 0);
    list.forEach((p) => cart.add(p.id, 1));
    ui.toast(t(`اتضاف ${list.length} للسلة`, `${list.length} added to cart`));
  });
  $("#wish-clear")?.addEventListener("click", () => {
    wishlist.ids().forEach((id) => wishlist.remove(id));
    renderWishlist();
  });

  /* ---------------- compare ---------------- */
  function renderCompare() {
    const wrap = $("#compare-wrap");
    if (!wrap) return;
    const products = compare.ids().map(productById).filter(Boolean);
    const label = $("[data-compare-count-label]");
    if (label) label.textContent = products.length ? `${products.length} / ${CFG.shop.compareLimit} ${t("منتج", "products")}` : "";

    if (!products.length) {
      wrap.hidden = true;
      const empty = $("#compare-empty");
      empty.hidden = false;
      empty.innerHTML = emptyState(
        "i-compare",
        t("مفيش منتجات للمقارنة", "Nothing to compare yet"),
        t("من أي صفحة منتج دوس على «قارن» وهتلاقيه هنا جنب التاني.", "Press “Compare” on any product and it shows up here next to the others."),
        t("شوف المنتجات", "Browse products"),
        "search.html"
      );
      return;
    }
    $("#compare-empty").hidden = true;
    wrap.hidden = false;

    const cheapest = Math.min(...products.map((p) => p.price));
    const bestRated = Math.max(...products.map((p) => p.rating));
    const specKeys = [];
    products.forEach((p) => (p.specs || []).forEach((row) => {
      const [k] = specPair(row);
      if (!specKeys.includes(k)) specKeys.push(k);
    }));

    wrap.innerHTML = `
      <table class="compare">
        <thead>
          <tr>
            <th></th>
            ${products
              .map(
                (p) => `<th>
              <img src="${esc(p.images[0])}" alt="" width="100" height="100" loading="lazy" />
              <div style="font-weight:700;margin-bottom:4px"><a href="${DK.productUrl(p.id)}">${esc(pName(p))}</a></div>
              <button class="link-btn" type="button" data-compare-remove="${esc(p.id)}">
                <svg class="icon"><use href="#i-trash"></use></svg> ${t("شيل", "Remove")}
              </button>
            </th>`
              )
              .join("")}
          </tr>
        </thead>
        <tbody>
          <tr><th>${t("السعر", "Price")}</th>${products
            .map((p) => `<td class="${p.price === cheapest ? "best" : ""}">${money(p.price)}${p.price === cheapest ? " ✓" : ""}</td>`)
            .join("")}</tr>
          <tr><th>${t("التقييم", "Rating")}</th>${products
            .map((p) => `<td class="${p.rating === bestRated ? "best" : ""}">${p.rating.toFixed(1)} (${p.reviews})${p.rating === bestRated ? " ✓" : ""}</td>`)
            .join("")}</tr>
          <tr><th>${t("التوفر", "Availability")}</th>${products
            .map((p) => `<td>${p.stock > 0 ? t("متوفر", "In stock") + " (" + p.stock + ")" : t("نفد", "Sold out")}</td>`)
            .join("")}</tr>
          <tr><th>${t("الماركة", "Brand")}</th>${products.map((p) => `<td>${esc(brandName(p.brand))}</td>`).join("")}</tr>
          <tr><th>${t("القسم", "Category")}</th>${products.map((p) => `<td>${esc(catName(p.category))}</td>`).join("")}</tr>
          ${specKeys
            .map(
              (key) => `<tr><th>${esc(key)}</th>${products
                .map((p) => {
                  const row = (p.specs || []).find((r) => specPair(r)[0] === key);
                  return `<td>${row ? esc(specPair(row)[1]) : "—"}</td>`;
                })
                .join("")}</tr>`
            )
            .join("")}
          <tr><th></th>${products
            .map(
              (p) => `<td><button class="btn btn--soft btn--sm" type="button" data-add="${esc(p.id)}" ${p.stock <= 0 ? "disabled" : ""}>
              ${t("أضف للسلة", "Add to cart")}</button></td>`
            )
            .join("")}</tr>
        </tbody>
      </table>`;

    wrap.querySelectorAll("[data-compare-remove]").forEach((b) =>
      b.addEventListener("click", () => {
        compare.remove(b.dataset.compareRemove);
        renderCompare();
      })
    );
  }
  $("#compare-clear")?.addEventListener("click", () => {
    compare.clear();
    renderCompare();
  });

  /* ---------------- account ---------------- */
  function renderAccount() {
    const host = $("#orders-list");
    if (!host) return;
    const list = orders.all();
    const count = $("#orders-count");
    if (count) count.textContent = list.length ? `${list.length} ${t("طلب", "orders")}` : "";

    if (!list.length) {
      host.innerHTML = emptyState(
        "i-box",
        t("مفيش طلبات لسه", "No orders yet"),
        t("أول ما تكمل طلب، هيتحفظ هنا وتقدر تتابعه.", "Once you complete an order it is saved here and you can follow it."),
        t("ابدأ التسوق", "Start shopping"),
        "search.html"
      );
      return;
    }
    host.innerHTML = list
      .map(
        (o) => `<div class="cart-item" style="grid-template-columns:1fr auto;align-items:start">
          <div class="cart-item__main">
            <b>${esc(o.number)}</b>
            <span class="small muted">${new Date(o.date).toLocaleDateString(DK.lang() === "en" ? "en-GB" : "ar-EG")} · ${o.items.length} ${t("منتج", "items")}</span>
            <span class="small">${o.items.map((i) => esc(i.name) + " ×" + i.qty).join(" · ")}</span>
          </div>
          <div class="cart-item__price">
            <span class="price">${money(o.total)}</span>
            <a class="link-btn" href="track.html?number=${encodeURIComponent(o.number)}">${t("تتبع", "Track")}</a>
          </div>
        </div>`
      )
      .join("");
  }

  $("#stub-login")?.addEventListener("submit", (e) => {
    e.preventDefault();
    ui.toast(t("تسجيل الدخول محتاج باك اند لسه", "Sign-in needs a backend that does not exist yet"), "warn", 3400);
  });

  /* ---------------- track ---------------- */
  function renderTrack() {
    const form = $("#track-form");
    if (!form) return;
    const params = new URLSearchParams(location.search);
    if (params.get("number")) $("#tr-number").value = params.get("number");
    const hint = form.querySelector(".hint");
    if (API_BASE && hint) {
      hint.dataset.en = "Enter the order number and the mobile number you ordered with. The status comes from the server.";
      hint.textContent = DK.lang() === "en" ? hint.dataset.en : "اكتب رقم الطلب والموبايل اللي طلبت بيه. الحالة بتيجي من السيرفر.";
    }

    const steps = [
      { key: "awaiting_confirmation", ar: "الطلب اتسجل، مستني التأكيد على واتساب", en: "Order recorded, waiting for WhatsApp confirmation" },
      { key: "confirmed", ar: "اتأكد على واتساب", en: "Confirmed on WhatsApp" },
      { key: "preparing", ar: "بيتجهز", en: "Preparing" },
      { key: "shipped", ar: "اتشحن مع المندوب", en: "Handed to the courier" },
      { key: "delivered", ar: "اتسلم", en: "Delivered" },
    ];
    const GUARD = "dukkan:track-guard";
    const guard = () => {
      try {
        return JSON.parse(DK.store.get(GUARD) || '{"n":0,"ts":0}');
      } catch (e) {
        return { n: 0, ts: 0 };
      }
    };
    const bumpGuard = () => {
      const g = guard();
      const now = Date.now();
      const next = now - g.ts > 10 * 60 * 1000 ? { n: 1, ts: now } : { n: g.n + 1, ts: g.ts };
      try {
        DK.store.set(GUARD, JSON.stringify(next));
      } catch (e) {}
    };

    const SERVER_STEP = { pending: 0, confirmed: 1, shipped: 3, delivered: 4 };
    async function showFromServer(number, phone) {
      const host = $("#track-result");
      host.innerHTML = `<div class="notice"><span>${t("بنجيب حالة الطلب...", "Fetching the order status...")}</span></div>`;
      let res = null;
      try {
        res = await apiCall("/api/orders/track?number=" + encodeURIComponent(number) + "&phone=" + encodeURIComponent(phone));
      } catch (e) {}
      if (!res || !res.ok) {
        const unknown = res && res.status === 404;
        host.innerHTML = `<div class="notice notice--bad"><svg class="icon"><use href="#i-alert"></use></svg>
          <span>${unknown ? t("مفيش طلب بالرقم والموبايل ده. راجع الاتنين.", "No order matches that number and mobile. Check both.") : apiErrText(res)}</span></div>`;
        return;
      }
      const o = res.body;
      const ended = o.status === "cancelled" || o.status === "returned";
      const idx = SERVER_STEP[o.status] ?? 0;
      const label = { pending: steps[0], confirmed: steps[1], shipped: steps[3], delivered: steps[4],
        cancelled: { ar: "اتلغى", en: "Cancelled" }, returned: { ar: "اتسترجع", en: "Returned" } };
      const when = (ts) => new Date(ts).toLocaleString(DK.lang() === "en" ? "en-GB" : "ar-EG");
      host.innerHTML = `
        <div class="panel">
          <div class="row-between" style="margin-bottom:var(--sp-4)">
            <div><div class="small muted">${t("رقم الطلب", "Order number")}</div><b style="font-size:var(--step-2)">${esc(o.number)}</b></div>
            <div style="text-align:end"><div class="small muted">${t("الإجمالي", "Total")}</div><b style="font-size:var(--step-2)">${money(o.total)}</b></div>
          </div>
          ${ended ? `<div class="notice notice--bad"><span>${esc(DK.lang() === "en" ? label[o.status].en : label[o.status].ar)}</span></div>` : ""}
          <ul class="timeline">
            ${o.timeline.map((e, i) => `<li class="${ended || i < o.timeline.length - 1 ? "is-done" : "is-current"}">
              <span class="timeline__dot"></span>
              <b>${esc(DK.lang() === "en" ? (label[e.status] || steps[0]).en : (label[e.status] || steps[0]).ar)}</b>
              <span>${when(e.ts)}</span></li>`).join("")}
          </ul>
          <p class="small muted">${t("الحالة بتتحدث من السيرفر.", "Status is updated by the server.")}</p>
        </div>`;
    }

    function show(number) {
      const phone = ($("#tr-phone").value || "").replace(/[^0-9]/g, "");
      const host0 = $("#track-result");
      if (phone.length < 9) {
        host0.innerHTML = `<div class="notice notice--warn"><svg class="icon"><use href="#i-info"></use></svg>
          <span>${t("اكتب رقم الموبايل اللي طلبت بيه، عشان محدش يشوف طلبك غيرك.", "Enter the mobile number you ordered with, so only you can open your order.")}</span></div>`;
        return;
      }
      const g = guard();
      if (Date.now() - g.ts < 10 * 60 * 1000 && g.n >= 8) {
        host0.innerHTML = `<div class="notice notice--bad"><svg class="icon"><use href="#i-alert"></use></svg>
          <span>${t("محاولات كتير. استنى عشر دقايق أو كلمنا على واتساب.", "Too many attempts. Wait ten minutes or message us on WhatsApp.")}</span></div>`;
        return;
      }
      bumpGuard();
      if (API_BASE) return showFromServer(number, phone);
      const order = DK.orders.find(number, phone);
      const host = $("#track-result");
      if (!order) {
        host.innerHTML = `<div class="notice notice--bad"><svg class="icon"><use href="#i-alert"></use></svg>
          <span>${t("مفيش طلب بالرقم ده على المتصفح ده. لو أكدت الطلب على واتساب، تابع من المحادثة نفسها.", "No order with that number in this browser. If you confirmed on WhatsApp, follow it in that thread.")}</span></div>`;
        return;
      }
      const currentIndex = Math.max(0, steps.findIndex((s) => s.key === order.status));
      host.innerHTML = `
        <div class="panel">
          <div class="row-between" style="margin-bottom:var(--sp-4)">
            <div>
              <div class="small muted">${t("رقم الطلب", "Order number")}</div>
              <b style="font-size:var(--step-2)">${esc(order.number)}</b>
            </div>
            <div style="text-align:end">
              <div class="small muted">${t("الإجمالي", "Total")}</div>
              <b style="font-size:var(--step-2)">${money(order.total)}</b>
            </div>
          </div>
          <ul class="timeline">
            ${steps
              .map(
                (s, i) => `<li class="${i < currentIndex ? "is-done" : i === currentIndex ? "is-current" : ""}">
                <span class="timeline__dot"></span>
                <b>${esc(DK.lang() === "en" ? s.en : s.ar)}</b>
                <span>${i === 0 ? new Date(order.date).toLocaleString(DK.lang() === "en" ? "en-GB" : "ar-EG") : ""}</span>
              </li>`
              )
              .join("")}
          </ul>
          <hr />
          <div class="small muted">${t("العنوان", "Address")}</div>
          <div>${esc(order.name)} · ${esc(order.phone)} · ${esc(order.governorate)}، ${esc(order.city)} · ${esc(order.address)}</div>
          <div class="cluster" style="margin-top:var(--sp-4)">
            ${CFG.demo ? "" : `<a class="btn btn--ghost btn--sm" href="https://wa.me/${CFG.whatsapp.number}?text=${encodeURIComponent(t("استفسار عن الطلب ", "Question about order ") + order.number)}" target="_blank" rel="noopener">
              <svg class="icon"><use href="#i-whatsapp"></use></svg> ${t("اسأل عن الطلب", "Ask about the order")}
            </a>`}
          </div>
        </div>`;
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      show($("#tr-number").value.trim());
    });
    /* never auto-open an order from the URL: it needs the phone too */
    if (params.get("number") && params.get("phone")) {
      $("#tr-phone").value = params.get("phone");
      show(params.get("number"));
    }
  }

  /* ---------------- contact ---------------- */
  function renderContact() {
    const form = $("#contact-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#ct-name").value.trim();
      const phone = $("#ct-phone").value.trim();
      const msg = $("#ct-msg").value.trim();
      let bad = false;
      $$("[data-err]", form).forEach((n) => n.classList.remove("is-on"));
      if (name.length < 3) {
        $('[data-err="name"]', form)?.classList.add("is-on");
        bad = true;
      }
      if (!/^01[0-9]{9}$/.test(phone.replace(/\s|-/g, ""))) {
        $('[data-err="phone"]', form)?.classList.add("is-on");
        bad = true;
      }
      if (msg.length < 5) {
        $('[data-err="message"]', form)?.classList.add("is-on");
        bad = true;
      }
      if (bad) return;
      if (CFG.demo) {
        ui.toast(t("متجر تجريبي: الرسالة ماتبعتتش لحد", "Demo store: your message was not sent to anyone"), "warn");
        return;
      }
      const subject = $("#ct-subject").selectedOptions[0].textContent;
      const text = [t("رسالة من موقع " + CFG.brand.nameAr, "Message from the " + CFG.brand.nameEn + " site"), t("الموضوع: ", "Subject: ") + subject, "", msg, "", name + " · " + phone].join("\n");
      window.open("https://wa.me/" + CFG.whatsapp.number + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      ui.toast(t("فاتح واتساب", "Opening WhatsApp"));
    });
  }

  /* ---------------- 404 fallback ---------------- */
  function render404() {
    const host = $('[data-render="fallback"]');
    if (!host) return;
    const list = [...getCatalog()].sort((a, b) => b.reviews - a.reviews).slice(0, 4);
    host.innerHTML = list.map((p) => ui.productCard(p)).join("");
    window.DK.observeReveals();
  }

  /* ---------------- boot ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    const map = {
      cart: renderCart,
      checkout: renderCheckout,
      wishlist: renderWishlist,
      compare: renderCompare,
      account: renderAccount,
      track: renderTrack,
      contact: renderContact,
      404: render404,
    };
    const fn = map[PAGE];
    if (fn) fn();
    try {
      window.DK.applyLang(window.DK.lang());
    } catch (e) {}
    document.addEventListener("langchange", () => {
      if (fn) fn();
    });
  });
})();
