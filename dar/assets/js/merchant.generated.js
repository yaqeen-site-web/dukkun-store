/* generated from merchant.config.json by tools/build.mjs - do not edit */
window.DUKKAN_MERCHANT = {
  "demo": true,
  "brand": {
    "nameAr": "دار",
    "nameEn": "Dar",
    "initial": "د",
    "taglineAr": "بيتك ومطبخك، مرتبين",
    "taglineEn": "HOME AND KITCHEN, SORTED",
    "logo": "assets/img/logo.svg",
    "palette": "clay",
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
    "freeShippingOver": 800,
    "shippingFlat": 45,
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
    "compareLimit": 4,
    "categories": [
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
    ]
  },
  "assistant": {
    "apiEndpoint": null,
    "voiceReplies": true,
    "speechLang": "ar-EG"
  },
  "storageKeys": {
    "cart": "dar:cart",
    "wishlist": "dar:wishlist",
    "compare": "dar:compare",
    "orders": "dar:orders",
    "theme": "dar:theme",
    "lang": "dar:lang",
    "catalogOverride": "dar:catalog-override",
    "merchant": "dar:merchant-override"
  },
  "admin": {
    "enabled": false,
    "note": "The importer runs in the browser only. It is a local tool for the merchant, not a server login: there is no password check here, so switch admin.enabled off in any public deployment."
  },
  "site": {
    "url": "https://yaqeen-site-web.github.io/dukkun-store/dar/",
    "ogImage": "assets/img/og.svg"
  },
  "campaign": {
    "enabled": true,
    "ar": "تجهيز المطبخ: خصم 15% على أدوات المطبخ لحد 20 يناير",
    "en": "Kitchen refresh: 15% off kitchen tools until January 20",
    "ctaAr": "شوف المطبخ",
    "ctaEn": "See the kitchen",
    "collection": "kitchen",
    "startsAt": "2026-12-01T00:00:00+02:00",
    "endsAt": "2027-01-20T23:59:59+02:00",
    "accent": "#8a5a3b",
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
      "name": "هدى سامي",
      "city": "المنصورة",
      "cityEn": "Mansoura",
      "rating": 5,
      "ar": "جبت الخلاط والطاسة في نفس الطلب، وصلوا مشدودين كويس ومفيش حاجة مكسورة. الكلام على واتساب كان سريع.",
      "en": "Ordered the blender and the wok together, both arrived well packed with nothing broken. WhatsApp replies were quick.",
      "product": "mixer-glass"
    },
    {
      "name": "أحمد فتحي",
      "city": "القاهرة",
      "cityEn": "Cairo",
      "rating": 5,
      "ar": "البوتاجاز جه واتركب في نفس اليوم، والمندوب شرح كل حاجة قبل ما يمشي.",
      "en": "The cooker arrived and was fitted the same day, and the courier explained everything before leaving.",
      "product": "stove-5"
    },
    {
      "name": "منى رضا",
      "city": "الإسكندرية",
      "cityEn": "Alexandria",
      "rating": 4,
      "ar": "الأباجورة أحلى من الصور، بس كنت مستنية تغليف أقوى شوية للغطا.",
      "en": "The lamp is nicer than the photos, though I expected slightly stronger packing for the shade.",
      "product": "lamp-brass"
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
