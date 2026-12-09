/* ==========================================================================
   Merchant dashboard, static demo build.
   Runs on sample data kept in this browser (localStorage). No server, no login.
   The hosted version serves the same screens from the Node API (see /server).
   ========================================================================== */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", () => {
    const DK = window.DK;
    const root = document.getElementById("dash");
    if (!DK || !root || document.body.dataset.page !== "dashboard") return;
    const { esc, t, money, ui, CFG } = DK;
    const KEY = "dash:v1:" + String((CFG.brand && CFG.brand.nameEn) || "shop").toLowerCase().replace(/[^a-z0-9]+/g, "-");

    const NEXT = { pending: ["confirmed", "cancelled"], confirmed: ["shipped", "cancelled"], shipped: ["delivered", "returned"], delivered: ["returned"], cancelled: [], returned: [] };
    const LBL = {
      pending: ["جديد", "New"], confirmed: ["اتأكد", "Confirmed"], shipped: ["اتشحن", "Shipped"],
      delivered: ["اتسلم", "Delivered"], cancelled: ["اتلغى", "Cancelled"], returned: ["مرتجع", "Returned"],
    };
    const ACT = { confirmed: ["أكّد", "Confirm"], shipped: ["شحن", "Ship"], delivered: ["تم التسليم", "Mark delivered"], cancelled: ["إلغاء", "Cancel"], returned: ["تسجيل مرتجع", "Register return"] };
    const RESTOCK = new Set(["cancelled", "returned"]);
    const lbl = (s) => t(LBL[s][0], LBL[s][1]);

    let catalog = DK.getCatalog ? DK.getCatalog() : [];
    if (catalog && catalog.products) catalog = catalog.products;
    catalog = Array.isArray(catalog) ? catalog : [];
    const byId = new Map(catalog.map((p) => [p.id, p]));
    const pname = (id) => (byId.get(id) ? DK.pName(byId.get(id)) : id);

    /* ---------- demo data ---------- */
    function seeded() {
      let s = 20261209;
      const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
      const names = ["أحمد سامي", "منى عادل", "محمود حسن", "سارة إبراهيم", "كريم فتحي", "نور الدين", "هبة مصطفى", "يوسف علاء", "ريم خالد", "عمر طارق", "دعاء ماهر", "إسلام رشدي"];
      const govs = [].concat(...(CFG.deliveryZones || []).map((z) => z.governorates || []));
      const gl = govs.length ? govs : ["القاهرة", "الجيزة", "الإسكندرية", "الدقهلية"];
      const stock = {}, prices = {}, moves = [];
      catalog.forEach((p) => { stock[p.id] = Number(p.stock) || 0; prices[p.id] = p.price; });
      const dist = ["pending", "pending", "pending", "confirmed", "confirmed", "shipped", "shipped", "delivered", "delivered", "delivered", "delivered", "delivered", "delivered", "cancelled", "returned", "delivered"];
      const orders = [];
      const now = Date.now();
      dist.forEach((status, i) => {
        const n = 1 + Math.floor(rnd() * 3), items = [];
        for (let k = 0; k < n && catalog.length; k++) {
          const p = catalog[Math.floor(rnd() * catalog.length)];
          if (items.some((x) => x.id === p.id)) continue;
          items.push({ id: p.id, qty: 1 + Math.floor(rnd() * 2), price: p.price });
        }
        const subtotal = items.reduce((a, x) => a + x.price * x.qty, 0);
        const shipping = subtotal >= (CFG.money.freeShippingOver || 1500) ? 0 : CFG.money.shippingFlat || 60;
        const ageH = Math.floor((dist.length - i) * (300 / dist.length) * (0.6 + rnd() * 0.8));
        const date = now - ageH * 3600e3;
        const path = { pending: ["pending"], confirmed: ["pending", "confirmed"], shipped: ["pending", "confirmed", "shipped"], delivered: ["pending", "confirmed", "shipped", "delivered"], cancelled: ["pending", "cancelled"], returned: ["pending", "confirmed", "shipped", "delivered", "returned"] }[status];
        orders.push({
          number: "DK-" + (4100 + i * 7),
          date, name: names[i % names.length], phone: "01" + ["0", "1", "2", "5"][i % 4] + "xxxxx" + String(10 + i * 3).padStart(3, "0").slice(-3),
          governorate: gl[Math.floor(rnd() * gl.length)], items, subtotal, shipping, total: subtotal + shipping,
          payment: i % 3 === 0 ? "wallet" : "cod", status,
          timeline: path.map((st, k) => ({ status: st, ts: date + k * 5 * 3600e3 })),
        });
      });
      orders.sort((a, b) => b.date - a.date);
      return { v: 1, orders, stock, prices, moves };
    }
    let S;
    try { S = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { S = null; }
    if (!S || S.v !== 1) S = seeded();
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
    save();

    /* ---------- logic ---------- */
    const live = (o) => o.status !== "cancelled" && o.status !== "returned";
    const fmtDate = (ts) => new Date(ts).toLocaleDateString(DK.lang() === "en" ? "en-GB" : "ar-EG", { day: "numeric", month: "short" });
    const fmtTime = (ts) => new Date(ts).toLocaleString(DK.lang() === "en" ? "en-GB" : "ar-EG", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    function setStatus(number, next) {
      const o = S.orders.find((x) => x.number === number);
      if (!o || !NEXT[o.status].includes(next)) return;
      o.status = next;
      o.timeline.push({ status: next, ts: Date.now() });
      if (RESTOCK.has(next)) o.items.forEach((i) => { S.stock[i.id] = (S.stock[i.id] || 0) + i.qty; S.moves.unshift({ ts: Date.now(), id: i.id, delta: i.qty, reason: next }); });
      save();
      ui.toast(t("اتحدثت حالة الطلب " + number, "Order " + number + " updated"));
    }
    function adjust(id, delta, reason) {
      const cur = S.stock[id] || 0;
      if (!Number.isInteger(delta) || delta === 0) return ui.toast(t("اكتب رقم صحيح مش صفر", "Enter a whole number, not zero"), "warn");
      if (cur + delta < 0) return ui.toast(t("المخزون مايقدرش ينزل تحت الصفر", "Stock cannot go below zero"), "warn");
      S.stock[id] = cur + delta;
      S.moves.unshift({ ts: Date.now(), id, delta, reason });
      save();
    }
    const dayKey = (ts) => new Date(ts).toISOString().slice(0, 10);
    function download(name, text, type) {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(["\ufeff" + text], { type }));
      a.download = name; document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    }
    const csvCell = (v) => { let s = String(v); if (/^[=+\-@]/.test(s)) s = "'" + s; return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };

    /* ---------- views ---------- */
    let tab = "overview", filter = "all", q = "";
    const TABS = [["overview", "نظرة عامة", "Overview"], ["orders", "الطلبات", "Orders"], ["stock", "المخزون", "Stock"], ["catalogue", "الكتالوج", "Catalogue"], ["returns", "المرتجعات", "Returns"], ["reports", "التقارير", "Reports"]];
    const badge = (s) => `<span class="st st--${s}">${esc(lbl(s))}</span>`;

    function vOverview() {
      const liveO = S.orders.filter(live);
      const revenue = liveO.reduce((a, o) => a + o.total, 0);
      const low = catalog.filter((p) => (S.stock[p.id] || 0) <= 3);
      const days = [];
      for (let i = 6; i >= 0; i--) days.push(dayKey(Date.now() - i * 864e5));
      const perDay = days.map((d) => liveO.filter((o) => dayKey(o.date) === d).reduce((a, o) => a + o.total, 0));
      const max = Math.max(1, ...perDay);
      const chartAlt = t(
        "مبيعات آخر 7 أيام: " + perDay.map((v, i) => new Date(days[i] + "T12:00:00Z").getDate() + " " + money(v)).join("، "),
        "Revenue for the last 7 days: " + perDay.map((v, i) => new Date(days[i] + "T12:00:00Z").getDate() + " " + money(v)).join(", ")
      );
      const counts = Object.keys(LBL).map((s) => [s, S.orders.filter((o) => o.status === s).length]);
      return `
      <div class="kpis">
        <div class="kpi"><b>${S.orders.length}</b><span>${t("إجمالي الطلبات", "Orders")}</span></div>
        <div class="kpi"><b>${money(revenue)}</b><span>${t("المبيعات (من غير الملغي والمرتجع)", "Revenue (excl. cancelled and returned)")}</span></div>
        <div class="kpi"><b>${S.orders.filter((o) => o.status === "pending").length}</b><span>${t("طلبات جديدة مستنية", "New orders waiting")}</span></div>
        <div class="kpi ${low.length ? "kpi--warn" : ""}"><b>${low.length}</b><span>${t("منتجات مخزونها 3 أو أقل", "Products with stock 3 or less")}</span></div>
        <div class="kpi"><b>${liveO.length ? money(Math.round(revenue / liveO.length)) : "-"}</b><span>${t("متوسط الطلب", "Average order")}</span></div>
      </div>
      <div class="dash__grid">
        <div class="panel"><h2>${t("مبيعات آخر 7 أيام", "Revenue, last 7 days")}</h2>
          <div class="bars" role="img" aria-label="${esc(chartAlt)}">
            ${perDay.map((v, i) => `<div class="bar"><span class="bar__v">${v ? Math.round(v / 1000) + "k" : "0"}</span><i style="height:${Math.max(v > 0 ? 4 : 2, Math.round((v / max) * 108))}px"></i><span class="bar__d">${new Date(days[i] + "T12:00:00Z").getDate()}</span></div>`).join("")}
          </div>
          <p class="small muted" style="margin:var(--sp-2) 0 0">${t("آخر 7 أيام · بالألف جنيه", "Last 7 days · thousands of EGP")}</p></div>
        <div class="panel"><h2>${t("الطلبات حسب الحالة", "Orders by status")}</h2>
          <div class="ord__act">${counts.map(([s, n]) => `<button class="chip" type="button" data-go-orders="${s}">${esc(lbl(s))}: ${n}</button>`).join("")}</div>
          <h2 style="margin-top:var(--sp-4)">${t("محتاج مخزون", "Needs restocking")}</h2>
          ${low.length ? `<ul class="needs">${low.map((p) => `<li>${esc(DK.pName(p))}: <b class="low">${S.stock[p.id] || 0}</b></li>`).join("")}</ul>` : `<p class="empty-line">${t("كل المنتجات مخزونها كويس", "All products are well stocked")}</p>`}
        </div>
      </div>`;
    }

    function orderCard(o) {
      const acts = NEXT[o.status].map((n) => `<button class="btn btn--sm ${n === "cancelled" || n === "returned" ? "btn--ghost" : ""}" type="button" data-set="${esc(o.number)}" data-to="${n}">${esc(t(ACT[n][0], ACT[n][1]))}</button>`).join("");
      return `<article class="ord">
        <div class="ord__top"><b>${esc(o.number)}</b>${badge(o.status)}<b class="num">${money(o.total)}</b></div>
        <div class="ord__meta">${esc(o.name)} · ${esc(o.governorate)} · ${fmtTime(o.date)} · ${o.payment === "cod" ? t("عند الاستلام", "COD") : t("محفظة / إنستا باي", "Wallet / InstaPay")}</div>
        <details><summary>${t("المنتجات والتاريخ", "Items and history")}</summary>
          <ul>${o.items.map((i) => `<li>${esc(pname(i.id))} × ${i.qty} = ${money(i.price * i.qty)}</li>`).join("")}<li>${t("الشحن", "Shipping")}: ${o.shipping ? money(o.shipping) : t("مجاني", "Free")}</li></ul>
          <ul>${o.timeline.map((e) => `<li>${esc(lbl(e.status))} · ${fmtTime(e.ts)}</li>`).join("")}</ul>
        </details>
        ${acts ? `<div class="ord__act">${acts}</div>` : ""}</article>`;
    }
    function vOrders() {
      const list = S.orders.filter((o) => (filter === "all" || o.status === filter) && (!q || (o.number + " " + o.name + " " + o.governorate).toLowerCase().includes(q.toLowerCase())));
      return `<div class="dash__bar">
          <input class="input grow" type="search" id="d-q" value="${esc(q)}" placeholder="${esc(t("ابحث برقم الطلب أو الاسم أو المحافظة", "Search by number, name or governorate"))}" aria-label="${esc(t("بحث في الطلبات", "Search orders"))}" />
          <button class="chip" type="button" data-filter="all" aria-pressed="${filter === "all"}">${t("الكل", "All")}</button>
          ${Object.keys(LBL).map((s) => `<button class="chip" type="button" data-filter="${s}" aria-pressed="${filter === s}">${esc(lbl(s))}</button>`).join("")}
        </div>
        <div style="display:grid;gap:var(--sp-3)">${list.length ? list.map(orderCard).join("") : `<p class="empty-line">${t("مفيش طلبات بالفلتر ده", "No orders match this filter")}</p>`}</div>`;
    }
    function vStock() {
      return `<div class="dtable-wrap"><table class="dtable"><thead><tr><th>${t("المنتج", "Product")}</th><th>${t("المخزون", "Stock")}</th><th>${t("تعديل", "Adjust")}</th></tr></thead><tbody>
        ${catalog.map((p) => { const n = S.stock[p.id] || 0; return `<tr><td>${esc(DK.pName(p))}</td><td class="num ${n <= 3 ? "low" : ""}">${n}${n <= 3 ? " · " + t("قليل", "low") : ""}</td>
          <td><div class="ord__act"><input class="input" type="number" step="1" value="1" data-qty="${esc(p.id)}" aria-label="${esc(t("الكمية", "Quantity"))}" />
          <button class="btn btn--sm" type="button" data-adj="${esc(p.id)}" data-sign="1">+ ${t("وارد", "Receive")}</button>
          <button class="btn btn--sm btn--ghost" type="button" data-adj="${esc(p.id)}" data-sign="-1">− ${t("تسوية", "Remove")}</button></div></td></tr>`; }).join("")}</tbody></table></div>
        <div class="panel"><h2>${t("آخر حركات المخزون", "Recent stock movements")}</h2>
        ${S.moves.length ? `<ul class="needs">${S.moves.slice(0, 10).map((m) => `<li>${fmtTime(m.ts)} · ${esc(pname(m.id))} · <b>${m.delta > 0 ? "+" : ""}${m.delta}</b> · ${esc(m.reason)}</li>`).join("")}</ul>` : `<p class="empty-line">${t("لسه مفيش حركات", "No movements yet")}</p>`}</div>`;
    }
    function vCatalogue() {
      return `<div class="notice"><svg class="icon"><use href="#i-info"></use></svg><span>${t("التعديل هنا بيغير أرقام اللوحة دي بس. الكتالوج اللي بيظهر في المتجر بيتغير من صفحة الاستيراد.", "Edits here change this dashboard only. The catalogue shown in the shop changes through the import page.")}</span></div>
        <div class="ord__act"><a class="btn btn--sm" href="admin.html">${t("استيراد CSV / JSON", "Import CSV / JSON")}</a>
        <button class="btn btn--sm btn--ghost" type="button" id="d-export-cat">${t("تصدير الكتالوج CSV", "Export catalogue CSV")}</button></div>
        <div class="dtable-wrap"><table class="dtable"><thead><tr><th>${t("المنتج", "Product")}</th><th>${t("القسم", "Category")}</th><th>${t("السعر", "Price")}</th><th></th></tr></thead><tbody>
        ${catalog.map((p) => `<tr><td>${esc(DK.pName(p))}</td><td>${esc(DK.catName ? DK.catName(p.category) : p.category)}</td>
          <td><input class="input" type="number" min="1" step="1" value="${S.prices[p.id]}" data-price="${esc(p.id)}" aria-label="${esc(t("السعر", "Price"))}" /></td>
          <td><button class="btn btn--sm btn--ghost" type="button" data-save-price="${esc(p.id)}">${t("حفظ", "Save")}</button></td></tr>`).join("")}</tbody></table></div>`;
    }
    function vReturns() {
      const can = S.orders.filter((o) => o.status === "delivered" || o.status === "shipped");
      const done = S.orders.filter((o) => o.status === "returned");
      return `<div class="dash__grid"><div class="panel"><h2>${t("ينفع يتسجل له مرتجع", "Can be returned")}</h2><div style="display:grid;gap:var(--sp-3)">${can.length ? can.map(orderCard).join("") : `<p class="empty-line">${t("مفيش", "None")}</p>`}</div></div>
        <div class="panel"><h2>${t("المرتجعات", "Returned orders")} (${done.length})</h2><div style="display:grid;gap:var(--sp-3)">${done.length ? done.map(orderCard).join("") : `<p class="empty-line">${t("مفيش مرتجعات", "No returns")}</p>`}</div>
        <p class="small muted">${t("تسجيل المرتجع بيرجّع الكمية للمخزون تلقائياً.", "Registering a return puts the units back in stock automatically.")}</p></div></div>`;
    }
    function vReports() {
      const liveO = S.orders.filter(live);
      const by = (fn) => { const m = new Map(); liveO.forEach((o) => fn(o).forEach(([k, v]) => m.set(k, (m.get(k) || 0) + v))); return [...m].sort((a, b) => b[1] - a[1]); };
      const prod = by((o) => o.items.map((i) => [i.id, i.qty])).slice(0, 6);
      const gov = by((o) => [[o.governorate, o.total]]).slice(0, 6);
      const pay = by((o) => [[o.payment, 1]]);
      return `<div class="ord__act"><button class="btn btn--sm" type="button" id="d-export-orders">${t("تصدير الطلبات CSV", "Export orders CSV")}</button></div>
        <div class="dash__grid">
          <div class="panel"><h2>${t("الأكثر مبيعاً (قطع)", "Top products (units)")}</h2><ul class="needs">${prod.map(([id, n]) => `<li>${esc(pname(id))}: <b>${n}</b></li>`).join("")}</ul></div>
          <div class="panel"><h2>${t("المبيعات حسب المحافظة", "Revenue by governorate")}</h2><ul class="needs">${gov.map(([g, v]) => `<li>${esc(g)}: <b>${money(v)}</b></li>`).join("")}</ul></div>
          <div class="panel"><h2>${t("طرق الدفع", "Payment mix")}</h2><ul class="needs">${pay.map(([k, n]) => `<li>${k === "cod" ? t("عند الاستلام", "Cash on delivery") : t("محفظة / إنستا باي", "Wallet / InstaPay")}: <b>${n}</b></li>`).join("")}</ul></div>
          <div class="panel"><h2>${t("محتاج السيرفر", "Needs the server")}</h2><ul class="needs">
            <li>${t("تسجيل دخول الأدمن والتحقق بخطوتين", "Admin sign-in and 2FA")}</li><li>${t("طلبات العملاء الحقيقية", "Real customer orders")}</li>
            <li>${t("ربط شركات الشحن", "Courier integrations")}</li><li>${t("إشعارات واتساب وSMS وإيميل", "WhatsApp, SMS and email notifications")}</li></ul></div>
        </div>`;
    }

    function render() {
      const body = { overview: vOverview, orders: vOrders, stock: vStock, catalogue: vCatalogue, returns: vReturns, reports: vReports }[tab]();
      root.innerHTML = `<div class="dash__tabs" role="group" aria-label="${esc(t("أقسام اللوحة", "Dashboard sections"))}">${TABS.map(([k, ar, en]) => `<button class="chip" type="button" data-tab="${k}" aria-pressed="${tab === k}">${esc(t(ar, en))}</button>`).join("")}
        <button class="chip" type="button" id="d-reset">${t("إعادة ضبط البيانات التجريبية", "Reset demo data")}</button></div>${body}`;
    }

    root.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.tab) { tab = b.dataset.tab; render(); return; }
      if (b.dataset.goOrders) { tab = "orders"; filter = b.dataset.goOrders; render(); return; }
      if (b.dataset.filter) { filter = b.dataset.filter; render(); return; }
      if (b.dataset.set) { setStatus(b.dataset.set, b.dataset.to); render(); return; }
      if (b.dataset.adj) {
        const inp = root.querySelector(`[data-qty="${CSS.escape(b.dataset.adj)}"]`);
        adjust(b.dataset.adj, Number(b.dataset.sign) * Math.abs(parseInt(inp.value, 10) || 0), b.dataset.sign === "1" ? "received" : "adjustment");
        render(); return;
      }
      if (b.dataset.savePrice) {
        const v = Number(root.querySelector(`[data-price="${CSS.escape(b.dataset.savePrice)}"]`).value);
        if (!Number.isFinite(v) || v <= 0) return ui.toast(t("السعر لازم يكون أكبر من صفر", "Price must be above zero"), "warn");
        S.prices[b.dataset.savePrice] = Math.round(v); save(); ui.toast(t("اتحفظ السعر", "Price saved")); return;
      }
      if (b.id === "d-reset") { S = seeded(); save(); render(); ui.toast(t("رجعنا البيانات التجريبية", "Demo data restored")); return; }
      if (b.id === "d-export-orders") {
        const rows = [["number", "date", "name", "governorate", "payment", "status", "total"], ...S.orders.map((o) => [o.number, new Date(o.date).toISOString(), o.name, o.governorate, o.payment, o.status, o.total])];
        download("orders-demo.csv", rows.map((r) => r.map(csvCell).join(",")).join("\n"), "text/csv;charset=utf-8");
      }
      if (b.id === "d-export-cat") {
        const rows = [["id", "name", "category", "price", "stock"], ...catalog.map((p) => [p.id, p.name, p.category, S.prices[p.id], S.stock[p.id]])];
        download("catalogue-demo.csv", rows.map((r) => r.map(csvCell).join(",")).join("\n"), "text/csv;charset=utf-8");
      }
    });
    root.addEventListener("input", (e) => {
      if (e.target.id === "d-q") { q = e.target.value; const pos = e.target.selectionStart; render(); const n = root.querySelector("#d-q"); n.focus(); n.setSelectionRange(pos, pos); }
    });
    document.addEventListener("langchange", render);
    render();
  });
})();
