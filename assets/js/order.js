/* ==========================================================================
   Order confirmation page (S7)
   Order number, status timeline, payment instructions, delivery window,
   WhatsApp confirmation step, tracking link.
   ========================================================================== */
(function () {
  "use strict";
  const DK = window.DK;
  const { $, esc, t, CFG, orders, money } = DK;
  if (document.body.dataset.page !== "order") return;

  const STEPS = [
    { id: "placed", ar: "اتسجل", en: "Placed" },
    { id: "awaiting_confirmation", ar: "مستني تأكيد واتساب", en: "Awaiting WhatsApp confirmation" },
    { id: "confirmed", ar: "اتأكد", en: "Confirmed" },
    { id: "preparing", ar: "بيتجهز", en: "Preparing" },
    { id: "shipped", ar: "اتشحن", en: "Shipped" },
    { id: "delivered", ar: "اتسلم", en: "Delivered" },
  ];

  const host = $("#order-confirm");
  if (!host) return;

  const qs = new URLSearchParams(location.search);
  const number = qs.get("number");
  const order = number ? orders.own(number) || orders.find(number, qs.get("phone")) : null;

  if (!order) {
    host.innerHTML = `<div class="empty" style="max-width:60ch;margin-inline:auto">
      <div class="empty__art"><svg class="icon"><use href="#i-box"></use></svg></div>
      <h2 style="margin:0">${t("مفيش طلب بالرقم ده في المتصفح", "No order with that number in this browser")}</h2>
      <p class="muted">${t(
        "الطلبات بتتحفظ في المتصفح اللي اتعملت منه. لو الطلب اتعمل من موبايل تاني، ابحث عنه برقم الطلب ورقم الموبايل.",
        "Orders are stored in the browser they were placed from. If it was placed elsewhere, look it up by order number and phone."
      )}</p>
      <a class="btn" href="track.html">${t("تتبع طلب", "Track an order")}</a>
    </div>`;
    return;
  }

  const idx = Math.max(0, STEPS.findIndex((s) => s.id === (order.status || "placed")));
  const pay = order.payment || { method: "cod", state: "pending_cod" };
  const zone = order.zone || null;
  const waText = encodeURIComponent(
    t("تأكيد الطلب رقم ", "Confirming order ") + order.number + t("\nالاسم: ", "\nName: ") + order.name
  );
  const waUrl = "https://wa.me/" + CFG.whatsapp.number + "?text=" + waText;

  const payBlock =
    pay.method === "cod"
      ? `<div class="cluster" style="gap:var(--sp-2)"><span class="badge badge--brand">${t("الدفع عند الاستلام", "Cash on delivery")}</span>
         <span class="muted">${t("تدفع ", "Pay ")}<b>${money(order.total)}</b>${t(" للمندوب لما الطلب يوصل.", " to the courier when it arrives.")}</span></div>
         <p class="small muted" style="margin:0">${t(
           "مفيش أي مبلغ بيتخصم قبل التسليم. لو رفضت الشحنة، مفيش رسوم عليك.",
           "Nothing is charged before delivery. If you refuse the shipment, there is no fee."
         )}</p>`
      : pay.method === "wallet"
      ? `<div class="cluster" style="gap:var(--sp-2)"><span class="badge badge--brand">${t("محفظة إلكترونية", "Mobile wallet")}</span>
         <span class="muted">${t("هنبعتلك رقم المحفظة على واتساب بعد التأكيد، والمبلغ ", "We send the wallet number on WhatsApp after confirmation. Amount: ")}<b>${money(
           order.total
         )}</b></span></div>
         <p class="small muted" style="margin:0">${t(
           "الطلب بيتحجز لحد ما التحويل يوصل، ولو مفيش تحويل خلال 24 ساعة بيترجع للمخزون.",
           "The order is held until the transfer arrives; if nothing arrives within 24 hours the stock is released."
         )}</p>`
      : `<div class="cluster" style="gap:var(--sp-2)"><span class="badge">${t("عرض سعر", "Quote")}</span>
         <span class="muted">${t("هنبعتلك عرض السعر على واتساب قبل أي دفع.", "We send the quote on WhatsApp before any payment.")}</span></div>`;

  host.innerHTML = `
  <div class="stack" style="max-width:900px;margin-inline:auto">
    <div class="panel stack" style="gap:var(--sp-3)">
      <div class="cluster" style="justify-content:space-between;align-items:flex-start;gap:var(--sp-3)">
        <div>
          <div class="small muted">${t("رقم الطلب", "Order number")}</div>
          <div style="font-family:var(--font-mono);font-size:var(--step-2);font-weight:700">${esc(order.number)}</div>
          <div class="small muted">${esc(new Date(order.date).toLocaleString(DK.lang() === "en" ? "en-GB" : "ar-EG"))}</div>
        </div>
        <span class="badge badge--brand" style="font-size:var(--step-0);padding:.5em 1em">${t(
          STEPS[idx].ar,
          STEPS[idx].en
        )}</span>
      </div>

      <ol class="stack" style="list-style:none;padding:0;margin:0;gap:var(--sp-2)">
        ${STEPS.map(
          (s, i) => `<li class="cluster" style="gap:var(--sp-2);opacity:${i <= idx ? 1 : 0.45}">
            <span class="badge ${i <= idx ? "badge--brand" : ""}" style="min-width:2em;justify-content:center">${i + 1}</span>
            <span>${t(s.ar, s.en)}</span>
            ${i === idx ? `<span class="small muted">${t("دلوقتي", "now")}</span>` : ""}
          </li>`
        ).join("")}
      </ol>

${
        CFG.demo
          ? `<div class="notice notice--warn">
        <svg class="icon"><use href="#i-info"></use></svg>
        <div><b>${t("طلب تجريبي", "Demo order")}</b>
        <p class="small" style="margin:.35em 0 0">${t("ده متجر تجريبي: الطلب ده مش هيتأكد ومش هيتشحن ومحدش هيتواصل معاك بخصوصه.", "This is a demo store: this order will not be confirmed or shipped, and nobody will contact you about it.")}</p></div>
      </div>`
          : idx <= 1
          ? `      <div class="notice notice--warn">
        <svg class="icon"><use href="#i-info"></use></svg>
        <div>
          <b>${t("خطوة واحدة فاضلة: أكد على واتساب", "One step left: confirm on WhatsApp")}</b>
          <p class="small" style="margin:.35em 0 0">${t(
            "الطلب مش بيتشحن قبل التأكيد. دوس الزرار، الرسالة جاهزة، وابعت.",
            "The order is not shipped before you confirm. Press the button, the message is ready, send it."
          )}</p>
        </div>
      </div>

      <div class="cluster">
        <a class="btn" href="${esc(waUrl)}" target="_blank" rel="noopener">
          <svg class="icon"><use href="#i-whatsapp"></use></svg>
          ${t("أكد الطلب على واتساب", "Confirm on WhatsApp")}
        </a>
        <a class="btn btn--ghost" href="track.html?number=${encodeURIComponent(order.number)}">
          <svg class="icon"><use href="#i-box"></use></svg>
          ${t("تتبع الطلب", "Track order")}
        </a>
      </div>`
          : `<div class="notice notice--info">
        <svg class="icon"><use href="#i-check"></use></svg>
        <div><b>${t("الطلب اتأكد واتشحن خلاص", "This order is confirmed")}</b>
        <p class="small" style="margin:.35em 0 0">${t(
          "مفيش حاجة مطلوبة منك. أي تحديث بيوصلك على واتساب.",
          "Nothing is needed from you. Every update reaches you on WhatsApp."
        )}</p></div>
      </div>`}
    </div>

    <div class="panel stack">
      <h2 style="margin:0;font-size:var(--step-1)">${t("الدفع", "Payment")}</h2>
      ${payBlock}
    </div>

    <div class="panel stack">
      <h2 style="margin:0;font-size:var(--step-1)">${t("التوصيل", "Delivery")}</h2>
      <p style="margin:0">${esc(order.name)} · <span dir="ltr">${esc(order.phone)}</span></p>
      <p class="muted" style="margin:0">${esc(order.governorate)} · ${esc(order.city)} · ${esc(order.address)}</p>
      ${
        zone
          ? `<p style="margin:0"><b>${t("المدة المتوقعة: ", "Expected: ")}</b>${esc(
              DK.lang() === "en" ? zone.daysEn : zone.daysAr
            )} ${t("لـ", "to")} ${esc(zone.en || zone.ar)}</p>`
          : ""
      }
      ${order.notes ? `<p class="small muted" style="margin:0">${t("ملاحظات: ", "Notes: ")}${esc(order.notes)}</p>` : ""}
      ${
        order.tracking && (CFG.tracking || {}).urlTemplate
          ? `<a class="btn btn--ghost" style="justify-self:start" href="${esc(
              CFG.tracking.urlTemplate.replace("{tracking}", encodeURIComponent(order.tracking))
            )}" target="_blank" rel="noopener">
               <svg class="icon"><use href="#i-box"></use></svg>
               ${t("تتبع الشحنة مع " + ((CFG.tracking || {}).courier || ""), "Track with " + ((CFG.tracking || {}).courier || ""))}
             </a>`
          : `<p class="small muted" style="margin:0">${esc(
              DK.lang() === "en" ? (CFG.tracking || {}).helpEn || "" : (CFG.tracking || {}).helpAr || ""
            )}</p>`
      }
    </div>

    <div class="panel stack">
      <h2 style="margin:0;font-size:var(--step-1)">${t("الطلب", "Items")}</h2>
      <ul class="stack" style="list-style:none;padding:0;margin:0;gap:var(--sp-2)">
        ${(order.items || [])
          .map(
            (i) => `<li class="cluster" style="justify-content:space-between">
              <span>${esc(i.name)} × ${i.qty}</span>
              <b>${money(i.price * i.qty)}</b>
            </li>`
          )
          .join("")}
      </ul>
      <hr style="border:0;border-top:1px solid var(--line);margin:var(--sp-2) 0" />
      <div class="cluster" style="justify-content:space-between"><span>${t("الإجمالي الفرعي", "Subtotal")}</span><b>${money(
        order.subtotal
      )}</b></div>
      <div class="cluster" style="justify-content:space-between"><span>${t("الشحن", "Shipping")}</span><b>${
        order.shipping ? money(order.shipping) : t("مجاني", "Free")
      }</b></div>
      <div class="cluster" style="justify-content:space-between"><span><b>${t("الإجمالي", "Total")}</b></span><b style="font-size:var(--step-1)">${money(
        order.total
      )}</b></div>
      <p class="small muted" style="margin:0">${t("الأسعار شاملة الضريبة.", "Prices include tax.")}</p>
    </div>
  </div>`;
})();
