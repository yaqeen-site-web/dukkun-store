/* ==========================================================================
   ترس — Demo catalog (12 products). Same schema as the platform default.
   Replace these rows with the merchant catalogue (or import a CSV from admin).
   ========================================================================== */
window.DUKKAN_CATEGORIES = [
  {
    "id": "parts",
    "ar": "قطع غيار",
    "en": "Spare parts",
    "icon": "gear"
  },
  {
    "id": "oils",
    "ar": "زيوت وشحوم",
    "en": "Oils and greases",
    "icon": "oil"
  },
  {
    "id": "batteries",
    "ar": "بطاريات",
    "en": "Batteries",
    "icon": "battery"
  },
  {
    "id": "accessories",
    "ar": "كماليات وإضاءة",
    "en": "Accessories and lighting",
    "icon": "plug"
  },
  {
    "id": "tools",
    "ar": "عدد وأدوات",
    "en": "Tools",
    "icon": "wrench"
  }
];

window.DUKKAN_BRANDS = [
  {
    "id": "bosch",
    "ar": "بوش",
    "en": "Bosch"
  },
  {
    "id": "mann",
    "ar": "مان",
    "en": "MANN"
  },
  {
    "id": "ngk",
    "ar": "إن جي كي",
    "en": "NGK"
  },
  {
    "id": "castrol",
    "ar": "كاسترول",
    "en": "Castrol"
  },
  {
    "id": "mobil",
    "ar": "موبيل",
    "en": "Mobil"
  },
  {
    "id": "varta",
    "ar": "فارتا",
    "en": "VARTA"
  },
  {
    "id": "exide",
    "ar": "إكسايد",
    "en": "Exide"
  },
  {
    "id": "hella",
    "ar": "هيلا",
    "en": "Hella"
  },
  {
    "id": "stanley",
    "ar": "ستانلي",
    "en": "Stanley"
  },
  {
    "id": "ters",
    "ar": "ترس",
    "en": "Ters"
  }
];

window.DUKKAN_CATALOG_META = {
  "nameAr": "ترس",
  "nameEn": "Ters",
  "taglineAr": "قطع غيار وإلكترونيات بالجملة",
  "taglineEn": "SPARE PARTS AND ELECTRONICS, WHOLESALE"
};

window.DUKKAN_CATALOG = [
  {
    "id": "bosch-oil-filter-p9022",
    "name": "فلتر زيت بوش P9022",
    "name_en": "Bosch Oil Filter P9022",
    "category": "parts",
    "brand": "bosch",
    "price": 320,
    "old_price": 380,
    "stock": 46,
    "rating": 4.7,
    "reviews": 132,
    "specs": [
      [
        "رقم القطعة",
        "P9022",
        "Part number",
        "P9022"
      ],
      [
        "يناسب",
        "تويوتا، نيسان، ميتسوبيشي",
        "Fits",
        "Toyota, Nissan, Mitsubishi"
      ],
      [
        "قطر الخيط",
        "M20 × 1.5",
        "Thread",
        "M20 × 1.5"
      ],
      [
        "صمام الالتفاف",
        "1.0 بار",
        "Bypass valve",
        "1.0 bar"
      ],
      [
        "الضمان",
        "6 شهور",
        "Warranty",
        "6 months"
      ]
    ],
    "images": [
      "assets/img/p/bosch-oil-filter-p9022-1.svg",
      "assets/img/p/bosch-oil-filter-p9022-2.svg",
      "assets/img/p/bosch-oil-filter-p9022-3.svg"
    ],
    "tags": [
      "فلتر زيت",
      "فلتر",
      "oil filter",
      "بوش",
      "bosch",
      "P9022",
      "تويوتا",
      "نيسان"
    ],
    "description": "فلتر زيت بوش بوسط ورقي كامل وصمام التفاف 1.0 بار، بيركب على معظم محركات 1.3 و1.6 في تويوتا ونيسان وميتسوبيشي. بيشيل الشوائب لحد 10 آلاف كم والعلبة متقفولة بالباركود.",
    "description_en": "Bosch oil filter with a full paper element and a 1.0 bar bypass valve, fitting most 1.3 and 1.6 engines from Toyota, Nissan and Mitsubishi. Rated for 10,000 km, sealed box with barcode.",
    "sku": "P9022",
    "demo": true
  },
  {
    "id": "mann-air-filter-c25114",
    "name": "فلتر هواء مان C25114",
    "name_en": "MANN Air Filter C25114",
    "category": "parts",
    "brand": "mann",
    "price": 480,
    "old_price": null,
    "stock": 30,
    "rating": 4.6,
    "reviews": 74,
    "specs": [
      [
        "رقم القطعة",
        "C25114",
        "Part number",
        "C25114"
      ],
      [
        "يناسب",
        "هيونداي إلنترا، كيا سيراتو",
        "Fits",
        "Hyundai Elantra, Kia Cerato"
      ],
      [
        "المقاس",
        "245 × 190 مم",
        "Size",
        "245 × 190 mm"
      ],
      [
        "الوسط",
        "ورق فاين بليتس",
        "Media",
        "Fine pleated paper"
      ],
      [
        "الضمان",
        "6 شهور",
        "Warranty",
        "6 months"
      ]
    ],
    "images": [
      "assets/img/p/mann-air-filter-c25114-1.svg",
      "assets/img/p/mann-air-filter-c25114-2.svg",
      "assets/img/p/mann-air-filter-c25114-3.svg"
    ],
    "tags": [
      "فلتر هواء",
      "فلتر",
      "air filter",
      "مان",
      "mann",
      "C25114",
      "هيونداي",
      "كيا"
    ],
    "description": "فلتر هواء مان بعدد بليتس عالي، بيقلل الأتربة اللي تدخل الموتور وبيحافظ على استهلاك البنزين. مخصص لهيونداي إلنترا وكيا سيراتو من 2016 وفوق.",
    "description_en": "MANN air filter with a high pleat count that cuts the dust reaching the engine and keeps fuel use steady. Specified for Hyundai Elantra and Kia Cerato from 2016 on.",
    "sku": "C25114",
    "demo": true
  },
  {
    "id": "bosch-brake-pads-front",
    "name": "طقم تيل فرامل أمامي بوش",
    "name_en": "Bosch Front Brake Pad Set",
    "category": "parts",
    "brand": "bosch",
    "price": 1450,
    "old_price": 1750,
    "stock": 12,
    "rating": 4.8,
    "reviews": 96,
    "specs": [
      [
        "رقم القطعة",
        "BP1234",
        "Part number",
        "BP1234"
      ],
      [
        "يناسب",
        "تويوتا كورولا 2014-2019",
        "Fits",
        "Toyota Corolla 2014-2019"
      ],
      [
        "الخامة",
        "سيراميك",
        "Compound",
        "Ceramic"
      ],
      [
        "عدد القطع",
        "4 قطع",
        "Pieces",
        "4 pads"
      ],
      [
        "الضمان",
        "سنة",
        "Warranty",
        "1 year"
      ]
    ],
    "images": [
      "assets/img/p/bosch-brake-pads-front-1.svg",
      "assets/img/p/bosch-brake-pads-front-2.svg",
      "assets/img/p/bosch-brake-pads-front-3.svg"
    ],
    "tags": [
      "تيل فرامل",
      "فرامل",
      "brake pads",
      "بوش",
      "bosch",
      "كورولا",
      "سيراميك"
    ],
    "description": "طقم تيل فرامل أمامي بوش سيراميك، 4 قطع مع حساس التآكل. فرملة أهدى وغبار أقل على الجنوط، ومطابق لمقاس الكورولا من 2014 لـ 2019.",
    "description_en": "Bosch ceramic front pad set, four pads with the wear sensor. Quieter braking and less dust on the rims, matched to the Corolla from 2014 to 2019.",
    "sku": "BP1234",
    "demo": true
  },
  {
    "id": "ngk-iridium-bkr6eix",
    "name": "بوجيهات إن جي كي إيريديوم (4 قطع)",
    "name_en": "NGK Iridium Spark Plugs (4)",
    "category": "parts",
    "brand": "ngk",
    "price": 980,
    "old_price": null,
    "stock": 25,
    "rating": 4.9,
    "reviews": 210,
    "specs": [
      [
        "الموديل",
        "BKR6EIX-11",
        "Model",
        "BKR6EIX-11"
      ],
      [
        "عدد القطع",
        "4",
        "Pieces",
        "4"
      ],
      [
        "الخامة",
        "إيريديوم",
        "Material",
        "Iridium"
      ],
      [
        "خلوص القطب",
        "1.1 مم",
        "Gap",
        "1.1 mm"
      ],
      [
        "العمر",
        "60 ألف كم",
        "Service life",
        "60,000 km"
      ]
    ],
    "images": [
      "assets/img/p/ngk-iridium-bkr6eix-1.svg",
      "assets/img/p/ngk-iridium-bkr6eix-2.svg",
      "assets/img/p/ngk-iridium-bkr6eix-3.svg"
    ],
    "tags": [
      "بوجيهات",
      "بوجيه",
      "spark plugs",
      "ngk",
      "إيريديوم",
      "iridium"
    ],
    "description": "طقم 4 بوجيهات إن جي كي إيريديوم بخلوص 1.1 مم. شرر أقوى وثبات في السلانسيه، وعمر افتراضي 60 ألف كم.",
    "description_en": "Four NGK iridium plugs gapped at 1.1 mm. Stronger spark, steadier idle, and a 60,000 km service life.",
    "sku": "BKR6EIX-11",
    "demo": true
  },
  {
    "id": "castrol-magnatec-5w30-4l",
    "name": "زيت كاسترول ماجناتك 5W-30 (4 لتر)",
    "name_en": "Castrol Magnatec 5W-30 (4L)",
    "category": "oils",
    "brand": "castrol",
    "price": 1980,
    "old_price": 2150,
    "stock": 18,
    "rating": 4.8,
    "reviews": 340,
    "specs": [
      [
        "اللزوجة",
        "5W-30",
        "Viscosity",
        "5W-30"
      ],
      [
        "الحجم",
        "4 لتر",
        "Volume",
        "4 litres"
      ],
      [
        "النوع",
        "تخليقي كامل",
        "Type",
        "Fully synthetic"
      ],
      [
        "المواصفة",
        "API SN / ACEA A3",
        "Spec",
        "API SN / ACEA A3"
      ],
      [
        "يناسب",
        "بنزين وديزل خفيف",
        "Fits",
        "Petrol and light diesel"
      ]
    ],
    "images": [
      "assets/img/p/castrol-magnatec-5w30-1.svg",
      "assets/img/p/castrol-magnatec-5w30-2.svg",
      "assets/img/p/castrol-magnatec-5w30-3.svg"
    ],
    "tags": [
      "زيت",
      "زيت موتور",
      "engine oil",
      "كاسترول",
      "castrol",
      "5W-30",
      "ماجناتك"
    ],
    "description": "زيت كاسترول ماجناتك تخليقي كامل بلزوجة 5W-30، بيالتصق على أجزاء الموتور من أول ما تدور، وده اللي بيقلل التآكل في المشاوير القصيرة. عبوة 4 لتر.",
    "description_en": "Fully synthetic Castrol Magnatec in 5W-30. It clings to engine parts from the first turn, which is what cuts wear on short trips. Four-litre bottle.",
    "sku": "CAST-5W30-4",
    "demo": true
  },
  {
    "id": "mobil-super-20w50-4l",
    "name": "زيت موبيل سوبر 20W-50 (4 لتر)",
    "name_en": "Mobil Super 20W-50 (4L)",
    "category": "oils",
    "brand": "mobil",
    "price": 1150,
    "old_price": null,
    "stock": 34,
    "rating": 4.6,
    "reviews": 188,
    "specs": [
      [
        "اللزوجة",
        "20W-50",
        "Viscosity",
        "20W-50"
      ],
      [
        "الحجم",
        "4 لتر",
        "Volume",
        "4 litres"
      ],
      [
        "النوع",
        "معدني",
        "Type",
        "Mineral"
      ],
      [
        "المواصفة",
        "API SL / CF",
        "Spec",
        "API SL / CF"
      ],
      [
        "يناسب",
        "محركات فوق 150 ألف كم",
        "Fits",
        "Engines over 150,000 km"
      ]
    ],
    "images": [
      "assets/img/p/mobil-super-20w50-1.svg",
      "assets/img/p/mobil-super-20w50-2.svg",
      "assets/img/p/mobil-super-20w50-3.svg"
    ],
    "tags": [
      "زيت",
      "زيت موتور",
      "engine oil",
      "موبيل",
      "mobil",
      "20W-50"
    ],
    "description": "زيت موبيل سوبر المعدني 20W-50، الخيار المعتاد للمحركات القديمة اللي بتاكل زيت. فيلم زيت أتخن وضغط زيت أثبت في الحر.",
    "description_en": "Mobil Super mineral 20W-50, the usual pick for older engines that use oil. A thicker film and steadier oil pressure in the heat.",
    "sku": "MOB-20W50-4",
    "demo": true
  },
  {
    "id": "varta-blue-70ah",
    "name": "بطارية فارتا بلو 70 أمبير",
    "name_en": "VARTA Blue 70Ah Battery",
    "category": "batteries",
    "brand": "varta",
    "price": 3650,
    "old_price": 3990,
    "stock": 9,
    "rating": 4.7,
    "reviews": 120,
    "specs": [
      [
        "السعة",
        "70 أمبير/ساعة",
        "Capacity",
        "70 Ah"
      ],
      [
        "تيار البدء",
        "640 أمبير",
        "Cold crank",
        "640 A"
      ],
      [
        "الجهد",
        "12 فولت",
        "Voltage",
        "12 V"
      ],
      [
        "الأبعاد",
        "278 × 175 × 190 مم",
        "Size",
        "278 × 175 × 190 mm"
      ],
      [
        "الضمان",
        "18 شهر",
        "Warranty",
        "18 months"
      ]
    ],
    "images": [
      "assets/img/p/varta-blue-70ah-1.svg",
      "assets/img/p/varta-blue-70ah-2.svg",
      "assets/img/p/varta-blue-70ah-3.svg"
    ],
    "tags": [
      "بطارية",
      "بطاريات",
      "battery",
      "فارتا",
      "varta",
      "70",
      "امبير"
    ],
    "description": "بطارية فارتا بلو 70 أمبير/ساعة بتيار بدء 640 أمبير. مقفولة ومشحونة، والضمان 18 شهر على الفاتورة. مناسبة للملاكي والكروس أوفر.",
    "description_en": "VARTA Blue at 70 Ah with 640 A of cold cranking. Sealed, pre-charged, 18-month warranty on the invoice. Fits saloons and crossovers.",
    "sku": "VAR-70BL",
    "demo": true
  },
  {
    "id": "exide-100ah-diesel",
    "name": "بطارية إكسايد 100 أمبير ديزل",
    "name_en": "Exide 100Ah Diesel Battery",
    "category": "batteries",
    "brand": "exide",
    "price": 5200,
    "old_price": null,
    "stock": 6,
    "rating": 4.5,
    "reviews": 64,
    "specs": [
      [
        "السعة",
        "100 أمبير/ساعة",
        "Capacity",
        "100 Ah"
      ],
      [
        "تيار البدء",
        "800 أمبير",
        "Cold crank",
        "800 A"
      ],
      [
        "الجهد",
        "12 فولت",
        "Voltage",
        "12 V"
      ],
      [
        "الاستخدام",
        "نقل وديزل",
        "Use",
        "Commercial and diesel"
      ],
      [
        "الضمان",
        "12 شهر",
        "Warranty",
        "12 months"
      ]
    ],
    "images": [
      "assets/img/p/exide-100ah-diesel-1.svg",
      "assets/img/p/exide-100ah-diesel-2.svg",
      "assets/img/p/exide-100ah-diesel-3.svg"
    ],
    "tags": [
      "بطارية",
      "بطاريات",
      "battery",
      "إكسايد",
      "exide",
      "100",
      "ديزل",
      "نقل"
    ],
    "description": "بطارية إكسايد 100 أمبير/ساعة بتيار بدء 800 أمبير، متصممة للنقل والديزل والتكييف الزيادة. ألواح أتخن وعدد دورات أعلى.",
    "description_en": "Exide at 100 Ah with 800 A of cold cranking, built for commercial vehicles, diesel engines and extra load. Thicker plates, more cycles.",
    "sku": "EXI-100D",
    "demo": true
  },
  {
    "id": "hella-h4-led-6000k",
    "name": "لمبة هيلا H4 ليد 6000K (زوج)",
    "name_en": "Hella H4 LED 6000K (Pair)",
    "category": "accessories",
    "brand": "hella",
    "price": 890,
    "old_price": 990,
    "stock": 22,
    "rating": 4.4,
    "reviews": 87,
    "specs": [
      [
        "النوع",
        "H4",
        "Type",
        "H4"
      ],
      [
        "القدرة",
        "30 واط",
        "Power",
        "30 W"
      ],
      [
        "درجة اللون",
        "6000 كلفن",
        "Colour",
        "6000 K"
      ],
      [
        "العمر",
        "30 ألف ساعة",
        "Life",
        "30,000 h"
      ],
      [
        "العدد",
        "2 لمبة",
        "Pieces",
        "2 bulbs"
      ]
    ],
    "images": [
      "assets/img/p/hella-h4-led-6000k-1.svg",
      "assets/img/p/hella-h4-led-6000k-2.svg",
      "assets/img/p/hella-h4-led-6000k-3.svg"
    ],
    "tags": [
      "لمبة",
      "لمبات",
      "إضاءة",
      "bulb",
      "led",
      "hella",
      "هيلا",
      "H4"
    ],
    "description": "زوج لمبات هيلا H4 ليد بإضاءة 6000 كلفن، أقوى من الهالوجين وبتسحب واط أقل. مروحة تبريد صغيرة جوه القاعدة ومقاومة أعطال للكانبس.",
    "description_en": "A pair of Hella H4 LED bulbs at 6000 K: brighter than halogen and drawing less. Small cooling fan in the base and a canbus-friendly resistor.",
    "sku": "HEL-H4LED",
    "demo": true
  },
  {
    "id": "bosch-wiper-24-pair",
    "name": "مساحات زجاج بوش 24 بوصة (زوج)",
    "name_en": "Bosch Wiper Blades 24in (Pair)",
    "category": "accessories",
    "brand": "bosch",
    "price": 640,
    "old_price": null,
    "stock": 40,
    "rating": 4.6,
    "reviews": 151,
    "specs": [
      [
        "المقاس",
        "24 بوصة",
        "Size",
        "24 in"
      ],
      [
        "النوع",
        "بدون إطار",
        "Type",
        "Frameless"
      ],
      [
        "العدد",
        "2 مساحة",
        "Pieces",
        "2 blades"
      ],
      [
        "التركيب",
        "كليبس قياسي",
        "Fitting",
        "Standard clip"
      ],
      [
        "الضمان",
        "6 شهور",
        "Warranty",
        "6 months"
      ]
    ],
    "images": [
      "assets/img/p/bosch-wiper-24-pair-1.svg",
      "assets/img/p/bosch-wiper-24-pair-2.svg",
      "assets/img/p/bosch-wiper-24-pair-3.svg"
    ],
    "tags": [
      "مساحات",
      "مساحة",
      "wiper",
      "blades",
      "بوش",
      "bosch",
      "24"
    ],
    "description": "زوج مساحات بوش بدون إطار بمقاس 24 بوصة، المطاط بتاعها بيستحمل الشمس المصرية أكتر من المساحات العادية. تركيب كليبس في دقيقة.",
    "description_en": "A pair of frameless Bosch blades at 24 inches. The rubber holds up to Egyptian sun better than plain blades, and the clip fitting takes a minute.",
    "sku": "BOS-W24P",
    "demo": true
  },
  {
    "id": "stanley-screwdriver-6",
    "name": "طقم مفكات ستانلي 6 قطع",
    "name_en": "Stanley Screwdriver Set (6)",
    "category": "tools",
    "brand": "stanley",
    "price": 640,
    "old_price": null,
    "stock": 15,
    "rating": 4.7,
    "reviews": 73,
    "specs": [
      [
        "العدد",
        "6 مفكات",
        "Pieces",
        "6 drivers"
      ],
      [
        "المقاسات",
        "3 - 8 مم",
        "Sizes",
        "3 - 8 mm"
      ],
      [
        "الرؤوس",
        "فيليبس ومسطح",
        "Heads",
        "Phillips and slotted"
      ],
      [
        "المقبض",
        "مطاط مضاد للانزلاق",
        "Grip",
        "Non-slip rubber"
      ],
      [
        "الضمان",
        "سنة",
        "Warranty",
        "1 year"
      ]
    ],
    "images": [
      "assets/img/p/stanley-screwdriver-6-1.svg",
      "assets/img/p/stanley-screwdriver-6-2.svg",
      "assets/img/p/stanley-screwdriver-6-3.svg"
    ],
    "tags": [
      "مفكات",
      "مفك",
      "screwdriver",
      "ستانلي",
      "stanley",
      "عدد"
    ],
    "description": "طقم 6 مفكات ستانلي برؤوس فيليبس ومسطح من 3 لـ 8 مم، مقبض مطاط مش بيزحلق وإيدك معرّقة. الأطراف مشغولة بدقة ومش بتاكل رأس المسامير.",
    "description_en": "Six Stanley drivers in Phillips and slotted from 3 to 8 mm, with a rubber grip that holds when your hands are oily. Machined tips that do not chew screw heads.",
    "sku": "STA-6PC",
    "demo": true
  },
  {
    "id": "ters-socket-set-24",
    "name": "طقم عدات سوكت 24 قطعة",
    "name_en": "Ters Socket Set (24)",
    "category": "tools",
    "brand": "ters",
    "price": 2250,
    "old_price": 2600,
    "stock": 7,
    "rating": 4.8,
    "reviews": 59,
    "specs": [
      [
        "العدد",
        "24 قطعة",
        "Pieces",
        "24 pieces"
      ],
      [
        "المقاسات",
        "4 - 14 مم",
        "Sizes",
        "4 - 14 mm"
      ],
      [
        "المادة",
        "كروم فاناديوم",
        "Material",
        "Chrome vanadium"
      ],
      [
        "المفتاح",
        "72 سنة",
        "Ratchet",
        "72 teeth"
      ],
      [
        "العلبة",
        "بلاستيك مقوى",
        "Case",
        "Reinforced plastic"
      ]
    ],
    "images": [
      "assets/img/p/ters-socket-set-24-1.svg",
      "assets/img/p/ters-socket-set-24-2.svg",
      "assets/img/p/ters-socket-set-24-3.svg"
    ],
    "tags": [
      "عدات",
      "سوكت",
      "socket",
      "tools",
      "عدد",
      "ترس",
      "ters"
    ],
    "description": "طقم عدات 24 قطعة بمقاسات 4 لـ 14 مم، مفتاح 72 سنة بزاوية عمل ضيقة تنفع في الأماكن الضيقة. كروم فاناديوم وعلبة مقواة بحجيرات لكل قطعة.",
    "description_en": "A 24-piece socket set from 4 to 14 mm with a 72-tooth ratchet that works in tight spots. Chrome vanadium, in a reinforced case with a slot for every piece.",
    "sku": "TER-24SK",
    "demo": true
  }
];
