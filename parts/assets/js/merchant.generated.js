/* generated from merchant.config.json by tools/build.mjs - do not edit */
window.DUKKAN_MERCHANT = {
  "demo": true,
  "brand": {
    "nameAr": "ترس",
    "nameEn": "Ters",
    "initial": "ت",
    "taglineAr": "قطع غيار وإلكترونيات بالجملة",
    "taglineEn": "SPARE PARTS AND ELECTRONICS, WHOLESALE",
    "logo": "assets/img/logo.svg",
    "palette": "citrus",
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
    "email": "orders@ters.example",
    "phoneDisplay": "010 0000 0000",
    "hoursAr": "السبت - الخميس، 9 صباحاً - 7 مساءً",
    "hoursEn": "Sat - Thu, 9am - 7pm",
    "addressAr": "عنوان تجريبي، القاهرة، مصر",
    "addressEn": "Sample address, Cairo, Egypt"
  },
  "money": {
    "freeShippingOver": 2500,
    "shippingFlat": 75,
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
    ]
  },
  "assistant": {
    "apiEndpoint": null,
    "voiceReplies": true,
    "speechLang": "ar-EG"
  },
  "storageKeys": {
    "cart": "ters:cart",
    "wishlist": "ters:wishlist",
    "compare": "ters:compare",
    "orders": "ters:orders",
    "theme": "ters:theme",
    "lang": "ters:lang",
    "catalogOverride": "ters:catalogOverride",
    "merchant": "ters:merchant"
  },
  "admin": {
    "enabled": false,
    "note": "The importer runs in the browser only. It is a local tool for the merchant, not a server login: there is no password check here, so switch admin.enabled off in any public deployment."
  },
  "site": {
    "url": "https://yaqeen-site-web.github.io/dukkun-store/parts/",
    "ogImage": "assets/img/og.svg"
  },
  "campaign": {
    "enabled": true,
    "ar": "شد الشتاء: 12% على البطاريات والزيوت لحد 31 يناير",
    "en": "Winter pull: 12% off batteries and oils until January 31",
    "ctaAr": "شوف البطاريات",
    "ctaEn": "See the batteries",
    "collection": "batteries",
    "startsAt": "2026-12-01T00:00:00+02:00",
    "endsAt": "2027-01-31T23:59:59+02:00",
    "accent": "#76a01d",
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
      "name": "محمود عبد العال",
      "city": "دمنهور",
      "cityEn": "Damanhour",
      "rating": 5,
      "ar": "بشتري منه الفلاتر والزيوت لورشتي كل شهر. الأصناف أصلية ومكتوب رقم القطعة على الفاتورة، فمفيش لبس في المطابقة.",
      "en": "I buy filters and oils for my workshop every month. Genuine parts, and the part number is printed on the invoice so there is no mix-up on fitment.",
      "product": "bosch-oil-filter-p9022",
      "nameEn": "Mahmoud Abdel Aal"
    },
    {
      "name": "كريم السيد",
      "city": "الإسكندرية",
      "cityEn": "Alexandria",
      "rating": 5,
      "ar": "طلبت بطارية 70 أمبير للعربية الظهر ووصلت قبل المغرب ومنصّبة. سعر الجملة أرخص من اللي بدفع في السوق.",
      "en": "Ordered a 70Ah battery at noon, it arrived before sunset and fitted. The wholesale price beat what I pay in the market.",
      "product": "varta-blue-70ah",
      "nameEn": "Karim El-Sayed"
    },
    {
      "name": "أحمد فتحي",
      "city": "طنطا",
      "cityEn": "Tanta",
      "rating": 4,
      "ar": "طقم العدات وصل والعلبة متقفلة. المفتاح 72 سنة شغال تمام، بس العلبة البلاستيك ممكن تبقى أتقفل شوية.",
      "en": "The socket set arrived sealed and the 72-tooth ratchet works fine. The plastic case could close a bit tighter.",
      "product": "ters-socket-set-24",
      "nameEn": "Ahmed Fathy"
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
