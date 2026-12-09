/* ==========================================================================
   Printable quote (spec: print-ready quote path)
   Builds a quotation from the current cart with the merchant's own header,
   a quote number, dates and totals. Print styles hide the shop chrome, so
   "Print / save as PDF" produces a clean one-page document.
   ========================================================================== */
(function () {
  "use strict";
  const DK = window.DK;
  const { $, esc, t, CFG, cart, money, productById, pName } = DK;
  if (document.body.dataset.page !== "quote") return;

  const host = $("#quote-root");
  if (!host) return;

  const rnd = new Uint8Array(3);
  if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(rnd);
  const quoteNo = "Q-" + Array.from(rnd).map((b) => b.toString(36).padStart(2, "0")).join("").slice(0, 5).toUpperCase();
  const today = new Date();
  const valid = new Date(today.getTime() + 7 * 86400000);
  const fmtDate = (d) => d.toLocaleDateString(DK.lang() === "en" ? "en-GB" : "ar-EG", { year: "numeric", month: "long", day: "numeric" });

  const lines = cart.items().map((it) => {
    const p = productById(it.id) || { name: it.id, price: 0 };
    return { name: pName(p), qty: it.qty, price: p.price, line: p.price * it.qty };
  });
  const subtotal = lines.reduce((s, l) => s + l.line, 0);

  if (!lines.length) {
    host.innerHTML = `<div class="empty" style="padding:var(--sp-5) 0">
      <div class="empty__art"><svg class="icon"><use href="#i-file"></use></svg></div>
      <h2 style="margin:0">${t("السلة فاضية، مفيش حاجة نعملها عرض سعر", "Your cart is empty, there is nothing to quote")}</h2>
      <a class="btn no-print" href="search.html">${t("شوف المنتجات", "Browse products")}</a>
    </div>`;
    return;
  }

  const brand = DK.lang() === "en" ? CFG.brand.nameEn : CFG.brand.nameAr;
  const waText = encodeURIComponent(
    [t("عرض سعر ", "Quote ") + quoteNo, "", ...lines.map((l) => `• ${l.name} × ${l.qty} = ${money(l.line)}`), "", t("الإجمالي: ", "Total: ") + money(subtotal)].join("\n")
  );

  host.innerHTML = `
    <div class="quote">
      <header class="quote__head">
        <div>
          <div class="quote__brand">${esc(brand)}</div>
          <div class="small muted">${esc(CFG.contact.email || "")} · <span dir="ltr">${esc(CFG.whatsapp.display || "")}</span></div>
          <div class="small muted">${esc(DK.lang() === "en" ? CFG.contact.addressEn || "" : CFG.contact.addressAr || "")}</div>
        </div>
        <div class="quote__meta">
          <div><span class="small muted">${t("رقم العرض", "Quote no.")}</span><b>${esc(quoteNo)}</b></div>
          <div><span class="small muted">${t("التاريخ", "Date")}</span><b>${esc(fmtDate(today))}</b></div>
          <div><span class="small muted">${t("صالح لحد", "Valid until")}</span><b>${esc(fmtDate(valid))}</b></div>
        </div>
      </header>

      <table class="quote__table">
        <thead>
          <tr>
            <th>${t("المنتج", "Item")}</th>
            <th>${t("الكمية", "Qty")}</th>
            <th>${t("السعر", "Price")}</th>
            <th>${t("الإجمالي", "Total")}</th>
          </tr>
        </thead>
        <tbody>
          ${lines
            .map(
              (l) => `<tr>
                <td>${esc(l.name)}</td>
                <td>${l.qty}</td>
                <td>${money(l.price)}</td>
                <td>${money(l.line)}</td>
              </tr>`
            )
            .join("")}
        </tbody>
        <tfoot>
          <tr>
            <td colspan="3"><b>${t("الإجمالي قبل الشحن", "Subtotal before delivery")}</b></td>
            <td><b>${money(subtotal)}</b></td>
          </tr>
        </tfoot>
      </table>

      <p class="small muted quote__note">${t(
        "الأسعار استرشادية وبتتأكد على واتساب قبل الشحن، ومصاريف التوصيل بتتحسب حسب المحافظة. العرض صالح سبعة أيام من التاريخ اللي فوق.",
        "Prices are indicative and confirmed on WhatsApp before shipping. Delivery is charged by governorate. This quote is valid for seven days from the date above."
      )}</p>
      <p class="small muted quote__note">${t("للتأكيد أو أي تعديل: ", "To confirm or change anything: ")}<span dir="ltr">${esc(CFG.whatsapp.display || "")}</span></p>
    </div>`;

  const wa = $("[data-quote-wa]");
  if (wa) {
    if (CFG.demo) wa.hidden = true;
    else wa.href = "https://wa.me/" + CFG.whatsapp.number + "?text=" + waText;
  }
  $("[data-quote-print]")?.addEventListener("click", () => window.print());
})();
