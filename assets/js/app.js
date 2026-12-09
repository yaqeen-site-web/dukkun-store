/* ==== merchant.generated.js ==== */
/* generated from merchant.config.json by tools/build.mjs - do not edit */
window.DUKKAN_MERCHANT = {
  "demo": true,
  "brand": {
    "nameAr": "دكان",
    "nameEn": "Dukkan",
    "initial": "د",
    "taglineAr": "كل حاجة، في مكان واحد",
    "taglineEn": "EVERYTHING, IN ONE PLACE",
    "logo": "assets/img/logo.svg",
    "palette": "saffron",
    "accent": ""
  },
  "locale": {
    "primary": "ar",
    "dir": "rtl",
    "currencyAr": "ج.م",
    "currencyEn": "EGP"
  },
  "whatsapp": {
    "number": "201000000000",
    "display": "010 0000 0000",
    "noteAr": "رقم تجريبي للمتجر الافتراضي — بدّله برقم التاجر في ملف الإعدادات.",
    "noteEn": "Demo number for the sample storefront — replace it with the merchant number in the settings file."
  },
  "contact": {
    "email": "hello@dukkan.example",
    "phoneDisplay": "010 0000 0000",
    "hoursAr": "السبت - الخميس، 10 صباحاً - 8 مساءً",
    "hoursEn": "Sat - Thu, 10am - 8pm",
    "addressAr": "عنوان تجريبي، القاهرة، مصر",
    "addressEn": "Sample address, Cairo, Egypt"
  },
  "money": {
    "freeShippingOver": 1500,
    "shippingFlat": 60,
    "codFee": 0,
    "vatIncluded": true
  },
  "deliveryZones": [
    {
      "id": "cairo",
      "ar": "القاهرة والجيزة",
      "en": "Cairo and Giza",
      "daysAr": "24 ساعة",
      "daysEn": "24 hours",
      "fee": 60,
      "governorates": [
        "القاهرة",
        "الجيزة",
        "القليوبية"
      ]
    },
    {
      "id": "delta",
      "ar": "الإسكندرية والدلتا",
      "en": "Alexandria and the Delta",
      "daysAr": "24-48 ساعة",
      "daysEn": "24-48 hours",
      "fee": 60,
      "governorates": [
        "الإسكندرية",
        "البحيرة",
        "الدقهلية",
        "الغربية",
        "المنوفية",
        "كفر الشيخ",
        "دمياط",
        "الشرقية",
        "بورسعيد",
        "الإسماعيلية",
        "السويس"
      ]
    },
    {
      "id": "upper",
      "ar": "الصعيد",
      "en": "Upper Egypt",
      "daysAr": "3-4 أيام",
      "daysEn": "3-4 days",
      "fee": 75,
      "governorates": [
        "الفيوم",
        "بني سويف",
        "المنيا",
        "أسيوط",
        "سوهاج",
        "قنا",
        "الأقصر",
        "أسوان"
      ]
    },
    {
      "id": "remote",
      "ar": "المناطق البعيدة",
      "en": "Remote areas",
      "daysAr": "4-5 أيام",
      "daysEn": "4-5 days",
      "fee": 90,
      "governorates": [
        "مطروح",
        "البحر الأحمر",
        "الوادي الجديد",
        "شمال سيناء",
        "جنوب سيناء"
      ]
    }
  ],
  "payments": [
    {
      "id": "cod",
      "ar": "الدفع عند الاستلام",
      "en": "Cash on delivery",
      "enabled": true,
      "fee": 0,
      "noteAr": "تدفع للمندوب لما الطلب يوصل.",
      "noteEn": "Pay the courier when the order arrives."
    },
    {
      "id": "wallet",
      "ar": "فودافون كاش / إنستا باي",
      "en": "Vodafone Cash / InstaPay",
      "enabled": true,
      "fee": 0,
      "noteAr": "نبعتلك رقم المحفظة على واتساب بعد التأكيد.",
      "noteEn": "We send the wallet number on WhatsApp after you confirm."
    },
    {
      "id": "quote",
      "ar": "اطلب عرض سعر الأول",
      "en": "Ask for a quote first",
      "enabled": true,
      "fee": 0,
      "noteAr": "لطلبات الجملة أو الكميات الكبيرة. بنبعتلك العرض على واتساب قبل أي دفع.",
      "noteEn": "For wholesale or bulk orders. We send the quote on WhatsApp before any payment."
    },
    {
      "id": "card",
      "ar": "بطاقة بنكية (تكامل جاهز)",
      "en": "Card (integration ready)",
      "enabled": false,
      "fee": 0,
      "noteAr": "نقطة التكامل جاهزة: اربط بوبعة الدفع ويفعلها.",
      "noteEn": "Integration point ready: connect a gateway to switch it on."
    }
  ],
  "tracking": {
    "courier": "Aramex",
    "urlTemplate": "https://www.aramex.com/eg/en/track/results?ShipmentNumber={tracking}",
    "helpAr": "ابعت رقم الشحنة للمندوب أو للعميل، وأي حد يتابعها من رابط الشركة مباشرة.",
    "helpEn": "Hand the waybill number to the courier or the customer; anyone can follow it on the carrier link."
  },
  "shop": {
    "pageSize": 12,
    "lowStockAt": 5,
    "compareLimit": 4
  },
  "assistant": {
    "apiEndpoint": null,
    "voiceReplies": true,
    "speechLang": "ar-EG"
  },
  "storageKeys": {
    "cart": "dukkan:cart",
    "wishlist": "dukkan:wishlist",
    "compare": "dukkan:compare",
    "orders": "dukkan:orders",
    "theme": "dukkan:theme",
    "lang": "dukkan:lang",
    "catalogOverride": "dukkan:catalog-override",
    "merchant": "dukkan:merchant-override"
  },
  "admin": {
    "enabled": false,
    "note": "The importer runs in the browser only. It is a local tool for the merchant, not a server login: there is no password check here, so switch admin.enabled off in any public deployment."
  },
  "site": {
    "url": "https://yaqeen-site-web.github.io/dukkun-store/",
    "ogImage": "assets/img/og.svg"
  },
  "campaign": {
    "enabled": true,
    "ar": "عرض السنة الجديدة: خصم 10% على كل الساعات لحد 10 يناير",
    "en": "New Year offer: 10% off every watch until January 10",
    "ctaAr": "شوف الساعات",
    "ctaEn": "See the watches",
    "collection": "watches",
    "startsAt": "2026-12-01T00:00:00+02:00",
    "endsAt": "2027-01-10T23:59:59+02:00",
    "accent": "#c2410c",
    "countdown": true,
    "dismissible": true
  },
  "analytics": {
    "ga4": "",
    "metaPixel": "",
    "note": "Left empty on purpose: nothing loads and nothing is sent until a real id is set here."
  },
  "testimonials": [
    {
      "name": "محمود عبد الرحمن",
      "city": "القاهرة",
      "cityEn": "Cairo",
      "rating": 5,
      "ar": "طلبت الساعة يوم الحد ووصلت التلات. اتكلمت معاهم على واتساب قبل الشحن وردوا في دقايق، والساعة زي الصور بالظبط.",
      "en": "Ordered the watch on Sunday, it arrived Tuesday. They replied in minutes on WhatsApp before shipping, and it looks exactly like the photos.",
      "product": "apple-watch-s4"
    },
    {
      "name": "سارة مصطفى",
      "city": "الإسكندرية",
      "cityEn": "Alexandria",
      "rating": 5,
      "ar": "أول مرة أشتري أونلاين وأنا مرتاحة. بعتولي رقم الشحنة وكلموني قبل التوصيل، والدفع كان عند الاستلام.",
      "en": "First time I buy online and feel safe. They sent the tracking number and called before delivery, and I paid on delivery.",
      "product": "airpods-3"
    },
    {
      "name": "كريم حسن",
      "city": "المنصورة",
      "cityEn": "Mansoura",
      "rating": 4,
      "ar": "المنتج كويس والسعر أحسن من المحلات. الشحن خد يوم زيادة بس بلغوني بده بدري.",
      "en": "Good product, better price than the shops. Delivery took a day longer but they told me in advance.",
      "product": "iphone-13-pro"
    },
    {
      "name": "نهى إبراهيم",
      "city": "دمنهور",
      "cityEn": "Damanhur",
      "rating": 5,
      "ar": "سألت المساعد على باور بانك في حدود ١٠٠٠ جنيه وطلعت لي اختيارين، واحد منهم جبته وفعلاً شغال تمام.",
      "en": "I asked the assistant for a power bank under 1000 and it gave me two options. I bought one and it works well.",
      "product": ""
    }
  ],
  "network": [
    {
      "ar": "دكان",
      "en": "Dukkan",
      "url": "https://yaqeen-site-web.github.io/dukkun-store/"
    },
    {
      "ar": "دار",
      "en": "Dar",
      "url": "https://yaqeen-site-web.github.io/dukkun-store/dar/"
    },
    {
      "ar": "ترس",
      "en": "Ters",
      "url": "https://yaqeen-site-web.github.io/dukkun-store/parts/"
    }
  ],
  "api": {
    "baseUrl": ""
  }
};

/* ==== config.js ==== */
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

/* ==== catalog.js ==== */
/* ==========================================================================
   دكان — Demo catalog (12 products)
   ---------------------------------------------------------------------------
   SCHEMA (one row per product, all fields documented in docs/catalog-schema.md)
     id            string   unique, url-safe, used in product.html?id=
     sku           string   seller's own code
     name          string   Arabic name (primary)
     name_en       string   English name
     category      string   one of CATEGORIES[].id
     brand         string   brand id from BRANDS[]
     price         number   current price in EGP
     old_price     number|null  pre-discount price, or null
     stock         number   units available (0 = out of stock)
     rating        number   0-5, one decimal
     reviews       number   review count
     specs         array    [key_ar, value_ar, key_en, value_en]
     images        array    image paths, first one is the card image
     tags          array    free-text search keywords (Arabic + English)
     description   string   Arabic long description
     description_en string  English long description
     demo          boolean  true = sample row, replace with real products
   ========================================================================== */

window.DUKKAN_CATEGORIES = [
  { id: "electronics", ar: "إلكترونيات", en: "Electronics", icon: "plug" },
  { id: "home", ar: "البيت والأثاث", en: "Home and furniture", icon: "home" },
  { id: "kitchen", ar: "مطبخ", en: "Kitchen", icon: "cup" },
  { id: "personal", ar: "عناية وعطور", en: "Care and fragrance", icon: "sparkle" },
  { id: "watches", ar: "ساعات", en: "Watches", icon: "star" },
  { id: "accessories", ar: "شنط ونظارات", en: "Bags and eyewear", icon: "box" },
];

window.DUKKAN_BRANDS = [
  { id: "apple", ar: "أبل", en: "Apple" },
  { id: "ck", ar: "كالفن كلاين", en: "Calvin Klein" },
  { id: "chanel", ar: "شانيل", en: "Chanel" },
  { id: "olay", ar: "أولاي", en: "Olay" },
  { id: "longines", ar: "لونجين", en: "Longines" },
  { id: "dukkan", ar: "دكان سلكت", en: "Dukkan Select" },
  { id: "urban", ar: "أوربان شيك", en: "Urban Chic" },
  { id: "shades", ar: "فاشون شيدز", en: "Fashion Shades" },
];

window.DUKKAN_CATALOG_META = {
  version: "2.0.0",
  updated: "2026-12-09",
  currency: "EGP",
  count: 18,
  note: "Demo data. Replace through admin.html or by editing this file.",
};

window.DUKKAN_CATALOG = [
  {
    id: "iphone-13-pro",
    name: "آيفون 13 برو 256 جيجا",
    name_en: "iPhone 13 Pro 256GB",
    category: "electronics",
    brand: "apple",
    price: 54900,
    old_price: 59900,
    stock: 6,
    rating: 4.8,
    reviews: 342,
    specs: [
      ["الشاشة", "6.1 بوصة ProMotion 120 هرتز", "Display", "6.1in ProMotion 120Hz"],
      ["الكاميرا", "ثلاثية 12 ميجا بتصوير ليلي", "Camera", "Triple 12MP with Night mode"],
      ["المعالج", "A15 Bionic", "Chip", "A15 Bionic"],
      ["البطارية", "حتى 22 ساعة فيديو", "Battery", "Up to 22h video"],
    ],
    images: [
      "assets/img/real/iphone-13-pro-1.webp",
      "assets/img/real/iphone-13-pro-2.webp",
      "assets/img/real/iphone-13-pro-3.webp",
    ],
    tags: ["آيفون", "iphone", "موبايل", "apple", "13 pro"],
    description:
      "آيفون 13 برو 256 جيجا، جديد سيلد بضمان الوكيل سنة. شاشة 120 هرتز وكاميرا بتصور ليلي نضيف، والبطارية تكفي يوم كامل استخدام تقيل.",
    description_en:
      "iPhone 13 Pro 256GB, sealed with a one-year local warranty. 120Hz display, a clean low-light camera and a battery that lasts a heavy day.",
    demo: true,
  },
  {
    id: "airpods-3",
    name: "سماعات أبل إيربودز الجيل الثالث",
    name_en: "Apple AirPods (3rd generation)",
    category: "electronics",
    brand: "apple",
    price: 6499,
    old_price: 7499,
    stock: 14,
    rating: 4.6,
    reviews: 512,
    specs: [
      ["الصوت", "صوت مكاني مع تتبع الرأس", "Audio", "Spatial Audio with head tracking"],
      ["البطارية", "6 ساعات + 30 ساعة بالعلبة", "Battery", "6h + 30h with case"],
      ["المقاومة", "IPX4 ضد العرق", "Water resistance", "IPX4 sweat resistant"],
      ["الاتصال", "Bluetooth 5.0", "Connection", "Bluetooth 5.0"],
    ],
    images: [
      "assets/img/real/airpods-3-1.webp",
      "assets/img/real/airpods-3-2.webp",
      "assets/img/real/airpods-3-3.webp",
    ],
    tags: ["إيربودز", "airpods", "سماعات", "apple", "بلوتوث"],
    description:
      "إيربودز الجيل الثالث بصوت مكاني ومقاومة للعرق، والعلبة بتشحن لاسلكي. متوافقة مع آيفون وأندرويد.",
    description_en:
      "Third-generation AirPods with Spatial Audio and sweat resistance; the case charges wirelessly and they pair with iPhone or Android.",
    demo: true,
  },
  {
    id: "airpods-max",
    name: "سماعات أبل إيربودز ماكس سيلفر",
    name_en: "Apple AirPods Max Silver",
    category: "electronics",
    brand: "apple",
    price: 27500,
    old_price: 29900,
    stock: 3,
    rating: 4.7,
    reviews: 128,
    specs: [
      ["عزل الضوضاء", "ANC نشط", "Noise cancelling", "Active ANC"],
      ["البطارية", "حتى 20 ساعة", "Battery", "Up to 20h"],
      ["الوزن", "385 جرام", "Weight", "385g"],
      ["الصوت", "صوت مكاني ودقة عالية", "Audio", "Spatial Audio, high fidelity"],
    ],
    images: [
      "assets/img/real/airpods-max-1.webp",
      "assets/img/real/airpods-max-2.webp",
      "assets/img/real/airpods-max-3.webp",
    ],
    tags: ["إيربودز ماكس", "airpods max", "سماعات", "apple", "over ear"],
    description:
      "إيربودز ماكس بعزل ضوضاء نشط وصوت مكاني، خامة ألومنيوم ووسائد قماشية مريحة لساعات.",
    description_en:
      "AirPods Max with active noise cancelling and Spatial Audio; aluminium build and mesh cushions that stay comfortable for hours.",
    demo: true,
  },
  {
    id: "table-lamp",
    name: "أباجورة مكتب بضوء دافئ",
    name_en: "Warm Light Desk Lamp",
    category: "home",
    brand: "dukkan",
    price: 2450,
    old_price: null,
    stock: 9,
    rating: 4.4,
    reviews: 76,
    specs: [
      ["الإضاءة", "3 درجات دافئة وباردة", "Light", "3 warm and cool levels"],
      ["الخامة", "معدن مطلي مطفي", "Material", "Matte coated metal"],
      ["الارتفاع", "42 سم", "Height", "42cm"],
      ["الاستخدام", "مكتب أو كومودينو", "Use", "Desk or bedside"],
    ],
    images: [
      "assets/img/real/table-lamp-1.webp",
      "assets/img/real/table-lamp-2.webp",
      "assets/img/real/table-lamp-3.webp",
    ],
    tags: ["أباجورة", "لمبة", "مكتب", "lamp", "desk"],
    description:
      "أباجورة بسيطة الشكل وثابتة على المكتب، ضوء دافئ للقراءة وبارد للشغل. تشتغل بلمسة واحدة.",
    description_en:
      "A simple, stable desk lamp with warm light for reading and cool light for work, switched with a single touch.",
    demo: true,
  },
  {
    id: "plant-pot",
    name: "أصيص سيراميك بنبات صناعي",
    name_en: "Ceramic Pot with Faux Plant",
    category: "home",
    brand: "dukkan",
    price: 749,
    old_price: 899,
    stock: 22,
    rating: 4.3,
    reviews: 91,
    specs: [
      ["الخامة", "سيراميك مطلي", "Material", "Glazed ceramic"],
      ["الارتفاع", "28 سم مع النبات", "Height", "28cm with plant"],
      ["النبات", "صناعي لا يحتاج ري", "Plant", "Faux, no watering"],
      ["الوزن", "1.2 كجم", "Weight", "1.2kg"],
    ],
    images: [
      "assets/img/real/plant-pot-1.webp",
      "assets/img/real/plant-pot-2.webp",
      "assets/img/real/plant-pot-3.webp",
    ],
    tags: ["أصيص", "نبات", "ديكور", "plant pot", "decor"],
    description:
      "أصيص سيراميك بنبات صناعي شكله طبيعي، ينفع على الترابيزة أو رف المكتب من غير ما تحتاج تسقيه.",
    description_en:
      "A ceramic pot with a realistic faux plant for a table or shelf, with nothing to water.",
    demo: true,
  },
  {
    id: "deco-swing",
    name: "أرجوحة ديكور للبيت",
    name_en: "Decorative Indoor Swing",
    category: "home",
    brand: "dukkan",
    price: 2950,
    old_price: null,
    stock: 4,
    rating: 4.5,
    reviews: 38,
    specs: [
      ["الخامة", "خشب زان وحبل قطن", "Material", "Beech wood and cotton rope"],
      ["الحمل", "حتى 90 كجم", "Load", "Up to 90kg"],
      ["الاستخدام", "داخلي", "Use", "Indoor"],
      ["التركيب", "يحتاج تثبيت في السقف", "Setup", "Ceiling mount required"],
    ],
    images: [
      "assets/img/real/deco-swing-1.webp",
      "assets/img/real/deco-swing-2.webp",
      "assets/img/real/deco-swing-3.webp",
    ],
    tags: ["أرجوحة", "ديكور", "swing", "home decor"],
    description:
      "أرجوحة خشب بحبل قطن للديكور الداخلي، بتتحمل لحد 90 كجم. التركيب في سقف خرساني بس.",
    description_en:
      "A wood and cotton-rope indoor swing rated to 90kg. Concrete ceiling mounting only.",
    demo: true,
  },
  {
    id: "blender",
    name: "خلاط بوكس 1.5 لتر 500 واط",
    name_en: "Boxed Blender 1.5L 500W",
    category: "kitchen",
    brand: "dukkan",
    price: 1950,
    old_price: 2350,
    stock: 11,
    rating: 4.5,
    reviews: 203,
    specs: [
      ["القدرة", "500 واط", "Power", "500W"],
      ["السعة", "1.5 لتر", "Capacity", "1.5L"],
      ["السرعات", "2 سرعة + نبضات", "Speeds", "2 speeds + pulse"],
      ["الشفرات", "ستانلس ستيل", "Blades", "Stainless steel"],
    ],
    images: [
      "assets/img/real/blender-1.webp",
      "assets/img/real/blender-2.webp",
      "assets/img/real/blender-3.webp",
    ],
    tags: ["خلاط", "blender", "مطبخ", "عصير"],
    description:
      "خلاط 500 واط بوعاء 1.5 لتر وشفرات ستانلس، بيعمل عصير وسموذي وبيطحن التوابل الجافة.",
    description_en:
      "A 500W blender with a 1.5L jar and stainless blades for juice, smoothies and dry spices.",
    demo: true,
  },
  {
    id: "stove",
    name: "بوتاجاز كهربائي محمول بمنفذين",
    name_en: "Portable Electric Double Hot Plate",
    category: "kitchen",
    brand: "dukkan",
    price: 2450,
    old_price: null,
    stock: 7,
    rating: 4.2,
    reviews: 64,
    specs: [
      ["القدرة", "2000 واط", "Power", "2000W"],
      ["المنافذ", "منفذين مستقلين", "Burners", "Two independent plates"],
      ["التحكم", "ترموستات لكل منفذ", "Control", "Thermostat per plate"],
      ["الحماية", "فصل حراري", "Safety", "Thermal cut-off"],
    ],
    images: [
      "assets/img/real/stove-1.webp",
      "assets/img/real/stove-2.webp",
      "assets/img/real/stove-3.webp",
    ],
    tags: ["بوتاجاز", "كهربائي", "hot plate", "stove"],
    description:
      "بوتاجاز كهربائي بمنفذين، مناسب للمطبخ الصغير أو السفر. كل منفذ ليه ترموستات لوحده.",
    description_en:
      "A two-plate electric stove for a small kitchen or travel, with a separate thermostat on each plate.",
    demo: true,
  },
  {
    id: "wok",
    name: "طاسة ووك كربون ستيل 32 سم",
    name_en: "Carbon Steel Wok 32cm",
    category: "kitchen",
    brand: "dukkan",
    price: 1450,
    old_price: 1750,
    stock: 0,
    rating: 4.6,
    reviews: 118,
    specs: [
      ["المقاس", "32 سم", "Size", "32cm"],
      ["الخامة", "كربون ستيل", "Material", "Carbon steel"],
      ["الاستخدام", "غاز وكهرباء", "Use", "Gas and electric"],
      ["الوزن", "1.4 كجم", "Weight", "1.4kg"],
    ],
    images: [
      "assets/img/real/wok-1.webp",
      "assets/img/real/wok-2.webp",
      "assets/img/real/wok-3.webp",
    ],
    tags: ["ووك", "طاسة", "wok", "مطبخ"],
    description:
      "طاسة ووك كربون ستيل 32 سم، بتسخن بسرعة وبتدي قلي نضيف. محتاجة زيت خفيف بعد كل غسل.",
    description_en:
      "A 32cm carbon steel wok that heats fast for clean stir-frying; season it with a little oil after washing.",
    demo: true,
  },
  {
    id: "ck-one",
    name: "عطر CK One 100 مل",
    name_en: "Calvin Klein CK One 100ml",
    category: "personal",
    brand: "ck",
    price: 2450,
    old_price: 2900,
    stock: 15,
    rating: 4.6,
    reviews: 421,
    specs: [
      ["الحجم", "100 مل", "Size", "100ml"],
      ["العائلة", "حمضي عصري", "Family", "Fresh citrus"],
      ["الاستخدام", "نهاري للجنسين", "Use", "Daytime, unisex"],
      ["الثبات", "6-8 ساعات", "Longevity", "6-8 hours"],
    ],
    images: [
      "assets/img/real/ck-one-1.webp",
      "assets/img/real/ck-one-2.webp",
      "assets/img/real/ck-one-3.webp",
    ],
    tags: ["عطر", "ck one", "calvin klein", "perfume"],
    description:
      "عطر CK One بريحة حمضية منعشة للجنسين، مناسب للنهار والشغل. 100 مل أوريجنال.",
    description_en:
      "CK One is a fresh citrus unisex scent for daytime and the office. 100ml, original.",
    demo: true,
  },
  {
    id: "coco-noir",
    name: "عطر شانيل Coco Noir 100 مل",
    name_en: "Chanel Coco Noir 100ml",
    category: "personal",
    brand: "chanel",
    price: 6450,
    old_price: null,
    stock: 5,
    rating: 4.8,
    reviews: 187,
    specs: [
      ["الحجم", "100 مل", "Size", "100ml"],
      ["العائلة", "شرقي خشبي", "Family", "Woody oriental"],
      ["الاستخدام", "مسائي", "Use", "Evening"],
      ["الثبات", "8-10 ساعات", "Longevity", "8-10 hours"],
    ],
    images: [
      "assets/img/real/coco-noir-1.webp",
      "assets/img/real/coco-noir-2.webp",
      "assets/img/real/coco-noir-3.webp",
    ],
    tags: ["عطر", "شانيل", "coco noir", "chanel"],
    description:
      "Coco Noir بريحة خشبية شرقية دافية، بتليق أكتر في المناسبات والمسا. 100 مل.",
    description_en:
      "Coco Noir is a warm woody oriental that suits evenings and occasions. 100ml.",
    demo: true,
  },
  {
    id: "olay-wash",
    name: "غسول جسم أولاي بزبدة الشيا 700 مل",
    name_en: "Olay Shea Butter Body Wash 700ml",
    category: "personal",
    brand: "olay",
    price: 649,
    old_price: 799,
    stock: 30,
    rating: 4.4,
    reviews: 265,
    specs: [
      ["الحجم", "700 مل", "Size", "700ml"],
      ["المكونات", "زبدة الشيا", "Key ingredient", "Shea butter"],
      ["نوع البشرة", "جافة وعادية", "Skin type", "Dry and normal"],
      ["الرغوة", "غنية", "Lather", "Rich"],
    ],
    images: [
      "assets/img/real/olay-wash-1.webp",
      "assets/img/real/olay-wash-2.webp",
      "assets/img/real/olay-wash-3.webp",
    ],
    tags: ["غسول", "أولاي", "olay", "body wash"],
    description:
      "غسول جسم بزبدة الشيا للبشرة الجافة، رغوته كتير وبيطلع من غير شد. عبوة 700 مل.",
    description_en:
      "A shea butter body wash for dry skin with a rich lather and no tight feeling afterwards. 700ml.",
    demo: true,
  },
  {
    id: "apple-watch-s4",
    name: "ساعة أبل ووتش سيريس 4 ذهبي 44 مم",
    name_en: "Apple Watch Series 4 Gold 44mm",
    category: "watches",
    brand: "apple",
    price: 17500,
    old_price: 19500,
    stock: 4,
    rating: 4.5,
    reviews: 96,
    specs: [
      ["المقاس", "44 مم", "Size", "44mm"],
      ["الشاشة", "Retina دائمة العرض", "Display", "Retina, always relevant"],
      ["الصحة", "ECG ونبض", "Health", "ECG and heart rate"],
      ["المقاومة", "ماء 50 متر", "Water", "50m water resistant"],
    ],
    images: [
      "assets/img/real/apple-watch-s4-1.webp",
      "assets/img/real/apple-watch-s4-2.webp",
      "assets/img/real/apple-watch-s4-3.webp",
    ],
    tags: ["ساعة", "apple watch", "ساعة ذكية", "smartwatch"],
    description:
      "أبل ووتش سيريس 4 مقاس 44 مم بإطار ذهبي، بتقيس النبض وتعمل ECG وتستقبل إشعارات الموبايل.",
    description_en:
      "Apple Watch Series 4, 44mm gold case, with heart-rate, ECG and phone notifications.",
    demo: true,
  },
  {
    id: "longines-master",
    name: "لونجين ماستر كولكشن أوتوماتيك",
    name_en: "Longines Master Collection Automatic",
    category: "watches",
    brand: "longines",
    price: 74900,
    old_price: null,
    stock: 2,
    rating: 4.9,
    reviews: 41,
    specs: [
      ["الحركة", "أوتوماتيك سويسري", "Movement", "Swiss automatic"],
      ["السوار", "جلد طبيعي", "Strap", "Genuine leather"],
      ["المقاومة", "ماء 30 متر", "Water", "30m water resistant"],
      ["الضمان", "5 سنوات", "Warranty", "5 years"],
    ],
    images: [
      "assets/img/real/longines-master-1.webp",
      "assets/img/real/longines-master-2.webp",
      "assets/img/real/longines-master-3.webp",
    ],
    tags: ["ساعة", "لونجين", "longines", "automatic"],
    description:
      "لونجين ماستر كولكشن أوتوماتيك بمينا أبيض وسوار جلد، ساعة رسمية بضمان 5 سنين.",
    description_en:
      "Longines Master Collection automatic with a white dial and leather strap; a formal watch with a five-year warranty.",
    demo: true,
  },
  {
    id: "leather-watch",
    name: "ساعة بسوار جلد بني كلاسيك",
    name_en: "Classic Brown Leather Strap Watch",
    category: "watches",
    brand: "dukkan",
    price: 4450,
    old_price: 5200,
    stock: 12,
    rating: 4.3,
    reviews: 154,
    specs: [
      ["الحركة", "كوارتز", "Movement", "Quartz"],
      ["السوار", "جلد بني", "Strap", "Brown leather"],
      ["المقاس", "40 مم", "Size", "40mm"],
      ["المقاومة", "ماء 30 متر", "Water", "30m water resistant"],
    ],
    images: [
      "assets/img/real/leather-watch-1.webp",
      "assets/img/real/leather-watch-2.webp",
      "assets/img/real/leather-watch-3.webp",
    ],
    tags: ["ساعة", "جلد", "classic watch", "كوارتز"],
    description:
      "ساعة كلاسيك بسوار جلد بني ومينا بسيط، تنفع شغل ولبس يومي.",
    description_en:
      "A classic watch with a brown leather strap and a clean dial for work or everyday wear.",
    demo: true,
  },
  {
    id: "white-backpack",
    name: "شنطة ظهر جلد صناعي أبيض",
    name_en: "White Faux Leather Backpack",
    category: "accessories",
    brand: "urban",
    price: 1950,
    old_price: 2400,
    stock: 8,
    rating: 4.4,
    reviews: 132,
    specs: [
      ["السعة", "18 لتر", "Capacity", "18L"],
      ["الخامة", "جلد صناعي", "Material", "Faux leather"],
      ["جيوب", "جيب لاب توب 14 بوصة", "Pockets", "14in laptop sleeve"],
      ["السحاب", "معدن", "Zip", "Metal"],
    ],
    images: [
      "assets/img/real/white-backpack-1.webp",
      "assets/img/real/white-backpack-2.webp",
      "assets/img/real/white-backpack-3.webp",
    ],
    tags: ["شنطة", "backpack", "حقيبة", "ظهر"],
    description:
      "شنطة ظهر بيضاء من الجلد الصناعي بجيب داخلي للاب توب 14 بوصة وسحاب معدن.",
    description_en:
      "A white faux-leather backpack with a 14in laptop sleeve and metal zips.",
    demo: true,
  },
  {
    id: "black-handbag",
    name: "شنطة يد نسائية سوداء",
    name_en: "Black Women's Handbag",
    category: "accessories",
    brand: "urban",
    price: 2950,
    old_price: null,
    stock: 6,
    rating: 4.5,
    reviews: 88,
    specs: [
      ["الخامة", "جلد صناعي", "Material", "Faux leather"],
      ["المقاس", "28 × 20 سم", "Size", "28 x 20cm"],
      ["السوار", "يد + حزام كتف", "Straps", "Handle + shoulder strap"],
      ["الجيوب", "2 داخلي", "Pockets", "2 inside"],
    ],
    images: [
      "assets/img/real/black-handbag-1.webp",
      "assets/img/real/black-handbag-2.webp",
      "assets/img/real/black-handbag-3.webp",
    ],
    tags: ["شنطة", "handbag", "نسائية", "حقيبة"],
    description:
      "شنطة يد سوداء بحزام كتف قابل للفك، جواها جيبين وسحاب محكم.",
    description_en:
      "A black handbag with a detachable shoulder strap, two inside pockets and a secure zip.",
    demo: true,
  },
  {
    id: "black-sunglasses",
    name: "نظارة شمس بولارايزد سوداء",
    name_en: "Black Polarised Sunglasses",
    category: "accessories",
    brand: "shades",
    price: 1450,
    old_price: 1800,
    stock: 25,
    rating: 4.2,
    reviews: 176,
    specs: [
      ["العدسة", "بولارايزد UV400", "Lens", "Polarised UV400"],
      ["الإطار", "أسيتات", "Frame", "Acetate"],
      ["الشكل", "مربع", "Shape", "Square"],
      ["العلبة", "كيس + علبة", "Case", "Pouch and case"],
    ],
    images: [
      "assets/img/real/black-sunglasses-1.webp",
      "assets/img/real/black-sunglasses-2.webp",
      "assets/img/real/black-sunglasses-3.webp",
    ],
    tags: ["نظارة", "شمس", "sunglasses", "polarized"],
    description:
      "نظارة شمس بعدسات بولارايزد UV400 بتقلل الانبهار في الشمس، مع علبة وكيس.",
    description_en:
      "Sunglasses with polarised UV400 lenses that cut glare, with a case and pouch.",
    demo: true,
  },
];

/* ==== core.js ==== */
/* ==========================================================================
   دكان — Core: helpers, i18n, state, catalog access, search index
   ========================================================================== */
(function () {
  "use strict";

  const CFG = window.DUKKAN_CONFIG;
  const KEY = CFG.storageKeys;

  /* ---------- tiny DOM helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const el = (tag, attrs = {}, html) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (v === null || v === undefined || v === false) return;
      if (k === "class") node.className = v;
      else if (k === "dataset") Object.assign(node.dataset, v);
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    });
    if (html !== undefined) node.innerHTML = html;
    return node;
  };
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* ---------- image loading / broken states ---------- */
  const markImg = (img, cls) => {
    img.classList.remove(cls === "is-loaded" ? "is-failed" : "is-loaded");
    img.classList.add(cls);
  };
  document.addEventListener("load", (e) => {
    if (e.target && e.target.tagName === "IMG") markImg(e.target, "is-loaded");
  }, true);
  document.addEventListener("error", (e) => {
    if (e.target && e.target.tagName === "IMG") markImg(e.target, "is-failed");
  }, true);
  const sweepImgs = () =>
    $$("img").forEach((img) => {
      if (img.complete) markImg(img, img.naturalWidth ? "is-loaded" : "is-failed");
    });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sweepImgs);
  else sweepImgs();

  const debounce = (fn, ms = 180) => {
    let id;
    return (...a) => {
      clearTimeout(id);
      id = setTimeout(() => fn(...a), ms);
    };
  };
  const safeParse = (raw, fallback) => {
    try {
      const v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  };

  /* ---------- language ---------- */
  /* One place that touches web storage. Private mode, blocked cookies and a
     full quota all fall back to memory, so the cart and the wishlist keep
     working for the visit instead of throwing on first write. */
  const mem = new Map();
  const store = {
    get(k) {
      try {
        const v = localStorage.getItem(k);
        if (v != null) return v;
      } catch (e) {}
      return mem.has(k) ? mem.get(k) : null;
    },
    set(k, v) {
      mem.set(k, String(v));
      try {
        localStorage.setItem(k, String(v));
        return true;
      } catch (e) {
        return false;
      }
    },
    remove(k) {
      mem.delete(k);
      try {
        localStorage.removeItem(k);
      } catch (e) {}
    },
    available() {
      try {
        localStorage.setItem("__dk_probe", "1");
        localStorage.removeItem("__dk_probe");
        return true;
      } catch (e) {
        return false;
      }
    },
  };

  let lang = store.get(KEY.lang) === "en" ? "en" : "ar";
  const isRTL = () => lang === "ar";
  const t = (ar, en) => (lang === "en" ? en : ar);
  const L = (obj, base) => (lang === "en" ? obj[base + "_en"] || obj[base] : obj[base]);

  function applyLang(next, opts = {}) {
    lang = next === "en" ? "en" : "ar";
    store.set(KEY.lang, lang);
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("is-en", lang === "en");

    $$("[data-i18n]").forEach((node) => {
      if (!node.dataset.arText && node.dataset.arText !== "") {
        node.dataset.arText = node.innerHTML;
      }
      const en = node.dataset.en;
      node.innerHTML = lang === "en" && en ? en : node.dataset.arText;
    });
    $$("[data-en-placeholder]").forEach((node) => {
      if (node.dataset.arPlaceholder === undefined) node.dataset.arPlaceholder = node.getAttribute("placeholder") || "";
      node.setAttribute("placeholder", lang === "en" ? node.dataset.enPlaceholder : node.dataset.arPlaceholder);
    });
    $$("[data-en-aria-label]").forEach((node) => {
      if (node.dataset.arAriaLabel === undefined) node.dataset.arAriaLabel = node.getAttribute("aria-label") || "";
      node.setAttribute("aria-label", lang === "en" ? node.dataset.enAriaLabel : node.dataset.arAriaLabel);
    });
    $$("[data-en-title]").forEach((node) => {
      if (node.dataset.arTitle === undefined) node.dataset.arTitle = node.getAttribute("title") || "";
      node.setAttribute("title", lang === "en" ? node.dataset.enTitle : node.dataset.arTitle);
    });
    $$("[data-lang-btn]").forEach((b) => {
      b.textContent = lang === "ar" ? "EN" : "ع";
      b.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    });
    document.title = document.title.replace(/\s*\|\s*Dukkan$/, "") + (lang === "en" ? "" : "");
    if (!opts.silent) {
      document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
    }
  }

  /* ---------- money ---------- */
  const fmt = new Intl.NumberFormat("en-US");
  /* delivery zone for a governorate: fees, ETA and the carrier note */
  /* canonical product URL: static page under /p/ so crawlers get real HTML.
     Pages generated inside /p/ carry data-root="../" on <body>. */
  function productUrl(id) {
    const root = (document.body && document.body.dataset && document.body.dataset.root) || "";
    return root + "p/" + encodeURIComponent(id) + ".html";
  }

  function zoneFor(gov) {
    const zones = (CFG.deliveryZones || []);
    const hit = zones.find((z) => (z.governorates || []).indexOf(gov) >= 0);
    return hit || zones[zones.length - 1] || null;
  }

  function money(value, opts = {}) {
    const n = Number(value) || 0;
    const cur = lang === "en" ? CFG.money.currencyEn : CFG.money.currencyAr;
    const num = fmt.format(Math.round(n));
    return opts.plain ? num : num + " " + cur;
  }
  function discountPct(p) {
    if (!p.old_price || p.old_price <= p.price) return 0;
    return Math.round((1 - p.price / p.old_price) * 100);
  }

  /* ---------- storage-backed collections ---------- */
  function readList(key) {
    const v = safeParse(store.get(key), []);
    return Array.isArray(v) ? v : [];
  }
  function writeList(key, list) {
    store.set(key, JSON.stringify(list));
  }
  const bus = new EventTarget();
  const emit = (name, detail) => bus.dispatchEvent(new CustomEvent(name, { detail }));

  const cart = {
    items() {
      return readList(KEY.cart).filter((i) => i && i.id && i.qty > 0);
    },
    count() {
      return this.items().reduce((s, i) => s + i.qty, 0);
    },
    /* never let the cart hold more than the shelf does: an imported catalogue
       can say stock 0 for a product that is already in someone's cart */
    add(id, qty = 1) {
      const p = productById(id);
      const max = p ? Math.max(0, Number(p.stock) || 0) : 0;
      const list = readList(KEY.cart);
      const found = list.find((i) => i.id === id);
      const want = (found ? found.qty : 0) + Math.max(1, Number(qty) || 1);
      const capped = Math.min(want, max);
      if (capped <= 0) {
        emit("cart:change");
        return this.count();
      }
      if (found) found.qty = capped;
      else list.push({ id, qty: capped });
      writeList(KEY.cart, list);
      emit("cart:change");
      return this.count();
    },
    setQty(id, qty) {
      const list = readList(KEY.cart);
      const found = list.find((i) => i.id === id);
      if (!found) return;
      const p = productById(id);
      const max = p ? Math.max(0, Number(p.stock) || 0) : 0;
      if (qty <= 0) {
        writeList(KEY.cart, list.filter((i) => i.id !== id));
      } else {
        found.qty = Math.min(Math.floor(Number(qty) || 1), max || 1);
        writeList(KEY.cart, list);
      }
      emit("cart:change");
    },
    remove(id) {
      writeList(KEY.cart, readList(KEY.cart).filter((i) => i.id !== id));
      emit("cart:change");
    },
    clear() {
      writeList(KEY.cart, []);
      emit("cart:change");
    },
    detailed() {
      const products = getCatalog();
      return this.items()
        .map((i) => {
          const p = products.find((x) => x.id === i.id);
          return p ? { ...i, product: p, line: p.price * i.qty } : null;
        })
        .filter(Boolean);
    },
    subtotal() {
      return this.detailed().reduce((s, i) => s + i.line, 0);
    },
    /* the delivery fee is a per-zone merchant setting: pass the chosen
       governorate so the summary matches what the courier zone actually costs */
    shipping(governorate) {
      const sub = this.subtotal();
      if (!sub) return 0;
      if (sub >= (CFG.money.freeShippingOver || 0)) return 0;
      const zone = governorate ? zoneFor(governorate) : null;
      const fee = zone && typeof zone.fee === "number" ? zone.fee : CFG.money.shippingFlat;
      return fee + (CFG.money.codFee || 0) * 0;
    },
    total(governorate) {
      return this.subtotal() + this.shipping(governorate);
    },
  };

  const wishlist = {
    ids() {
      return readList(KEY.wishlist);
    },
    has(id) {
      return this.ids().includes(id);
    },
    toggle(id) {
      const list = readList(KEY.wishlist);
      const i = list.indexOf(id);
      if (i >= 0) list.splice(i, 1);
      else list.push(id);
      writeList(KEY.wishlist, list);
      emit("wishlist:change");
      return i < 0;
    },
    remove(id) {
      writeList(KEY.wishlist, readList(KEY.wishlist).filter((x) => x !== id));
      emit("wishlist:change");
    },
  };

  const compare = {
    ids() {
      return readList(KEY.compare);
    },
    has(id) {
      return this.ids().includes(id);
    },
    toggle(id) {
      const list = readList(KEY.compare);
      const i = list.indexOf(id);
      if (i >= 0) {
        list.splice(i, 1);
        writeList(KEY.compare, list);
        emit("compare:change");
        return false;
      }
      if (list.length >= CFG.shop.compareLimit) {
        ui.toast(t("المقارنة بتاخد 4 منتجات بس", "You can compare up to 4 products"), "warn");
        return false;
      }
      list.push(id);
      writeList(KEY.compare, list);
      emit("compare:change");
      return true;
    },
    remove(id) {
      writeList(KEY.compare, readList(KEY.compare).filter((x) => x !== id));
      emit("compare:change");
    },
    clear() {
      writeList(KEY.compare, []);
      emit("compare:change");
    },
  };

  const orders = {
    all() {
      return readList(KEY.orders);
    },
    add(order) {
      const list = readList(KEY.orders);
      list.unshift(order);
      writeList(KEY.orders, list.slice(0, 20));
      emit("orders:change");
      return order;
    },
    find(number, phone) {
      /* an order number alone must never reveal a buyer: the last 9 digits of
         the phone are required, and a short phone is treated as no match */
      const norm = (s) => String(s || "").replace(/[^0-9]/g, "");
      const want = norm(phone).slice(-9);
      if (want.length < 9) return undefined;
      return this.all().find(
        (o) => o.number === String(number).trim().toUpperCase() && norm(o.phone).slice(-9) === want
      );
    },
    /* the browser that just placed this order may open its confirmation
       without retyping the phone; every other browser must prove the phone */
    markOwn(number) {
      try {
        sessionStorage.setItem("dukkan:own-order", String(number));
      } catch (e) {}
    },
    own(number) {
      try {
        if (sessionStorage.getItem("dukkan:own-order") !== String(number)) return undefined;
      } catch (e) {
        return undefined;
      }
      return this.all().find((o) => o.number === String(number));
    },
    remove(number) {
      const list = readList(KEY.orders).filter((o) => o.number !== number);
      writeList(KEY.orders, list);
      emit("orders:change");
    },
  };

  /* ---------- catalog ---------- */
  /* One normalisation pass for the whole app: prices, stock, ratings and lists
     are coerced to the types every consumer expects, so no view has to defend
     against a row that came from a spreadsheet cell. Cached until the imported
     catalogue changes. */
  function normaliseRow(p) {
    const num = (v, d) => {
      const n = Number(String(v == null ? "" : v).replace(/[^0-9.\-]/g, ""));
      return Number.isFinite(n) ? n : d;
    };
    const asList = (v) =>
      Array.isArray(v) ? v.filter((x) => x != null && x !== "") : String(v || "").split(",").map((x) => x.trim()).filter(Boolean);
    return Object.assign({}, p, {
      id: String(p.id || "").trim(),
      name: String(p.name || p.name_en || "").trim(),
      price: num(p.price, 0),
      old_price: p.old_price == null || p.old_price === "" ? null : num(p.old_price, null),
      stock: Math.max(0, num(p.stock, 0)),
      rating: Math.min(5, Math.max(0, num(p.rating, 0))),
      reviews: Math.max(0, num(p.reviews, 0)),
      images: asList(p.images).length ? asList(p.images) : asList(p.image),
      tags: asList(p.tags).map(String),
      specs: Array.isArray(p.specs) ? p.specs : [],
      demo: p.demo !== false,
    });
  }
  let catCache = null;
  let catKey = null;
  function getCatalog() {
    const raw = store.get(KEY.catalogOverride);
    const key = raw ? "o:" + raw.length + ":" + raw.slice(0, 48) : "f";
    if (catCache && catKey === key) return catCache;
    const override = safeParse(raw, null);
    const list =
      override && Array.isArray(override.products) && override.products.length ? override.products : window.DUKKAN_CATALOG || [];
    catCache = list.map(normaliseRow);
    catKey = key;
    return catCache;
  }
  function catalogSource() {
    return store.get(KEY.catalogOverride) ? "local-override" : "file";
  }
  const productById = (id) => getCatalog().find((p) => p.id === id) || null;
  const categoryById = (id) => (window.DUKKAN_CATEGORIES || []).find((c) => c.id === id) || { id, ar: id, en: id };
  const brandById = (id) => (window.DUKKAN_BRANDS || []).find((b) => b.id === id) || { id, ar: id, en: id };
  const catName = (id) => (lang === "en" ? categoryById(id).en : categoryById(id).ar);
  const brandName = (id) => (lang === "en" ? brandById(id).en : brandById(id).ar);
  const pName = (p) => (lang === "en" ? p.name_en || p.name : p.name);
  const pDesc = (p) => (lang === "en" ? p.description_en || p.description : p.description);
  const specPair = (row) => (lang === "en" ? [row[2] || row[0], row[3] || row[1]] : [row[0], row[1]]);

  /* ---------- search index ---------- */
  const AR_DIACRITICS = /[\u064B-\u0652\u0670\u0640]/g;
  function normalize(str) {
    return String(str || "")
      .toLowerCase()
      .replace(AR_DIACRITICS, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  let INDEX = null;
  let INDEX_VERSION = null;
  function buildIndex() {
    const products = getCatalog();
    const version = catalogSource() + ":" + products.length + ":" + (window.DUKKAN_CATALOG_META || {}).version;
    if (INDEX && INDEX_VERSION === version) return INDEX;
    const docs = products.map((p, i) => {
      const hay = normalize(
        [p.name, p.name_en, p.brand, brandName(p.brand), brandById(p.brand).en, p.category, categoryById(p.category).ar, categoryById(p.category).en, (p.tags || []).join(" "), p.sku, p.id].join(" ")
      );
      return {
        i,
        p,
        hay,
        tokens: hay.split(" ").filter(Boolean),
        weight: 1 + (p.rating || 0) / 10,
      };
    });
    INDEX = { docs, products };
    INDEX_VERSION = version;
    return INDEX;
  }

  /** Ranked search: every query token must appear (prefix match allowed),
   *  exact-name hits and better-rated products float up. */
  function search(query, opts = {}) {
    const { docs } = buildIndex();
    const q = normalize(query);
    if (!q) return docs.map((d) => d.p);
    const terms = q.split(" ").filter(Boolean);
    const scored = [];
    for (const d of docs) {
      let score = 0;
      let matchedAll = true;
      for (const term of terms) {
        let best = 0;
        for (const tok of d.tokens) {
          if (tok === term) {
            best = Math.max(best, 3);
          } else if (tok.startsWith(term) && term.length >= 2) {
            best = Math.max(best, 2);
          } else if (term.length >= 3 && tok.includes(term)) {
            best = Math.max(best, 1);
          }
        }
        if (!best) {
          matchedAll = false;
          break;
        }
        score += best;
      }
      if (!matchedAll) continue;
      if (d.hay.includes(q)) score += 2;
      scored.push({ p: d.p, score: score * d.weight });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.map((s) => s.p);
  }

  /* ---------- UI bits ---------- */
  const ui = {
    toast(message, kind = "ok", ms = 2600) {
      let host = $(".toasts");
      if (!host) {
        host = el("div", { class: "toasts", role: "status", "aria-live": "polite" });
        document.body.appendChild(host);
      }
      const icons = {
        ok: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 6 9 17l-5-5"/></svg>',
        warn: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg>',
        bad: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6m0-6 6 6"/></svg>',
      };
      const node = el("div", { class: "toast" }, (icons[kind] || icons.ok) + "<span>" + esc(message) + "</span>");
      host.appendChild(node);
      setTimeout(() => {
        node.classList.add("is-out");
        setTimeout(() => node.remove(), 220);
      }, ms);
    },
    stars(rating) {
      const full = Math.round((Number(rating) || 0) * 2) / 2;
      let out = "";
      for (let i = 1; i <= 5; i++) {
        const fill = full >= i ? "currentColor" : full >= i - 0.5 ? "url(#half)" : "none";
        out += `<svg viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.4-5.8-3-5.8 3 1.1-6.4L2.6 9.4l6.5-.9Z"/></svg>`;
      }
      return '<span class="stars" aria-hidden="true">' + out + "</span>";
    },
    stockLine(p) {
      if (p.stock <= 0) return '<span class="stock-line out"><span class="dot"></span>' + t("غير متوفر", "Out of stock") + "</span>";
      if (p.stock <= CFG.shop.lowStockAt)
        return '<span class="stock-line low"><span class="dot"></span>' + t("آخر " + p.stock + " قطع", "Only " + p.stock + " left") + "</span>";
      return '<span class="stock-line"><span class="dot"></span>' + t("متوفر", "In stock") + "</span>";
    },
    productCard(p, opts = {}) {
      const off = discountPct(p);
      const inWish = wishlist.has(p.id);
      const inComp = compare.has(p.id);
      const out = p.stock <= 0;
      const flags = [];
      if (off) flags.push('<span class="badge badge--sale">-' + off + "%</span>");
      if (out) flags.push('<span class="badge badge--out">' + t("نفد", "Sold out") + "</span>");
      if (!out && p.stock <= CFG.shop.lowStockAt) flags.push('<span class="badge badge--brand">' + t("آخر قطع", "Low stock") + "</span>");

      return `
      <article class="pcard reveal" data-id="${esc(p.id)}">
        <div class="pcard__media">
          <div class="pcard__flags">${flags.join("")}</div>
          <div class="pcard__tools">
            <button class="pcard__tool ${inWish ? "is-on" : ""}" data-wish="${esc(p.id)}" aria-pressed="${inWish}"
              aria-label="${t("أضف للمفضلة", "Add to wishlist")}" data-en-aria-label="Add to wishlist">
              <svg class="icon" viewBox="0 0 24 24" fill="${inWish ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.7-7.6 1.1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>
            </button>
            <button class="pcard__tool ${inComp ? "is-on" : ""}" data-compare="${esc(p.id)}" aria-pressed="${inComp}"
              aria-label="${t("أضف للمقارنة", "Add to compare")}" data-en-aria-label="Add to compare">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10m6 10V4m6 16v-7m4 7H2"/></svg>
            </button>
          </div>
          <img src="${esc(p.images[0])}" alt="${esc(pName(p))}" loading="lazy" width="600" height="600" />
        </div>
        <div class="pcard__body">
          <span class="pcard__brand">${esc(brandName(p.brand))}</span>
          <h3 class="pcard__title"><a href="${productUrl(p.id)}">${esc(pName(p))}</a></h3>
          <div class="pcard__rate">${ui.stars(p.rating)} <span>${p.rating.toFixed(1)} (${p.reviews})</span></div>
          <div class="pcard__price">
            <span class="price">${money(p.price)}</span>
            ${p.old_price ? '<span class="price--old">' + money(p.old_price) + "</span>" : ""}
          </div>
        </div>
        <div class="pcard__foot">
          <button class="btn btn--soft btn--sm pcard__add" data-add="${esc(p.id)}" ${out ? "disabled" : ""}>
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M6 6 5 3H2"/></svg>
            ${out ? t("نفد المخزون", "Sold out") : t("أضف للسلة", "Add to cart")}
          </button>
        </div>
      </article>`;
    },
  };

  /* ---------- expose ---------- */
  window.DK = {
    CFG,
    $,
    $$,
    el,
    esc,
    debounce,
    safeParse,
    t,
    L,
    lang: () => lang,
    isRTL,
    applyLang,
    money,
    zoneFor,
    productUrl,
    store,
    discountPct,
    cart,
    wishlist,
    compare,
    orders,
    bus,
    getCatalog,
    catalogSource,
    productById,
    categoryById,
    brandById,
    catName,
    brandName,
    pName,
    pDesc,
    specPair,
    normalize,
    search,
    buildIndex,
    ui,
  };
})();

/* ==== ui.js ==== */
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

/* ==== pages.js ==== */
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
            <b style="color:var(--text)">${esc(r.name)}</b> · ${esc(en ? r.cityEn || r.city : r.city)}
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

/* ==== pages-shop.js ==== */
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

/* ==== assistant.js ==== */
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
