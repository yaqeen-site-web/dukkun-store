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
