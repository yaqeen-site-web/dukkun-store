/* ==========================================================================
   دار — Demo catalog (6 products). Same schema as the platform default.
   Replace these rows with the merchant catalogue (or import a CSV from admin).
   ========================================================================== */
window.DUKKAN_CATEGORIES = [
  {
    "id": "kitchen",
    "ar": "مطبخ",
    "en": "Kitchen",
    "icon": "cup"
  },
  {
    "id": "home",
    "ar": "البيت",
    "en": "Home",
    "icon": "home"
  }
];

window.DUKKAN_BRANDS = [
  {
    "id": "dar",
    "ar": "دار",
    "en": "Dar"
  },
  {
    "id": "matbakhna",
    "ar": "مطبخنا",
    "en": "Matbakhna"
  },
  {
    "id": "cuisine",
    "ar": "كوزين برو",
    "en": "Cuisine Pro"
  }
];

window.DUKKAN_CATALOG_META = {
  "nameAr": "دار",
  "nameEn": "Dar",
  "taglineAr": "بيتك ومطبخك، مرتبين",
  "taglineEn": "HOME AND KITCHEN, SORTED"
};

window.DUKKAN_CATALOG = [
  {
    "id": "mixer-glass",
    "name": "خلاط زجاج 1.5 لتر",
    "name_en": "Glass Jug Blender 1.5L",
    "category": "kitchen",
    "brand": "cuisine",
    "price": 1850,
    "old_price": 2200,
    "stock": 9,
    "rating": 4.6,
    "reviews": 88,
    "specs": [
      [
        "القدرة",
        "500 واط",
        "Power",
        "500W"
      ],
      [
        "السعة",
        "1.5 لتر",
        "Capacity",
        "1.5L"
      ],
      [
        "السرعات",
        "2 سرعة + نبضات",
        "Speeds",
        "2 speeds + pulse"
      ],
      [
        "الشفرات",
        "ستانلس ستيل",
        "Blades",
        "Stainless steel"
      ]
    ],
    "images": [
      "assets/img/real/blender-1.webp",
      "assets/img/real/blender-2.webp",
      "assets/img/real/blender-3.webp"
    ],
    "tags": [
      "خلاط",
      "مطبخ",
      "blender"
    ],
    "description": "خلاط بوعاء زجاج 1.5 لتر ومحرك 500 واط، بيطحن التمر والتوابل. الوعاء والشفرات بيتغسلوا في غسالة الأطباق.",
    "description_en": "A 1.5 litre glass jug with a 500W motor, handles dates and spices. Jug and blades are dishwasher safe.",
    "demo": true,
    "sku": "DAR-MIX-15"
  },
  {
    "id": "stove-5",
    "name": "بوتاجاز 5 شعلة ستانلس",
    "name_en": "Five-burner Stainless Cooker",
    "category": "kitchen",
    "brand": "cuisine",
    "price": 8900,
    "old_price": 9600,
    "stock": 4,
    "rating": 4.4,
    "reviews": 56,
    "specs": [
      [
        "القدرة",
        "2000 واط",
        "Power",
        "2000W"
      ],
      [
        "المنافذ",
        "منفذين مستقلين",
        "Burners",
        "Two independent plates"
      ],
      [
        "التحكم",
        "ترموستات لكل منفذ",
        "Control",
        "Thermostat per plate"
      ],
      [
        "الحماية",
        "فصل حراري",
        "Safety",
        "Thermal cut-off"
      ]
    ],
    "images": [
      "assets/img/real/stove-1.webp",
      "assets/img/real/stove-2.webp",
      "assets/img/real/stove-3.webp"
    ],
    "tags": [
      "بوتاجاز",
      "مطبخ"
    ],
    "description": "بوتاجاز 5 شعلة، جسم ستانلس ستيل وشبكة حديد، مع فرن 60 لتر وشوّاية. التركيب والضمان سنة من الوكيل.",
    "description_en": "Five burners, stainless body, cast grates, 60 litre oven with a grill. Fitting included and a one year warranty.",
    "demo": true,
    "sku": "DAR-STV-5B"
  },
  {
    "id": "wok-32",
    "name": "طاسة ووك 32 سم",
    "name_en": "Wok Pan 32cm",
    "category": "kitchen",
    "brand": "matbakhna",
    "price": 640,
    "old_price": null,
    "stock": 15,
    "rating": 4.7,
    "reviews": 134,
    "specs": [
      [
        "المقاس",
        "32 سم",
        "Size",
        "32cm"
      ],
      [
        "الخامة",
        "كربون ستيل",
        "Material",
        "Carbon steel"
      ],
      [
        "الاستخدام",
        "غاز وكهرباء",
        "Use",
        "Gas and electric"
      ],
      [
        "الوزن",
        "1.4 كجم",
        "Weight",
        "1.4kg"
      ]
    ],
    "images": [
      "assets/img/real/wok-1.webp",
      "assets/img/real/wok-2.webp",
      "assets/img/real/wok-3.webp"
    ],
    "tags": [
      "طاسة",
      "ووك",
      "مطبخ"
    ],
    "description": "طاسة ووك 32 سم بقاعدة سميكة، مناسبة لكل أنواع البوتاجاز ومقاومة للالتصاق.",
    "description_en": "A 32cm wok with a thick base, works on every hob type and has a non-stick coating.",
    "demo": true,
    "sku": "DAR-WOK-32"
  },
  {
    "id": "pot-ceramic",
    "name": "أصيص سيراميك كبير",
    "name_en": "Large Ceramic Planter",
    "category": "home",
    "brand": "dar",
    "price": 420,
    "old_price": null,
    "stock": 22,
    "rating": 4.5,
    "reviews": 41,
    "specs": [
      [
        "الخامة",
        "سيراميك مطلي",
        "Material",
        "Glazed ceramic"
      ],
      [
        "الارتفاع",
        "28 سم مع النبات",
        "Height",
        "28cm with plant"
      ],
      [
        "النبات",
        "صناعي لا يحتاج ري",
        "Plant",
        "Faux, no watering"
      ],
      [
        "الوزن",
        "1.2 كجم",
        "Weight",
        "1.2kg"
      ]
    ],
    "images": [
      "assets/img/real/plant-pot-1.webp",
      "assets/img/real/plant-pot-2.webp",
      "assets/img/real/plant-pot-3.webp"
    ],
    "tags": [
      "أصيص",
      "ديكور",
      "بيت"
    ],
    "description": "أصيص سيراميك مطفي بقطر 28 سم، فيه فتحة تصريف وطبق. شكله بسيط وبيليق مع أي ركنة.",
    "description_en": "A 28cm matte ceramic planter with a drainage hole and saucer. Simple shape that fits any corner.",
    "demo": true,
    "sku": "DAR-POT-C1"
  },
  {
    "id": "lamp-brass",
    "name": "أباجورة نحاس",
    "name_en": "Brass Table Lamp",
    "category": "home",
    "brand": "dar",
    "price": 1150,
    "old_price": 1350,
    "stock": 7,
    "rating": 4.6,
    "reviews": 63,
    "specs": [
      [
        "الإضاءة",
        "3 درجات دافئة وباردة",
        "Light",
        "3 warm and cool levels"
      ],
      [
        "الخامة",
        "معدن مطلي مطفي",
        "Material",
        "Matte coated metal"
      ],
      [
        "الارتفاع",
        "42 سم",
        "Height",
        "42cm"
      ],
      [
        "الاستخدام",
        "مكتب أو كومودينو",
        "Use",
        "Desk or bedside"
      ]
    ],
    "images": [
      "assets/img/real/table-lamp-1.webp",
      "assets/img/real/table-lamp-2.webp",
      "assets/img/real/table-lamp-3.webp"
    ],
    "tags": [
      "أباجورة",
      "إضاءة",
      "بيت"
    ],
    "description": "أباجورة بقاعدة نحاس وغطاء قماش، لمبة E27 مشمولة. الضوء دافي وبيستخدم في أوضة النوم أو المكتب.",
    "description_en": "Brass base with a fabric shade and an E27 bulb included. Warm light for a bedroom or a desk.",
    "demo": true,
    "sku": "DAR-LMP-BR"
  },
  {
    "id": "swing-chair",
    "name": "كرسي معلق",
    "name_en": "Hanging Swing Chair",
    "category": "home",
    "brand": "dar",
    "price": 4600,
    "old_price": null,
    "stock": 3,
    "rating": 4.8,
    "reviews": 29,
    "specs": [
      [
        "الخامة",
        "خشب زان وحبل قطن",
        "Material",
        "Beech wood and cotton rope"
      ],
      [
        "الحمل",
        "حتى 90 كجم",
        "Load",
        "Up to 90kg"
      ],
      [
        "الاستخدام",
        "داخلي",
        "Use",
        "Indoor"
      ],
      [
        "التركيب",
        "يحتاج تثبيت في السقف",
        "Setup",
        "Ceiling mount required"
      ]
    ],
    "images": [
      "assets/img/real/deco-swing-1.webp",
      "assets/img/real/deco-swing-2.webp",
      "assets/img/real/deco-swing-3.webp"
    ],
    "tags": [
      "كرسي",
      "ديكور",
      "بيت"
    ],
    "description": "كرسي معلق بقاعدة ستانلس ووسادة قطنية، يتحمل لحد 120 كيلو. بيتركب في البلكونة أو الجنينة.",
    "description_en": "Hanging chair with a stainless frame and a cotton cushion, rated to 120kg. Fits a balcony or a garden.",
    "demo": true,
    "sku": "DAR-SWG-01"
  }
];
