/**
 * Site configuration and demo content for "أسطى".
 * Replace the values below with the real business data before launch.
 * Nothing here is invented beyond what the brief explicitly supplies:
 * trust claims, counts and numbers must be confirmed by the business owner.
 */
window.SITE_CONFIG = {
  brand: {
    name: "أسطى",
    tagline: "فنيّك الموثوق في الرياض",
  },

  // City & service area
  city: "الرياض",
  districts: ["العليا", "النرجس", "الياسمين", "الملقا", "الروضة"],

  // Contact
  // Sample/placeholder number — intentionally masked (contains "X") and NOT
  // rendered as a clickable tel: link anywhere on the site. Replace with the
  // real number before launch, then wire it up as a tel: link if desired.
  phone: "+966 5X XXX XXXX",
  email: "info@example.com",
  hours: "السبت إلى الخميس، 8 صباحاً – 8 مساءً",

  // WhatsApp number in international format WITHOUT "+" or spaces, e.g. "9665XXXXXXXX".
  // Leave empty until the client provides their real number.
  // While empty, the site falls back to https://wa.me/?text= so the flow stays testable.
  whatsappNumber: "",

  // Shared responsive widths for every service card photo (assets/img/{image}-{w}.webp).
  serviceImageWidths: [400, 700, 1000],

  // Four core services. "icon" keys match <symbol> ids in the inline SVG sprite.
  // "image" is the base filename in assets/img/ (served as responsive WebP via srcset).
  services: [
    {
      id: "plumbing",
      icon: "icon-wrench",
      accent: "petrol",
      name: "سباكة",
      description:
        "كشف تسريب المياه، فتح الانسداد، تركيب الخلاطات والسخانات ومضخات المياه.",
      image: "service-plumbing",
      imageAlt: "فني سباكة يصلح تسريب ماء أسفل حوض مطبخ",
    },
    {
      id: "electrical",
      icon: "icon-zap",
      accent: "amber",
      name: "كهرباء",
      description:
        "إصلاح انقطاع التيار، تمديد الأسلاك، تركيب المفاتيح والإنارة والمراوح.",
      image: "service-electrical",
      imageAlt: "فني كهرباء يفحص لوحة الكهرباء المنزلية بجهاز قياس",
    },
    {
      id: "ac",
      icon: "icon-snowflake",
      accent: "teal",
      name: "تكييف",
      description: "تنظيف وصيانة دورية، معالجة ضعف التبريد، فك وتركيب المكيفات.",
      image: "service-ac",
      imageAlt: "فني تكييف ينظف فلتر مكيف سبليت داخل الصالة",
    },
    {
      id: "carpentry",
      icon: "icon-hammer",
      accent: "wood",
      name: "نجارة",
      description: "إصلاح الأبواب والنوافذ، تغيير الأقفال، تركيب المطابخ والأثاث.",
      image: "service-carpentry",
      imageAlt: "فني نجارة يصلح مفصلة باب دولاب خشبي",
    },
  ],

  // "How it works" — three steps
  steps: [
    {
      icon: "icon-send",
      title: "أرسل طلبك",
      text: "املأ النموذج واضغط إرسال.",
    },
    {
      icon: "icon-calendar-check",
      title: "نؤكد الموعد",
      text: "نتواصل معك لتحديد وقت الزيارة والتكلفة المتوقعة.",
    },
    {
      icon: "icon-check",
      title: "يُنجز العمل",
      text: "يزورك الفني، وتدفع بعد التأكد من الإصلاح.",
    },
  ],

  // Trust & quality points — confirm wording with the business owner before launch
  trust: [
    {
      icon: "icon-shield-check",
      text: "فنيون تم التحقق من هويتهم وخبرتهم.",
    },
    {
      icon: "icon-tag",
      text: "السعر واضح قبل بدء العمل.",
    },
    {
      icon: "icon-clock",
      text: "التزام بموعد الزيارة.",
    },
    {
      icon: "icon-rotate-ccw",
      text: "متابعة بعد الخدمة إذا عاد العطل.",
    },
  ],

  // WhatsApp message templates
  messages: {
    booking: function (data) {
      return [
        "طلب صيانة جديد — أسطى",
        "",
        "الاسم: " + data.name,
        "رقم الجوال: " + data.phone,
        "الحي: " + data.district,
        "نوع الخدمة: " + data.service,
        "وصف المشكلة:",
        data.description,
      ].join("\n");
    },
    technician:
      "مرحباً، أنا فني/صنايعي وأرغب بالتسجيل في منصة أسطى.\n\n" +
      "الاسم: \n" +
      "التخصص (سباكة / كهرباء / تكييف / نجارة): \n" +
      "المدينة: الرياض\n" +
      "سنوات الخبرة: ",
  },

  // Hero & technician-registration photography (base filenames in assets/img/,
  // served as responsive WebP via srcset — see index.html).
  media: {
    hero: {
      name: "hero-welcome",
      widths: [480, 800, 1120],
      alt: "فني صيانة يسلّم عدّة العمل ويستقبله صاحب المنزل عند باب الفيلا في الرياض",
    },
    technicianJoin: {
      name: "technician-join",
      widths: [360, 600, 900],
      alt: "فني صيانة واثق يقف في ورشة أدواته",
    },
  },
};
