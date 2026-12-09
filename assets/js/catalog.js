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
  { id: "home", ar: "أدوات منزلية", en: "Home", icon: "home" },
  { id: "kitchen", ar: "مطبخ", en: "Kitchen", icon: "cup" },
  { id: "personal", ar: "عناية شخصية", en: "Personal care", icon: "sparkle" },
  { id: "sport", ar: "رياضة", en: "Sports", icon: "dumbbell" },
  { id: "kids", ar: "أطفال", en: "Kids", icon: "star" },
];

window.DUKKAN_BRANDS = [
  { id: "anker", ar: "أنكر", en: "Anker" },
  { id: "oraimo", ar: "أورايمو", en: "Oraimo" },
  { id: "ugreen", ar: "يوجرين", en: "Ugreen" },
  { id: "philips", ar: "فيليبس", en: "Philips" },
  { id: "xiaomi", ar: "شاومي", en: "Xiaomi" },
  { id: "baseus", ar: "باسيوس", en: "Baseus" },
];

window.DUKKAN_CATALOG_META = {
  version: "1.0.0",
  updated: "2026-12-09",
  currency: "EGP",
  count: 12,
  note: "Demo data. Replace through admin.html or by editing this file.",
};

window.DUKKAN_CATALOG = [
  {
    id: "ank-q30",
    sku: "ANK-Q30-BK",
    name: "سماعة أنكر Soundcore Life Q30 لاسلكية بعزل الضوضاء",
    name_en: "Anker Soundcore Life Q30 Wireless Noise-Cancelling Headphones",
    category: "electronics",
    brand: "anker",
    price: 2650,
    old_price: 3200,
    stock: 14,
    rating: 4.7,
    reviews: 213,
    specs: [
      ["نوع الاتصال", "بلوتوث 5.0", "Connectivity", "Bluetooth 5.0"],
      ["عمر البطارية", "حتى 40 ساعة", "Battery life", "Up to 40 hours"],
      ["عزل الضوضاء", "نشط، 3 أوضاع", "Noise cancelling", "Active, 3 modes"],
      ["الوزن", "260 جرام", "Weight", "260 g"],
    ],
    images: [
      "assets/img/p/ank-q30-1.svg",
      "assets/img/p/ank-q30-2.svg",
      "assets/img/p/ank-q30-3.svg",
    ],
    tags: ["سماعة", "هيدفون", "بلوتوث", "عزل ضوضاء", "headphones", "anc", "anker"],
    description:
      "سماعة رأس لاسلكية بصوت غني وعزل ضوضاء نشط بثلاثة أوضاع، مناسبة للمواصلات والشغل من البيت. البطارية تكفي أسبوع شغل كامل، والإطار خفيف ومريح على مدار اليوم.",
    description_en:
      "Wireless over-ear headphones with rich sound and three-mode active noise cancelling. The battery lasts a full work week, and the lightweight frame stays comfortable all day.",
    demo: true,
  },
  {
    id: "ora-pb20",
    sku: "ORA-PB-20K",
    name: "باور بانك أورايمو 20000 مللي أمبير شحن سريع",
    name_en: "Oraimo 20000mAh Fast-Charging Power Bank",
    category: "electronics",
    brand: "oraimo",
    price: 899,
    old_price: 1150,
    stock: 32,
    rating: 4.5,
    reviews: 148,
    specs: [
      ["السعة", "20000 مللي أمبير", "Capacity", "20000 mAh"],
      ["قدرة الشحن", "22.5 واط", "Output", "22.5 W"],
      ["عدد المنافذ", "2 USB-A + 1 USB-C", "Ports", "2 USB-A + 1 USB-C"],
      ["الشاشة", "نسبة البطارية الرقمية", "Display", "Digital battery percentage"],
    ],
    images: [
      "assets/img/p/ora-pb20-1.svg",
      "assets/img/p/ora-pb20-2.svg",
      "assets/img/p/ora-pb20-3.svg",
    ],
    tags: ["باور بانك", "شاحن متنقل", "بطارية", "power bank", "charger"],
    description:
      "بطارية متنقلة 20000 مللي أمبير تشحن الموبايل أربع مرات تقريباً، بشاشة رقمية توضح النسبة المتبقية ومنفذ USB-C للشحن السريع.",
    description_en:
      "A 20000mAh power bank that refills a phone about four times, with a digital display for the remaining charge and a USB-C fast-charge port.",
    demo: true,
  },
  {
    id: "ugr-gan65",
    sku: "UGR-GAN-65",
    name: "شاحن يوجرين GaN 65 واط ثلاثي المنافذ",
    name_en: "Ugreen Nexode 65W GaN 3-Port Charger",
    category: "electronics",
    brand: "ugreen",
    price: 1290,
    old_price: null,
    stock: 8,
    rating: 4.8,
    reviews: 96,
    specs: [
      ["القدرة", "65 واط", "Power", "65 W"],
      ["المنافذ", "2 USB-C + 1 USB-A", "Ports", "2 USB-C + 1 USB-A"],
      ["التقنية", "GaN II", "Technology", "GaN II"],
      ["الحجم", "بحجم كف اليد", "Size", "Palm-sized"],
    ],
    images: [
      "assets/img/p/ugr-gan65-1.svg",
      "assets/img/p/ugr-gan65-2.svg",
      "assets/img/p/ugr-gan65-3.svg",
    ],
    tags: ["شاحن", "شاحن سريع", "gan", "usb-c", "charger", "laptop"],
    description:
      "شاحن صغير بقدرة 65 واط يشحن اللابتوب والموبايل والسماعة في نفس الوقت، بدل ثلاث شواحن في الشنطة.",
    description_en:
      "A palm-sized 65W charger that powers a laptop, a phone and earbuds at once instead of three bricks in your bag.",
    demo: true,
  },
  {
    id: "ora-freepods4",
    sku: "ORA-FP4-WH",
    name: "سماعات أذن أورايمو FreePods 4 لاسلكية",
    name_en: "Oraimo FreePods 4 True Wireless Earbuds",
    category: "electronics",
    brand: "oraimo",
    price: 1450,
    old_price: 1750,
    stock: 0,
    rating: 4.3,
    reviews: 311,
    specs: [
      ["نوع", "داخل الأذن", "Type", "In-ear"],
      ["عمر البطارية", "8 ساعات + 28 بالعلبة", "Battery", "8 h + 28 h with case"],
      ["مقاومة الماء", "IPX5", "Water resistance", "IPX5"],
      ["عزل الضوضاء", "ENC للمكالمات", "Noise cancelling", "ENC for calls"],
    ],
    images: [
      "assets/img/p/ora-freepods4-1.svg",
      "assets/img/p/ora-freepods4-2.svg",
      "assets/img/p/ora-freepods4-3.svg",
    ],
    tags: ["سماعات أذن", "إيربودز", "earbuds", "tws", "مكالمات"],
    description:
      "سماعات أذن خفيفة بصوت واضح وعزل ضوضاء للمكالمات، مع علبة شحن تكفي أسبوع استخدام.",
    description_en:
      "Light earbuds with clear sound and call noise cancelling, plus a charging case that lasts a week of use.",
    demo: true,
  },
  {
    id: "phi-vac",
    sku: "PHI-VAC-500",
    name: "مكنسة يدوية فيليبس 500 واط للسيارة والبيت",
    name_en: "Philips 500W Handheld Vacuum for Car and Home",
    category: "home",
    brand: "philips",
    price: 2350,
    old_price: null,
    stock: 6,
    rating: 4.2,
    reviews: 74,
    specs: [
      ["القدرة", "500 واط", "Power", "500 W"],
      ["سعة الوعاء", "0.5 لتر", "Dust capacity", "0.5 L"],
      ["الوزن", "1.6 كجم", "Weight", "1.6 kg"],
      ["الملحقات", "3 رؤوس شفط", "Accessories", "3 nozzles"],
    ],
    images: [
      "assets/img/p/phi-vac-1.svg",
      "assets/img/p/phi-vac-2.svg",
      "assets/img/p/phi-vac-3.svg",
    ],
    tags: ["مكنسة", "تنظيف", "سيارة", "vacuum", "cleaning"],
    description:
      "مكنسة يدوية قوية للسيارة والكنب والأماكن الضيقة، بثلاث رؤوس شفط وفلتر قابل للغسل.",
    description_en:
      "A strong handheld vacuum for the car, the sofa and tight corners, with three nozzles and a washable filter.",
    demo: true,
  },
  {
    id: "bas-lamp",
    sku: "BAS-LED-DSK",
    name: "مصباح مكتب LED قابل للشحن بثلاث درجات إضاءة",
    name_en: "Baseus Rechargeable LED Desk Lamp, 3 Light Modes",
    category: "home",
    brand: "baseus",
    price: 690,
    old_price: 850,
    stock: 40,
    rating: 4.4,
    reviews: 59,
    specs: [
      ["البطارية", "4000 مللي أمبير", "Battery", "4000 mAh"],
      ["درجات الإضاءة", "3 درجات + تعتيم", "Light modes", "3 modes + dimming"],
      ["مدة التشغيل", "حتى 12 ساعة", "Runtime", "Up to 12 hours"],
      ["الشحن", "USB-C", "Charging", "USB-C"],
    ],
    images: [
      "assets/img/p/bas-lamp-1.svg",
      "assets/img/p/bas-lamp-2.svg",
      "assets/img/p/bas-lamp-3.svg",
    ],
    tags: ["مصباح", "لمبة", "مكتب", "lamp", "led"],
    description:
      "مصباح مكتب بضوء دافئ وبارد وقابل للتعتيم، بيشتغل بالشحن وينفع للقراءة أو المذاكرة أو وقت انقطاع الكهرباء.",
    description_en:
      "A desk lamp with warm and cool light and dimming, rechargeable and useful for reading, studying or a power cut.",
    demo: true,
  },
  {
    id: "phi-blend",
    sku: "PHI-BLD-700",
    name: "خلاط يدوي فيليبس 700 واط مع وعاء ومضرب",
    name_en: "Philips 700W Hand Blender with Beaker and Whisk",
    category: "kitchen",
    brand: "philips",
    price: 1890,
    old_price: 2200,
    stock: 11,
    rating: 4.6,
    reviews: 132,
    specs: [
      ["القدرة", "700 واط", "Power", "700 W"],
      ["السرعات", "12 سرعة", "Speeds", "12"],
      ["الملحقات", "وعاء 1 لتر + مضرب", "Included", "1 L beaker + whisk"],
      ["المادة", "ستانلس ستيل", "Material", "Stainless steel"],
    ],
    images: [
      "assets/img/p/phi-blend-1.svg",
      "assets/img/p/phi-blend-2.svg",
      "assets/img/p/phi-blend-3.svg",
    ],
    tags: ["خلاط", "مطبخ", "blender", "عصير", "طبخ"],
    description:
      "خلاط يدوي بقوة 700 واط يفرم ويعجن ويخفق، مع وعاء مدرج ومضرب للكريمة. سهل التنظيف وسريع في الشغل اليومي.",
    description_en:
      "A 700W hand blender that chops, blends and whisks, with a measuring beaker and a cream whisk. Easy to clean and quick for everyday cooking.",
    demo: true,
  },
  {
    id: "xia-kettle",
    sku: "XIA-KTL-17",
    name: "غلاية كهربائية زجاج 1.7 لتر بإضاءة LED",
    name_en: "1.7L Glass Electric Kettle with LED Light",
    category: "kitchen",
    brand: "xiaomi",
    price: 1450,
    old_price: null,
    stock: 19,
    rating: 4.5,
    reviews: 87,
    specs: [
      ["السعة", "1.7 لتر", "Capacity", "1.7 L"],
      ["القدرة", "2200 واط", "Power", "2200 W"],
      ["المادة", "زجاج بوروسيليكات", "Body", "Borosilicate glass"],
      ["الحماية", "فصل تلقائي عند الغليان", "Safety", "Auto shut-off at boil"],
    ],
    images: [
      "assets/img/p/xia-kettle-1.svg",
      "assets/img/p/xia-kettle-2.svg",
      "assets/img/p/xia-kettle-3.svg",
    ],
    tags: ["غلاية", " kettle", "شاي", "مطبخ", "مياه"],
    description:
      "غلاية زجاج شفافة بإضاءة زرقاء وقت الغليان، تغلي في دقيقتين وتفصل لوحدها لما توصل للحرارة المطلوبة.",
    description_en:
      "A clear glass kettle that glows while boiling, ready in two minutes and switching itself off at temperature.",
    demo: true,
  },
  {
    id: "ora-tooth",
    sku: "ORA-TB-01",
    name: "فرشاة أسنان كهربائية أورايمو قابلة للشحن",
    name_en: "Oraimo Rechargeable Electric Toothbrush",
    category: "personal",
    brand: "oraimo",
    price: 1150,
    old_price: 1350,
    stock: 22,
    rating: 4.4,
    reviews: 66,
    specs: [
      ["أوضاع التنظيف", "5 أوضاع", "Modes", "5"],
      ["عمر البطارية", "حتى 30 يوم", "Battery", "Up to 30 days"],
      ["مقاومة الماء", "IPX7", "Water resistance", "IPX7"],
      ["رؤوس إضافية", "4 رؤوس", "Extra heads", "4"],
    ],
    images: [
      "assets/img/p/ora-tooth-1.svg",
      "assets/img/p/ora-tooth-2.svg",
      "assets/img/p/ora-tooth-3.svg",
    ],
    tags: ["فرشاة أسنان", "عناية", "toothbrush", "أسنان"],
    description:
      "فرشاة أسنان كهربائية بخمسة أوضاع ومؤقت ذكي كل 30 ثانية، مع أربع رؤوس إضافية وعلبة للسفر.",
    description_en:
      "An electric toothbrush with five modes and a 30-second timer, plus four extra heads and a travel case.",
    demo: true,
  },
  {
    id: "phi-dryer",
    sku: "PHI-DRY-2100",
    name: "مجفف شعر فيليبس 2100 واط بأيونات",
    name_en: "Philips 2100W Ionic Hair Dryer",
    category: "personal",
    brand: "philips",
    price: 1690,
    old_price: 1990,
    stock: 9,
    rating: 4.3,
    reviews: 104,
    specs: [
      ["القدرة", "2100 واط", "Power", "2100 W"],
      ["التقنية", "تدفق أيوني", "Technology", "Ionic airflow"],
      ["السرعات", "6 إعدادات حرارة وسرعة", "Settings", "6 heat/speed settings"],
      ["الملحقات", "مركز + ديفيوزر", "Included", "Concentrator + diffuser"],
    ],
    images: [
      "assets/img/p/phi-dryer-1.svg",
      "assets/img/p/phi-dryer-2.svg",
      "assets/img/p/phi-dryer-3.svg",
    ],
    tags: ["مجفف شعر", "سشوار", "hair dryer", "عناية"],
    description:
      "سشوار بقوة 2100 واط مع تدفق أيوني يقلل الكهرباء الساكنة، ومركز هواء للتصفيف السريع.",
    description_en:
      "A 2100W dryer with ionic airflow to cut static, plus a concentrator for quick styling.",
    demo: true,
  },
  {
    id: "bas-bag",
    sku: "BAS-BAG-25",
    name: "حقيبة ظهر رياضية مقاومة للماء 25 لتر",
    name_en: "Water-Resistant 25L Sports Backpack",
    category: "sport",
    brand: "baseus",
    price: 950,
    old_price: null,
    stock: 27,
    rating: 4.1,
    reviews: 41,
    specs: [
      ["السعة", "25 لتر", "Capacity", "25 L"],
      ["المادة", "بوليستر مقاوم للماء", "Material", "Water-resistant polyester"],
      ["جيب لابتوب", "حتى 15.6 بوصة", "Laptop sleeve", "Up to 15.6\""],
      ["الوزن", "780 جرام", "Weight", "780 g"],
    ],
    images: [
      "assets/img/p/bas-bag-1.svg",
      "assets/img/p/bas-bag-2.svg",
      "assets/img/p/bas-bag-3.svg",
    ],
    tags: ["شنطة", "حقيبة", "ظهر", "backpack", "رياضة", "جيم"],
    description:
      "شنطة ظهر عملية بجيوب كتير وجيب مبطن للابتوب، والخامة مقاومة للماء الخفيف. تنفع للجيم والشغل والسفر القصير.",
    description_en:
      "A practical backpack with plenty of pockets, a padded laptop sleeve and a water-resistant shell. Good for the gym, work and short trips.",
    demo: true,
  },
  {
    id: "ora-kidswatch",
    sku: "ORA-KW-GPS",
    name: "ساعة أطفال ذكية بتتبع GPS ومكالمات",
    name_en: "Kids Smart Watch with GPS Tracking and Calls",
    category: "kids",
    brand: "oraimo",
    price: 1250,
    old_price: 1490,
    stock: 13,
    rating: 4.0,
    reviews: 38,
    specs: [
      ["تتبع الموقع", "GPS + LBS", "Location", "GPS + LBS"],
      ["المكالمات", "اتصال بصوت واضح", "Calls", "Two-way voice calls"],
      ["مقاومة الماء", "IP67", "Water resistance", "IP67"],
      ["البطارية", "حتى 3 أيام", "Battery", "Up to 3 days"],
    ],
    images: [
      "assets/img/p/ora-kidswatch-1.svg",
      "assets/img/p/ora-kidswatch-2.svg",
      "assets/img/p/ora-kidswatch-3.svg",
    ],
    tags: ["ساعة أطفال", "gps", "kids watch", "تتبع", "أطفال"],
    description:
      "ساعة للأطفال بمكالمات صوتية وتتبع موقع، والأب والأم يقدروا يحددوا نطاق آمن ويستلموا تنبيه لو الطفل خرج منه.",
    description_en:
      "A kids watch with two-way calls and location tracking; parents can set a safe zone and get an alert when the child leaves it.",
    demo: true,
  },
];
