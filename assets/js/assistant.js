/* ==========================================================================
   دكان — Assistant: rules engine over the catalog + speech in/out
   ---------------------------------------------------------------------------
   What is real: intent + entity matching on the live catalog, prices, stock,
   alternatives, shipping and returns answers, speech recognition (Web Speech
   API) and speech synthesis. No network, no key.
   What is not: free-form reasoning. To upgrade, set config.assistant.apiEndpoint
   to your own service that takes {messages, catalog} and returns text.
   ========================================================================== */
(function () {
  "use strict";
  const DK = window.DK;
  const { $, $$, esc, t, money, getCatalog, productById, categoryById, brandById, catName, brandName, pName, CFG, normalize } = DK;

  const panel = $("#assistant");
  const fab = $("#assistant-fab");
  const log = $("#assistant-log");
  const form = $("#assistant-form");
  const input = $("#assistant-input");
  const micBtn = $("#assistant-mic");
  if (!panel || !form) return;

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const synth = window.speechSynthesis;
  let voiceOn = CFG.assistant.voiceReplies;
  let greeted = false;

  /* ---------- open / close ---------- */
  function open() {
    panel.classList.add("is-open");
    fab.setAttribute("aria-expanded", "true");
    fab.style.display = "none";
    if (!greeted) {
      greeted = true;
      greet();
    }
    setTimeout(() => input.focus(), 260);
  }
  function close() {
    panel.classList.remove("is-open");
    fab.setAttribute("aria-expanded", "false");
    fab.style.display = "";
  }
  window.DK.openAssistant = open;
  fab.addEventListener("click", () => (panel.classList.contains("is-open") ? close() : open()));
  $("#assistant-close").addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("is-open")) close();
  });

  /* ---------- rendering ---------- */
  function bubble(html, who = "bot") {
    const node = DK.el("div", { class: "msg msg--" + who }, html);
    log.appendChild(node);
    log.scrollTop = log.scrollHeight;
    return node;
  }
  function productCard(p) {
    return `<div class="msg__card">
      <img src="${esc(p.images[0])}" alt="" width="52" height="52" loading="lazy" />
      <span class="meta"><a href="${DK.productUrl(p.id)}">${esc(pName(p))}</a>
      <span>${money(p.price)} · ${p.stock > 0 ? t("متوفر", "in stock") : t("نفد", "sold out")}</span></span>
    </div>`;
  }
  function typing() {
    const node = bubble('<span class="typing"><i></i><i></i><i></i></span>');
    return () => node.remove();
  }
  function say(html, speakText) {
    const stop = typing();
    setTimeout(() => {
      stop();
      bubble(html);
      if (voiceOn && speakText) speak(speakText);
    }, 420);
  }

  /* ---------- speech ---------- */
  function speak(text) {
    if (!synth) return;
    try {
      synth.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, " "));
      u.lang = DK.lang() === "en" ? "en-US" : "ar-EG";
      const voices = synth.getVoices();
      const match = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(u.lang.slice(0, 2)));
      if (match) u.voice = match;
      u.rate = 1;
      synth.speak(u);
    } catch (e) {
      /* speech is optional */
    }
  }

  function listen(btn, onText) {
    if (!SR) {
      DK.ui.toast(t("المتصفح ده مش بيدعم التعرف على الكلام، جرّب Chrome", "This browser has no speech recognition, try Chrome"), "warn", 3600);
      return;
    }
    const rec = new SR();
    rec.lang = DK.lang() === "en" ? "en-US" : CFG.assistant.speechLang;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    btn.classList.add("is-listening");
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      onText(text);
    };
    rec.onerror = (e) => {
      btn.classList.remove("is-listening");
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        DK.ui.toast(t("محتاج إذن الميكروفون", "Microphone permission is needed"), "warn");
      } else if (e.error === "no-speech") {
        DK.ui.toast(t("مسعتش حاجة، جرّب تاني", "I did not catch that, try again"), "warn");
      }
    };
    rec.onend = () => btn.classList.remove("is-listening");
    try {
      rec.start();
    } catch (e) {
      btn.classList.remove("is-listening");
    }
  }

  /* ---------- matching ---------- */
  const STOP = new Set(
    "ايه ايش هو هي من في على عن كام بكام سعر بكم عايز عاوزه محتاج ممكن لو انا انت ازاي ازاى فيه فين هل ده دي دا ال unit price the a an of for is are what how much do you have i want need".split(/\s+/)
  );

  function tokens(q) {
    return normalize(q)
      .split(" ")
      .filter((w) => w.length > 1 && !STOP.has(w));
  }

  function matchProducts(query, limit = 3) {
    const toks = tokens(query);
    if (!toks.length) return [];
    const products = getCatalog();
    const scored = products
      .map((p) => {
        const name = normalize(pName(p) + " " + (p.name_en || "") + " " + (p.tags || []).join(" ") + " " + brandName(p.brand) + " " + (DK.lang() === "en" ? brandById(p.brand).en : "") + " " + catName(p.category));
        let score = 0;
        toks.forEach((tok) => {
          if (name.includes(tok)) score += tok.length >= 4 ? 2 : 1;
        });
        return { p, score };
      })
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score);
    return scored.slice(0, limit).map((s) => s.p);
  }

  function matchCategory(query) {
    const q = normalize(query);
    return (window.DUKKAN_CATEGORIES || []).find((c) => q.includes(normalize(c.ar)) || q.includes(normalize(c.en)) || q.includes(normalize(c.ar).slice(0, 4)));
  }
  function matchBrand(query) {
    const q = normalize(query);
    return (window.DUKKAN_BRANDS || []).find((b) => q.includes(normalize(b.ar)) || q.includes(normalize(b.en)));
  }

  const has = (q, words) => words.some((w) => q.includes(normalize(w)));

  /* ---------- the rules ---------- */
  function answer(raw) {
    const q = normalize(raw);
    const products = getCatalog();
    const cat = matchCategory(raw);
    const brand = matchBrand(raw);

    // greeting / thanks / who are you
    if (has(q, ["السلام", "اهلا", "هاي", "هلا", "صباح", "مساء", "hello", "hi", "hey"])) {
      return {
        html: t(
          "أهلاً! أنا مساعد " + CFG.brand.nameAr + ". أقدر أقولك سعر منتج، أشوف المتوفر، أقترح بدائل، وأجاوب عن الشحن والاسترجاع. اسألني بأي طريقة.",
          "Hello! I am the " + CFG.brand.nameEn + " assistant. I can give prices, check stock, suggest alternatives and answer shipping or returns questions."
        ),
        say: t("أهلاً! اسألني عن أي منتج أو عن الشحن.", "Hello! Ask me about any product or about shipping."),
      };
    }
    if (has(q, ["شكرا", "متشكر", "تسلم", "thanks", "thank"])) {
      return { html: t("العفو، تحت أمرك في أي وقت.", "You are welcome, any time."), say: t("العفو", "You are welcome") };
    }
    if (has(q, ["مين انت", "انت مين", "who are you", "اسمك"])) {
      return {
        html: t(
          "أنا مساعد " + CFG.brand.nameAr + "، شغال بقواعد على كتالوج المنتجات نفسه، مش نموذج ذكاء اصطناعي خارجي. يعني أي سعر أو مخزون بقوله لك جاي من الكتالوج مباشرة.",
          "I am the " + CFG.brand.nameEn + " assistant. I run on rules over the product catalog itself, not an external AI model, so every price and stock figure comes straight from the catalog."
        ),
        say: t("أنا مساعد " + CFG.brand.nameAr + "، بجاوب من كتالوج المنتجات.", "I am the " + CFG.brand.nameEn + " assistant, answering from the catalog."),
      };
    }

    // shipping
    if (has(q, ["شحن", "توصيل", "بيوصل", "يوصل", "مدة", "كام يوم", "shipping", "delivery"])) {
      return {
        html: t(
          `التوصيل للقاهرة والجيزة والإسكندرية خلال 24-48 ساعة، وباقي المحافظات 2-4 أيام عمل. الشحن ${money(
            CFG.money.shippingFlat
          )} ومجاني للطلبات فوق ${money(CFG.money.freeShippingOver)}.`,
          `Cairo, Giza and Alexandria in 24-48 hours; other governorates 2-4 working days. Shipping is ${money(
            CFG.money.shippingFlat
          )}, free over ${money(CFG.money.freeShippingOver)}.`
        ),
        say: t("الشحن 60 جنيه، ومجاني فوق 1500 جنيه، والتوصيل من يوم لتلاتة.", "Shipping is 60 EGP, free over 1500, delivery in one to three days."),
      };
    }
    // returns
    if (has(q, ["استرجاع", "ترجيع", "مرتجع", "ارجاع", "return", "refund"])) {
      return {
        html: t(
          "الاسترجاع خلال 14 يوم من الاستلام، بشرط المنتج يكون مقفول وبتغليفه. ابعتلنا على واتساب ونرتب الاستلام.",
          "Returns within 14 days of delivery, as long as the item is unopened in its packaging. Message us on WhatsApp and we arrange pickup."
        ),
        say: t("الاسترجاع خلال 14 يوم للمنتج المقفول.", "Returns within 14 days on unopened items."),
      };
    }
    // payment
    if (has(q, ["دفع", "فيزا", "كاش", "فودافون", "انستا", "payment", "pay", "cod"])) {
      return {
        html: t(
          "الدفع عند الاستلام، أو فودافون كاش، أو إنستا باي، أو تحويل بنكي. بتختار الطريقة في صفحة إتمام الطلب.",
          "Cash on delivery, Vodafone Cash, InstaPay or bank transfer. You pick the method on the checkout page."
        ),
        say: t("الدفع عند الاستلام أو فودافون كاش أو إنستا باي.", "Cash on delivery, Vodafone Cash or InstaPay."),
      };
    }
    // warranty
    if (has(q, ["ضمان", "warranty", "guarantee"])) {
      return {
        html: t("كل الأجهزة عليها ضمان وكيل من 6 لـ 12 شهر حسب المنتج، والضمان مكتوب على الفاتورة.", "Every device carries a 6 to 12 month agent warranty depending on the product, printed on the invoice."),
        say: t("الضمان من 6 لـ 12 شهر حسب المنتج.", "Warranty is 6 to 12 months depending on the product."),
      };
    }
    // tracking
    if (has(q, ["تتبع", "طلبي", "الاوردر", "order status", "track"])) {
      return {
        html: t(
          'تقدر تتابع طلبك من صفحة <a href="track.html">تتبع الطلب</a> برقم الطلب ورقم الموبايل اللي طلبت بيه.',
          'You can follow your order on the <a href="track.html">track order</a> page with the order number and the phone you ordered with.'
        ),
        say: t("تتبع الطلب من صفحة تتبع الطلب برقم الطلب.", "Track it from the track order page with the order number."),
      };
    }
    // contact
    if (has(q, ["رقم", "واتساب", "اتصال", "تواصل", "contact", "phone", "whatsapp"])) {
      return {
        html: t(
          `الرقم ${esc(CFG.whatsapp.display)} على واتساب واتصال، من ${CFG.contact.hoursAr}.`,
          `Call or WhatsApp ${esc(CFG.whatsapp.display)}, ${CFG.contact.hoursEn}.`
        ),
        say: t("الرقم موجود على واتساب، من عشرة الصبح لتمانية بالليل.", "You can reach us on WhatsApp from ten to eight."),
      };
    }
    // categories
    if (has(q, ["اقسام", "بتيعوا", "عندكم ايه", "categories", "sell"])) {
      const cats = (window.DUKKAN_CATEGORIES || []).map((c) => (DK.lang() === "en" ? c.en : c.ar));
      return {
        html: t("بنيبع: ", "We sell: ") + cats.join(" · ") + t('. قولي القسم اللي يهمك.', ". Tell me which one interests you."),
        say: t("عندنا إلكترونيات، أثاث وأدوات منزلية، مطبخ، عطور وعناية، ساعات، وشنط ونظارات.", "We have electronics, home and furniture, kitchen, care and fragrance, watches, bags and eyewear."),
      };
    }

    // cheapest in category / overall
    if (has(q, ["ارخص", "اقل سعر", "cheapest", "budget"])) {
      const pool = cat ? products.filter((p) => p.category === cat.id) : products;
      const sorted = [...pool].filter((p) => p.stock > 0).sort((a, b) => a.price - b.price);
      if (sorted.length) {
        const p = sorted[0];
        return {
          html: t(`أرخص حاجة ${cat ? "في " + catName(cat.id) : "عندنا"}: `, `Cheapest ${cat ? "in " + catName(cat.id) : "overall"}: `) + productCard(p),
          say: t(`أرخص واحد ${esc(pName(p))} بـ ${money(p.price)}.`, `The cheapest is ${esc(pName(p))} at ${money(p.price)}.`),
        };
      }
    }

    // alternatives
    if (has(q, ["بديل", "بدائل", "زي", "alternative", "similar", "instead"])) {
      const hit = matchProducts(raw, 1)[0];
      const pool = hit
        ? products.filter((p) => p.id !== hit.id && (p.category === hit.category || p.brand === hit.brand) && p.stock > 0)
        : products.filter((p) => (cat ? p.category === cat.id : true) && p.stock > 0);
      const list = pool.sort((a, b) => a.price - b.price).slice(0, 3);
      if (list.length) {
        return {
          html:
            t("بدائل قريبة", "Close alternatives") +
            (hit ? t(" لـ ", " to ") + "<b>" + esc(pName(hit)) + "</b>" : "") +
            ":" +
            list.map(productCard).join(""),
          say: t("عندي كام بديل: " + list.map((p) => pName(p)).join("، "), "I have a few alternatives: " + list.map((p) => pName(p)).join(", ")),
        };
      }
    }

    // price / availability / plain product lookup
    const hits = matchProducts(raw, 3);
    if (hits.length) {
      const p = hits[0];
      if (has(q, ["سعر", "بكام", "بكم", "كام", "price", "cost", "how much"])) {
        const off = DK.discountPct(p);
        return {
          html:
            `<b>${esc(pName(p))}</b> بـ <span class="msg__price">${money(p.price)}</span>` +
            (p.old_price ? t(` بدل ${money(p.old_price)} (خصم ${off}%)`, ` instead of ${money(p.old_price)} (${off}% off)`) : "") +
            ". " +
            (p.stock > 0 ? t("متوفر دلوقتي.", "In stock now.") : t("نفد حالياً، أقدر أقولك بدائل.", "Sold out right now; I can suggest alternatives.")) +
            productCard(p),
          say: t(`${esc(pName(p))} بـ ${money(p.price)}.`, `${esc(pName(p))} is ${money(p.price)}.`),
        };
      }
      if (has(q, ["متوفر", "موجود", "فيه", "مخزون", "available", "stock", "in stock"])) {
        return {
          html:
            (p.stock > 0
              ? t(`أيوه، <b>${esc(pName(p))}</b> متوفر وفيه ${p.stock} قطعة.`, `Yes, <b>${esc(pName(p))}</b> is in stock with ${p.stock} units.`)
              : t(`<b>${esc(pName(p))}</b> نفد دلوقتي.`, `<b>${esc(pName(p))}</b> is sold out right now.`)) + productCard(p),
          say:
            p.stock > 0
              ? t(`${esc(pName(p))} متوفر.`, `${esc(pName(p))} is available.`)
              : t(`${esc(pName(p))} نفد.`, `${esc(pName(p))} is sold out.`),
        };
      }
      // generic: show the matches
      return {
        html: t("لقيت لك: ", "I found: ") + hits.map(productCard).join(""),
        say: t("لقيت لك " + hits.map((x) => pName(x)).join("، "), "I found " + hits.map((x) => pName(x)).join(", ")),
      };
    }

    // category browse
    if (cat) {
      const list = products.filter((p) => p.category === cat.id).slice(0, 3);
      if (list.length) {
        return {
          html: t("في " + catName(cat.id) + ":", "In " + catName(cat.id) + ":") + list.map(productCard).join(""),
          say: t("في " + catName(cat.id) + " عندنا " + list.length + " منتجات.", "We have " + list.length + " products in " + catName(cat.id) + "."),
        };
      }
    }
    if (brand) {
      const list = products.filter((p) => p.brand === brand.id).slice(0, 3);
      if (list.length) {
        return {
          html: t("من " + brandName(brand.id) + ":", "From " + brandName(brand.id) + ":") + list.map(productCard).join(""),
          say: t("عندنا من " + brandName(brand.id) + " كذا منتج.", "We carry a few " + brandName(brand.id) + " products."),
        };
      }
    }

    // fallback
    return {
      html: t(
        `مش لاقي حاجة مطابقة لـ &laquo;${esc(raw)}&raquo;. جرّب اسم منتج أو قسم، أو اسألني عن الشحن والاسترجاع. وتقدر تبحث من <a href="search.html?q=${encodeURIComponent(raw)}">صفحة البحث</a>.`,
        `I could not match &laquo;${esc(raw)}&raquo;. Try a product or category name, or ask about shipping and returns. You can also <a href="search.html?q=${encodeURIComponent(raw)}">search the catalog</a>.`
      ),
      say: t("مش لاقي حاجة بالاسم ده، جرّب اسم منتج أو قسم.", "I could not find that, try a product or category name."),
    };
  }

  function greet() {
    bubble(
      t(
        `أهلاً، أنا مساعد ${CFG.brand.nameAr}. أقدر أقولك <b>سعر</b> أي منتج، أشوف <b>المتوفر</b>، أقترح <b>بدائل</b>، وأجاوب عن <b>الشحن</b> و<b>الاسترجاع</b>. اكتب أو دوس على الميكروفون.`,
        `Hi, I am the ${CFG.brand.nameEn} assistant. I can quote a <b>price</b>, check <b>stock</b>, suggest <b>alternatives</b>, and answer <b>shipping</b> and <b>returns</b> questions. Type, or tap the mic.`
      )
    );
  }

  /* ---------- wire ---------- */
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    bubble(esc(text), "user");
    input.value = "";
    const res = answer(text);
    say(res.html, res.say);
  });

  micBtn.addEventListener("click", () =>
    listen(micBtn, (text) => {
      input.value = text;
      bubble(esc(text), "user");
      const res = answer(text);
      say(res.html, res.say);
    })
  );

  $$("[data-ask]").forEach((chip) =>
    chip.addEventListener("click", () => {
      const q = DK.lang() === "en" ? chip.dataset.enAsk || chip.textContent : chip.dataset.ask || chip.textContent;
      bubble(esc(q), "user");
      const res = answer(q);
      say(res.html, res.say);
    })
  );

  /* no speech recognition in this browser: hide the microphones instead of
     leaving a control that can only apologise when pressed */
  if (!SR) {
    $$("[data-voice-search]").forEach((b) => {
      b.hidden = true;
    });
    const amic = $("#assistant-mic");
    if (amic) amic.hidden = true;
  }

  /* ---------- header voice search ---------- */
  $$("[data-voice-search]").forEach((btn) => {
    btn.addEventListener("click", () =>
      listen(btn, (text) => {
        const form2 = btn.closest("form");
        const field = form2.querySelector('input[type="search"]');
        field.value = text;
        DK.ui.toast(t("بسمع: ", "Heard: ") + text);
        setTimeout(() => form2.requestSubmit ? form2.requestSubmit() : form2.submit(), 500);
      })
    );
  });
})();
