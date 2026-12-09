/* ==========================================================================
   دكان — Site configuration
   Everything a shop owner would change lives here: brand, contact, money.
   ========================================================================== */
window.DUKKAN_CONFIG = {
  demo: false, // true = sample store: shows the demo notices and never opens WhatsApp
  brand: {
    nameAr: "دكان",
    nameEn: "Dukkan",
    initial: "د",
    taglineAr: "كل اللي محتاجه، في مكان واحد",
    taglineEn: "Everything you need, in one place",
  },

  /* Orders are completed on WhatsApp: the cart builds the message, the buyer
     presses send in their own WhatsApp app. Change this number to go live. */
  whatsapp: {
    number: "201000000000", // international format, no + and no leading 0
    display: "010 0000 0000",
  },

  contact: {
    email: "hello@dukkan.example",
    phoneDisplay: "010 0000 0000",
    hoursAr: "السبت - الخميس، 10 صباحاً - 8 مساءً",
    hoursEn: "Sat - Thu, 10am - 8pm",
    addressAr: "عنوان تجريبي، القاهرة، مصر",
    addressEn: "Sample address, Cairo, Egypt",
  },

  money: {
    currencyAr: "ج.م",
    currencyEn: "EGP",
    freeShippingOver: 1500,
    shippingFlat: 60,
    codFee: 0,
    vatIncluded: true,
  },

  shop: {
    pageSize: 12,
    lowStockAt: 5,
    compareLimit: 4,
    governorates: [
      "القاهرة",
      "الجيزة",
      "القليوبية",
      "الإسكندرية",
      "الدقهلية",
      "البحيرة",
      "الشرقية",
      "المنوفية",
      "الغربية",
      "كفر الشيخ",
      "دمياط",
      "بورسعيد",
      "الإسماعيلية",
      "السويس",
      "شمال سيناء",
      "جنوب سيناء",
      "الفيوم",
      "بني سويف",
      "المنيا",
      "أسيوط",
      "سوهاج",
      "قنا",
      "الأقصر",
      "أسوان",
      "البحر الأحمر",
      "الوادي الجديد",
      "مطروح",
    ],
  },

  /* The assistant is a rules engine over the catalog: no key, no network.
     Point apiEndpoint at your own service to upgrade it to an LLM. */
  assistant: {
    apiEndpoint: null,
    voiceReplies: true,
    speechLang: "ar-EG",
  },

  storageKeys: {
    cart: "dukkan:cart",
    wishlist: "dukkan:wishlist",
    compare: "dukkan:compare",
    orders: "dukkan:orders",
    theme: "dukkan:theme",
    lang: "dukkan:lang",
    catalogOverride: "dukkan:catalog-override",
  },
};

/* merchant.config.json (generated to merchant.generated.js) wins over the defaults above.
   Edit the JSON, run `node tools/build.mjs`, deploy: same code, different shop. */
(function () {
  const M = window.DUKKAN_MERCHANT;
  if (!M) return;
  const C = window.DUKKAN_CONFIG;
  ["brand", "whatsapp", "contact", "money", "shop", "assistant", "storageKeys"].forEach((k) => {
    if (M[k]) Object.assign(C[k], M[k]);
  });
  C.demo = M.demo === true;
  C.api = M.api && typeof M.api.baseUrl === "string" ? { baseUrl: M.api.baseUrl } : { baseUrl: "" };
  C.locale = M.locale || C.locale || {};
  C.deliveryZones = M.deliveryZones || [];
  C.payments = M.payments || [];
  C.tracking = M.tracking || {};
  C.admin = M.admin || { enabled: false };
  C.campaign = M.campaign || { enabled: false };
  C.testimonials = M.testimonials || [];
  C.analytics = M.analytics || { ga4: "", metaPixel: "" };
})();
