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
