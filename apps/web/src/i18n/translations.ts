export type Locale = "ar" | "fr" | "en";

export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavColumnItem {
  heading: string;
  links: NavLinkItem[];
}

export interface NavMenuItem {
  id: string;
  label: string;
  columns: NavColumnItem[];
}

export interface EditionTranslation {
  id: string;
  season: string;
  badge: string;
  title: string;
  dates: string;
  venue: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  accentStyle: "gold" | "dark";
}

export interface StatTranslation {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface PillarTranslation {
  number: string;
  title: string;
  description: string;
  iconName:
    | "Globe"
    | "Handshake"
    | "Cpu"
    | "ShieldCheck"
    | "TrendingUp"
    | "Layers";
}

export interface CategoryTranslation {
  id: string;
  name: string;
  hallKey: string;
  hallLabel: string;
  exhibitorsCount: number;
  summary: string;
}

export interface TechCardTranslation {
  id: string;
  category: string;
  title: string;
  hallTag: string;
  description: string;
  specs: string[];
  gradientClass: string;
}

export interface SideEventTranslation {
  id: string;
  tag: string;
  title: string;
  schedule: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface SustainabilityTranslation {
  title: string;
  metric: string;
  description: string;
  iconName: "Recycle" | "Leaf" | "Smartphone";
}

export interface SiteDictionary {
  brand: {
    name: string;
    subtitle: string;
    organizerName: string;
    organizerSub: string;
    siteTitle: string;
  };
  nav: {
    organizedBy: string;
    showInfoBtn: string;
    exhibitorSupport: string;
    upcomingDatesLabel: string;
    upcomingDatesValue: string;
    openingHoursLabel: string;
    openingHoursValue: string;
    venueLabel: string;
    venueValue: string;
    bookStand: string;
    registerVisit: string;
    items: NavMenuItem[];
  };
  hero: {
    dateText: string;
    venueText: string;
    headlinePrefix: string;
    headlineAccent: string;
    subtitle: string;
    ctaVisitor: string;
    ctaExhibitor: string;
    trustFloor: string;
    trustVisitors: string;
    snapshotKicker: string;
    snapshotTitle: string;
    snapExhibitors: string;
    snapNations: string;
    snapKeynotes: string;
    snapSectors: string;
    earlyBirdTitle: string;
    earlyBirdText: string;
    viewDates: string;
  };
  editions: {
    kicker: string;
    title: string;
    subtitle: string;
    viewHallAllocation: string;
    items: EditionTranslation[];
  };
  audience: {
    kicker: string;
    title: string;
    visitorsBadge: string;
    visitorsTitle: string;
    visitorsDesc: string;
    visitorsCta: string;
    visitorsLink: string;
    visitorsBenefits: string[];
    exhibitorsBadge: string;
    exhibitorsTitle: string;
    exhibitorsDesc: string;
    exhibitorsCta: string;
    exhibitorsLink: string;
    exhibitorsBenefits: string[];
  };
  stats: StatTranslation[];
  pillars: {
    kicker: string;
    title: string;
    subtitle: string;
    items: PillarTranslation[];
  };
  categories: {
    kicker: string;
    title: string;
    allHalls: string;
    exhibitorsSuffix: string;
    hallFilters: { key: string; label: string }[];
    items: CategoryTranslation[];
    techKicker: string;
    techTitle: string;
    techSubtitle: string;
    viewSpecs: string;
    keyParams: string;
    closePreview: string;
    techItems: TechCardTranslation[];
  };
  sideEvents: {
    kicker: string;
    title: string;
    subtitle: string;
    reserveSeat: string;
    items: SideEventTranslation[];
  };
  newsletter: {
    kicker: string;
    title: string;
    subtitle: string;
    rolePrompt: string;
    roles: { value: "BUYER" | "EXHIBITOR" | "MEDIA"; label: string }[];
    placeholder: string;
    submitBtn: string;
    savingBtn: string;
    privacyNote: string;
    confirmedTitle: string;
    updateBtn: string;
    networkError: string;
  };
  sustainability: {
    kicker: string;
    title: string;
    subtitle: string;
    items: SustainabilityTranslation[];
  };
  supporters: {
    title: string;
    names: string[];
  };
  footer: {
    conciergeKicker: string;
    conciergeSubtitle: string;
    liveDesk: string;
    description: string;
    organizedBy: string;
    columns: { title: string; links: { label: string; href: string }[] }[];
    copyright: string;
    privacy: string;
    terms: string;
    accessibility: string;
    conduct: string;
    adminPortal: string;
    top: string;
  };
  modal: {
    visitorHeading: string;
    exhibitorHeading: string;
    visitorSubtitle: string;
    exhibitorSubtitle: string;
    programSubtitle: string;
    venueName: string;
    springOption: string;
    autumnOption: string;
    fullNameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    companyLabel: string;
    countryLabel: string;
    sectorLabel: string;
    editionLabel: string;
    boothSizeLabel: string;
    boothSizes: string[];
    cancelBtn: string;
    submitBtn: string;
    submittingBtn: string;
    returnBtn: string;
    successExhibitor: string;
    successVisitor: string;
    ticketLabel: string;
    roleExhibitor: string;
    roleVisitor: string;
    networkError: string;
  };
}

export const TRANSLATIONS: Record<Locale, SiteDictionary> = {
  ar: {
    brand: {
      name: "جوهر",
      subtitle: "معرض جوهر للتجارة الدولية 2027",
      organizerName: "مجموعة جوهر العالمية",
      organizerSub: "لتنظيم المعارض الدولية",
      siteTitle: "جوهر 2027 | المعرض التجاري الدولي للأعمال",
    },
    nav: {
      organizedBy: "بتنظيم من",
      showInfoBtn: "معلومات المعرض وساعات العمل",
      exhibitorSupport: "دعم العارضين",
      upcomingDatesLabel: "المواعيد القادمة",
      upcomingDatesValue: "الربيع: 15–18 أبريل 2027 · الخريف: 14–17 أكتوبر 2027",
      openingHoursLabel: "ساعات الزيارة",
      openingHoursValue: "يومياً 09:30 – 18:00 (اليوم الأخير حتى 17:00)",
      venueLabel: "موقع المعرض",
      venueValue: "مركز مترو الدولي للمعارض، القاعات 1–6",
      bookStand: "احجز جناحاً",
      registerVisit: "سجل للزيارة",
      items: [
        {
          id: "exhibit",
          label: "اعرض معنا",
          columns: [
            {
              heading: "فرص العرض",
              links: [
                {
                  label: "لماذا تعرض في جوهر؟",
                  href: "#audience",
                  description: "الوصول إلى أكثر من 42,000 مشتري وقائد توريد",
                },
                {
                  label: "مخطط القاعات 2027",
                  href: "#categories",
                  description: "استكشف 68,000 م² عبر 6 قاعات مترابطة",
                },
                {
                  label: "حجز مساحة عرض",
                  href: "#editions",
                  description: "احجز أجنحة جاهزة أو مساحات مخصصة",
                },
              ],
            },
            {
              heading: "موارد العارضين",
              links: [
                {
                  label: "تقرير ما بعد المعرض",
                  href: "#stats",
                  description: "إحصائيات المشترين وحجم الصفقات التجارية",
                },
                {
                  label: "الأجنحة المستدامة",
                  href: "#sustainability",
                  description: "معايير البناء المعياري الخالي من النفايات",
                },
                {
                  label: "باقات الرعاية",
                  href: "#tech-showcase",
                  description: "حلول الظهور الرقمي والترويج المؤسسي",
                },
              ],
            },
          ],
        },
        {
          id: "visit",
          label: "الزوار",
          columns: [
            {
              heading: "خطط لزيارتك",
              links: [
                {
                  label: "لماذا تحضر؟",
                  href: "#pillars",
                  description: "6 مزايا استراتيجية للمشترين المحترفين",
                },
                {
                  label: "القطاعات والمنتجات",
                  href: "#categories",
                  description: "تصفح 8 قطاعات صناعية وتجارية متخصصة",
                },
                {
                  label: "التسجيل للحصول على شارة",
                  href: "#hero",
                  description: "اعتماد سريع لمحترفي التجارة والأعمال",
                },
              ],
            },
            {
              heading: "برامج المشترين",
              links: [
                {
                  label: "لقاءات الأعمال المباشرة",
                  href: "#side-events",
                  description: "اجتماعات ثنائية مجدولة مسبقاً مع المصنعين",
                },
                {
                  label: "معرض التكنولوجيا",
                  href: "#tech-showcase",
                  description: "عروض حية للمعدات والبرمجيات الصناعية",
                },
                {
                  label: "النسخ القادمة",
                  href: "#editions",
                  description: "تقويم ربيع وخريف 2027",
                },
              ],
            },
          ],
        },
        {
          id: "program",
          label: "البرنامج والفعاليات",
          columns: [
            {
              heading: "الأجندة المصاحبة",
              links: [
                {
                  label: "قمة التجارة التنفيذية",
                  href: "#side-events",
                  description: "جلسات رئيسية حول مرونة سلاسل الإمداد",
                },
                {
                  label: "ورش العمل التطبيقية",
                  href: "#side-events",
                  description: "مختبرات هندسية وأتمتة صناعية مباشرة",
                },
                {
                  label: "منتدى الاستدامة",
                  href: "#sustainability",
                  description: "التصنيع الدائري واللوجستيات الخضراء",
                },
              ],
            },
          ],
        },
        {
          id: "venue",
          label: "الموقع والسفر",
          columns: [
            {
              heading: "اللوجستيات والضيافة",
              links: [
                {
                  label: "مركز مترو الدولي للمعارض",
                  href: "#editions",
                  description: "ربط مباشر عبر القطار مع المطار الدولي",
                },
                {
                  label: "الفنادق الشريكة والمواصلات",
                  href: "#footer",
                  description: "أسعار تفضيلية للوفود والشركات",
                },
                {
                  label: "خدمات الاستقبال والترجمة",
                  href: "#footer",
                  description: "مكاتب مساعدة متعددة اللغات طوال المعرض",
                },
              ],
            },
          ],
        },
        {
          id: "media",
          label: "الإعلام",
          columns: [
            {
              heading: "الصحافة والتقارير",
              links: [
                {
                  label: "الاعتماد الإعلامي",
                  href: "#newsletter",
                  description: "دخول المركز الإعلامي وحجز المقابلات",
                },
                {
                  label: "النشرة الصناعية",
                  href: "#newsletter",
                  description: "ملخصات شهرية وإضاءات على العارضين",
                },
              ],
            },
          ],
        },
      ],
    },
    hero: {
      dateText: "14–17 أكتوبر 2027",
      venueText: "مركز مترو الدولي للمعارض · القاعات 1–6",
      headlinePrefix: "منصة جوهر حيث تتلاقى ",
      headlineAccent: "الصناعة والتجارة العالمية",
      subtitle:
        "المعرض التجاري الدولي الرائد للأعمال B2B الذي يجمع كبار المصنعين، ورواد سلاسل الإمداد، والمشترين المؤسسيين من أكثر من 115 دولة على مدار أربعة أيام حافلة بالفرص.",
      ctaVisitor: "سجل كمشتري تجاري",
      ctaExhibitor: "احجز مساحة عرض",
      trustFloor: "68,000 م² مساحة عرض",
      trustVisitors: "أكثر من 42,000 زائر محترف معتمد",
      snapshotKicker: "ملخص دورة 2027",
      snapshotTitle: "ست قاعات صناعية متخصصة",
      snapExhibitors: "عارض دولي معتمد",
      snapNations: "دولة مشاركة",
      snapKeynotes: "جلسة رئيسية",
      snapSectors: "قطاعات رئيسية",
      earlyBirdTitle: "التخصيص المبكر للأجنحة",
      earlyBirdText: "الأجنحة الزاوية والجزيرية متاحة الآن للحجز المبكر.",
      viewDates: "عرض المواعيد",
    },
    editions: {
      kicker: "تقويم 2027",
      title: "النسخ التجارية القادمة",
      subtitle:
        "نسختان سنويتان مصممتان استراتيجياً لمواكبة دورات التوريد الصناعي العالمية وميزانيات الشراء الموسمية.",
      viewHallAllocation: "عرض توزيع القاعات ←",
      items: [
        {
          id: "spring-2027",
          season: "نسخة الربيع",
          badge: "التسجيل مفتوح",
          title: "معرض جوهر — ربيع 2027",
          dates: "15–18 أبريل 2027",
          venue: "القاعات 1–4 · مركز مترو الدولي للمعارض",
          description:
            "تركز على التوريد السريع، وتأمين المخزون السنوي، وبناء شراكات التصنيع الإقليمية عبر أكثر من 45 جناحاً متخصصاً.",
          highlights: [
            "+950 مورداً معتمداً",
            "منتدى توريد الربيع",
            "خدمة كبار المشترين",
          ],
          ctaLabel: "استكشف نسخة الربيع",
          accentStyle: "gold",
        },
        {
          id: "autumn-2027",
          season: "النسخة الرئيسية",
          badge: "حجز الأجنحة متاح",
          title: "معرض جوهر — خريف 2027",
          dates: "14–17 أكتوبر 2027",
          venue: "القاعات 1–6 · مركز مترو الدولي للمعارض",
          description:
            "الحدث السنوي الأبرز الذي يجمع قادة الصناعة العالمية، ومبتكري تكنولوجيا الأعمال، والوفود التجارية الوطنية تحت سقف واحد.",
          highlights: [
            "+1,450 عارضاً دولياً",
            "قمة التجارة التنفيذية",
            "68,000 م² مساحة عرض",
          ],
          ctaLabel: "استكشف نسخة الخريف",
          accentStyle: "dark",
        },
      ],
    },
    audience: {
      kicker: "رؤيتان · سوق واحد",
      title: "مصمم خصيصاً للمشترين والعارضين",
      visitorsBadge: "للزوار والمشترين",
      visitorsTitle: "استكشف أسرع. وتعاقد مباشرة.",
      visitorsDesc:
        "صُمم لمديري المشتريات، ومهندسي المنتجات، وتجار الجملة الباحثين عن شراكات مصنعية مباشرة وأحدث تقنيات الإنتاج.",
      visitorsCta: "احصل على شارة الزائر",
      visitorsLink: "لماذا تزور جوهر؟ ←",
      visitorsBenefits: [
        "قارن بين +1,450 مصنعاً ومورداً معتمداً في مكان واحد",
        "تجوّل في ثمانية قطاعات صناعية مع عروض تشغيل حيّة للآلات",
        "استفد من صالات التوفيق التجاري والترجمة الفورية مجاناً",
        "ابنِ سلاسل إمداد مرنة عبر شركاء دوليين وإقليميين جدد",
      ],
      exhibitorsBadge: "للعارضين",
      exhibitorsTitle: "اعرض عالمياً. وأبرم الصفقات.",
      exhibitorsDesc:
        "ضع علامتك التجارية أمام الوفود التجارية الدولية والمشترين المؤسسيين والموزعين عبر أربعة أيام عالية التأثير.",
      exhibitorsCta: "احجز جناحك الآن",
      exhibitorsLink: "إحصائيات المعرض ←",
      exhibitorsBenefits: [
        "تواصل مع +42,000 مشتري محترف بميزانيات شراء فعالة",
        "اختر بين الأجنحة المعيارية الجاهزة أو التصاميم الخاصة",
        "اجمع بيانات العملاء فورياً عبر مسح الشارات الرقمي",
        "عزز إطلاق منتجاتك عبر الجلسات الصحفية ومنصة التكنولوجيا",
      ],
    },
    stats: [
      {
        value: 1450,
        suffix: "+",
        label: "عارض دولي",
        sublabel: "مصنعون ومزودو حلول صناعية",
      },
      {
        value: 42000,
        suffix: "+",
        label: "زائر تجاري",
        sublabel: "صناع قرار ومشترون معتمدون",
      },
      {
        value: 115,
        suffix: "+",
        label: "دولة مشاركة",
        sublabel: "أجنحة وطنية ووفود تجارية",
      },
      {
        value: 68000,
        suffix: " م²",
        label: "مساحة العرض",
        sublabel: "ست قاعات حديثة متصلة",
      },
    ],
    pillars: {
      kicker: "لماذا جوهر؟",
      title: "ست ركائز استراتيجية لحضور المعرض",
      subtitle:
        "كل متر مربع في معرض جوهر مصمم لتعظيم فرص الاكتشاف التجاري، والتحقق الفني، والعائد على الاستثمار.",
      items: [
        {
          number: "01",
          title: "توريد عالمي مباشر",
          description:
            "قيّم المنتجات النهائية والمكونات الأولية وقدرات التصنيع وجهاً لوجه مع مصانع دولية موثوقة.",
          iconName: "Globe",
        },
        {
          number: "02",
          title: "توفيق أعمال B2B منسق",
          description:
            "جدول اجتماعات تجارية ثنائية مستهدفة قبل افتتاح الأبواب عبر بوابة المطابقة الذكية.",
          iconName: "Handshake",
        },
        {
          number: "03",
          title: "عروض تقنية مباشرة",
          description:
            "شاهد أنظمة الأتمتة الصناعية ومعدات الفحص وبرمجيات سلاسل الإمداد تعمل في الوقت الفعلي.",
          iconName: "Cpu",
        },
        {
          number: "04",
          title: "الامتثال التجاري المعتمد",
          description:
            "تعرّف على معايير الجمارك وشهادات الجودة والاستدامة عبر عيادات استشارية متخصصة.",
          iconName: "ShieldCheck",
        },
        {
          number: "05",
          title: "استشراف الأسواق",
          description:
            "احصل على توقعات السلع والطلب الإقليمي لعامي 2027–2028 مباشرة من كبار الاقتصاديين.",
          iconName: "TrendingUp",
        },
        {
          number: "06",
          title: "تكامل سلسلة الإمداد",
          description:
            "اربط كافة حلقات عملياتك من المواد الخام والتصنيع إلى الشحن المبرد والتغليف.",
          iconName: "Layers",
        },
      ],
    },
    categories: {
      kicker: "دليل قاعات العرض",
      title: "القطاعات والمنتجات الرئيسية",
      allHalls: "جميع القاعات",
      exhibitorsSuffix: "عارض",
      hallFilters: [
        { key: "ALL", label: "الكل" },
        { key: "Hall 1", label: "القاعة 1" },
        { key: "Hall 2", label: "القاعة 2" },
        { key: "Hall 3", label: "القاعة 3" },
        { key: "Hall 4", label: "القاعة 4" },
        { key: "Hall 5", label: "القاعة 5" },
        { key: "Hall 6", label: "القاعة 6" },
      ],
      items: [
        {
          id: "automation",
          name: "الأتمتة الصناعية",
          hallKey: "Hall 1",
          hallLabel: "القاعة 1",
          exhibitorsCount: 240,
          summary: "الروبوتات الصناعية، أنظمة التحكم PLC، وحساسات الرؤية الآلية.",
        },
        {
          id: "precision",
          name: "المكونات الدقيقة",
          hallKey: "Hall 2",
          hallLabel: "القاعة 2",
          exhibitorsCount: 310,
          summary: "القطع المصنعة بـ CNC، المثبتات الدقيقة، والسبائك الهندسية.",
        },
        {
          id: "logistics",
          name: "سلاسل الإمداد واللوجستيات",
          hallKey: "Hall 3",
          hallLabel: "القاعة 3",
          exhibitorsCount: 185,
          summary: "المستودعات الذكية، الشحن الدولي، وتتبع الأساطيل.",
        },
        {
          id: "smart-mfg",
          name: "التصنيع الذكي",
          hallKey: "Hall 1",
          hallLabel: "القاعة 1",
          exhibitorsCount: 195,
          summary: "الطباعة ثلاثية الأبعاد، التوائم الرقمية، والصيانة التنبؤية.",
        },
        {
          id: "packaging",
          name: "المواد والتغليف",
          hallKey: "Hall 4",
          hallLabel: "القاعة 4",
          exhibitorsCount: 170,
          summary: "البوليمرات القابلة للتدوير، التغليف الوقائي، وخطوط الوسم.",
        },
        {
          id: "software",
          name: "برمجيات المؤسسات",
          hallKey: "Hall 5",
          hallLabel: "القاعة 5",
          exhibitorsCount: 120,
          summary: "أنظمة ERP، إدارة المشتريات، وأتمتة التخليص الجمركي.",
        },
        {
          id: "energy",
          name: "أنظمة الطاقة النظيفة",
          hallKey: "Hall 6",
          hallLabel: "القاعة 6",
          exhibitorsCount: 135,
          summary: "الشبكات الصناعية المصغرة، تخزين البطاريات، واسترداد الحرارة.",
        },
        {
          id: "metrology",
          name: "الجودة والقياس",
          hallKey: "Hall 2",
          hallLabel: "القاعة 2",
          exhibitorsCount: 95,
          summary: "الاختبارات غير الإتلافية، القياس بالليزر، ومعايرة ISO.",
        },
      ],
      techKicker: "أجنحة الابتكار",
      techTitle: "معرض التكنولوجيا المتقدمة",
      techSubtitle:
        "اختبر الأنظمة الصناعية الحية ومنصات الإمداد الرقمية ومعدات الفحص الآلي في مناطق العرض التفاعلية.",
      viewSpecs: "عرض المواصفات الفنية",
      keyParams: "المعايير الفنية الرئيسية",
      closePreview: "إغلاق المعاينة",
      techItems: [
        {
          id: "autonomous-cell",
          category: "الأتمتة",
          title: "خلية التجميع الروبوتية المعيارية",
          hallTag: "القاعة 1 · جناح A14",
          description:
            "خط تجميع تعاوني متعدد المحاور يبرز دقة متناهية وتبديلاً فورياً للأدوات دون توقف.",
          specs: ["دقة ±0.02 مم", "تبديل خلال 18 ثانية", "دعم OPC-UA"],
          gradientClass: "from-[#1c1c1c] via-[#2d261d] to-[#c4975b]/40",
        },
        {
          id: "digital-twin",
          category: "المصنع الذكي",
          title: "التوأم الرقمي الفوري للإمداد",
          hallTag: "القاعة 5 · جناح C08",
          description:
            "محاكاة مكانية تفاعلية تربط حساسات المصنع بحركة الموانئ للتنبؤ بالاختناقات مبكراً.",
          specs: ["مزامنة لحظية", "اختبار السيناريوهات", "تكامل ERP مباشر"],
          gradientClass: "from-[#161b22] via-[#232933] to-[#4d5b6e]/50",
        },
        {
          id: "laser-inspection",
          category: "القياس الدقيق",
          title: "ماسح الفحص البصري المدمج",
          hallTag: "القاعة 2 · جناح B22",
          description:
            "منظومة رؤية آلية عالية السرعة تفحص 1,200 قطعة دقيقة في الدقيقة مع فرز تلقائي.",
          specs: ["1,200 قطعة/دقيقة", "عدسات 4K متعددة الزوايا", "فحص دون تلامس"],
          gradientClass: "from-[#211d1a] via-[#3a2f23] to-[#c4975b]/50",
        },
        {
          id: "green-microgrid",
          category: "الطاقة النظيفة",
          title: "محطة تخزين وشبكة مصنع مصغرة",
          hallTag: "القاعة 6 · جناح F04",
          description:
            "بنية بطاريات صناعية قابلة للتوسع لضمان استقرار خطوط الإنتاج المؤتمتة وتقليل الأحمال.",
          specs: ["سعة 2.4 ميجاواط/ساعة", "كفاءة 96%", "شهادة UL/IEC"],
          gradientClass: "from-[#18211d] via-[#23312b] to-[#567567]/50",
        },
      ],
    },
    sideEvents: {
      kicker: "البرنامج المصاحب",
      title: "الفعاليات الجانبية والقمم وورش العمل",
      subtitle:
        "أكمل جولتك التجارية بحضور جلسات تنفيذية، وعيادات هندسية تطبيقية، ولقاءات توفيق حصرية.",
      reserveSeat: "احجز مقعداً بأولوية",
      items: [
        {
          id: "summit",
          tag: "مؤتمر",
          title: "قمة التجارة وسلاسل الإمداد التنفيذية",
          schedule: "اليوم 1–2 · 10:00 – 16:30",
          location: "القاعة الرئيسية، الطابق الثاني",
          description:
            "أكثر من ثلاثين جلسة حوارية للرؤساء التنفيذيين حول تنويع الموردين وتمويل التجارة العابرة للحدود.",
          highlights: [
            "45 متحدثاً دولياً",
            "ترجمة فورية متعددة اللغات",
            "غداء تواصل تنفيذي",
          ],
        },
        {
          id: "workshops",
          tag: "مختبرات تطبيقية",
          title: "ورش الابتكار والهندسة التطبيقية",
          schedule: "اليوم 1–4 · جلسات كل ساعة",
          location: "ساحة التكنولوجيا، القاعة 5",
          description:
            "عيادات هندسية عملية لمدة 45 دقيقة تغطي ضبط الجودة بالذكاء الاصطناعي وتحديث المستودعات الذكية.",
          highlights: [
            "شروحات عملية على المعدات",
            "شهادات تطوير مهني معتمدة",
            "حوار مفتوح مع المهندسين",
          ],
        },
        {
          id: "matchmaking",
          tag: "توريد كبار الشخصيات",
          title: "صالة التوفيق التجاري للمشترين",
          schedule: "يومياً · 09:30 – 18:00",
          location: "الصالة التنفيذية، القاعة 3",
          description:
            "اجتماعات طاولة مستديرة بإشراف مستشارين لربط كبار المشترين بالمصانع المؤهلة للتصدير.",
          highlights: [
            "مواعيد محجوزة 30 دقيقة",
            "مستشارون تجاريون مختصون",
            "غرف اجتماعات خاصة",
          ],
        },
      ],
    },
    newsletter: {
      kicker: "نشرة ذكاء التجارة",
      title: "احصل على قوائم العارضين وتنبيهات التسجيل المبكر",
      subtitle:
        "ابقَ على اطلاع بإصدارات مخططات القاعات، وتقارير القطاعات، ومواعيد اعتماد المشترين لنسختي 2027.",
      rolePrompt: "أسجل بصفتي:",
      roles: [
        { value: "BUYER", label: "مشتري" },
        { value: "EXHIBITOR", label: "عارض" },
        { value: "MEDIA", label: "إعلامي" },
      ],
      placeholder: "أدخل بريدك الإلكتروني المهني",
      submitBtn: "اشترك الآن",
      savingBtn: "جارٍ الحفظ...",
      privacyNote:
        "بدون رسائل مزعجة. يمكنك إلغاء الاشتراك في أي وقت وفق سياسة حوكمة البيانات.",
      confirmedTitle: "تم تأكيد الاشتراك",
      updateBtn: "تحديث",
      networkError: "خطأ في الاتصال. يرجى المحاولة بعد قليل.",
    },
    sustainability: {
      kicker: "معارض مسؤولة",
      title: "التزامنا بالاستدامة عبر ثلاث ركائز",
      subtitle:
        "يدمج معرض جوهر معايير بيئية قابلة للقياس في بناء الأجنحة، وطاقة القاعات، والعمليات الرقمية.",
      items: [
        {
          title: "أجنحة معيارية بلا نفايات",
          metric: "85% هياكل قابلة لإعادة الاستخدام",
          description:
            "يستبدل معيار البناء المستدام الأخشاب ذات الاستخدام الواحد بأنظمة ألمنيوم قابلة لإعادة التشكيل.",
          iconName: "Recycle",
        },
        {
          title: "لوجستيات محايدة كربونياً",
          metric: "100% طاقة متجددة للقاعات",
          description:
            "تجميع الشحنات، وحافلات كهربائية للزوار، وشهادات طاقة نظيفة معتمدة لجميع القاعات الست.",
          iconName: "Leaf",
        },
        {
          title: "عمليات رقمية بلا ورق",
          metric: "+1.2 مليون كتيب موفّر",
          description:
            "التقاط بيانات العملاء عبر رمز QR وخرائط القاعات الرقمية تلغي هدر المطبوعات الورقية.",
          iconName: "Smartphone",
        },
      ],
    },
    supporters: {
      title: "الداعمون المؤسسيون والمجالس الصناعية",
      names: [
        "مجلس التجارة الدولي",
        "اتحاد المصنعين العالميين",
        "تحالف الشحن العالمي",
        "هيئة الصادرات الإقليمية",
        "منتدى الجودة الصناعية",
        "شبكة الصناعة الدائرية",
      ],
    },
    footer: {
      conciergeKicker: "مكتب الخدمة التجارية المخصص",
      conciergeSubtitle:
        "هل تحتاج مساعدة في تخصيص الأجنحة أو دعوات الوفود أو الاعتماد الصحفي؟",
      liveDesk: "مكتب خدمة العارضين",
      description:
        "منصة دولية للمعارض التجارية B2B تجمع المصنعين العالميين وقادة سلاسل الإمداد والمشترين المؤسسيين.",
      organizedBy: "بتنظيم من",
      columns: [
        {
          title: "اعرض معنا",
          links: [
            { label: "لماذا تعرض في جوهر؟", href: "#audience" },
            { label: "احجز جناحاً", href: "#editions" },
            { label: "مخطط القاعات", href: "#categories" },
            { label: "معايير الأجنحة المستدامة", href: "#sustainability" },
            { label: "إحصائيات المعرض", href: "#stats" },
          ],
        },
        {
          title: "الزوار",
          links: [
            { label: "تسجيل الزوار", href: "#hero" },
            { label: "لماذا تحضر؟", href: "#pillars" },
            { label: "فئات المنتجات", href: "#categories" },
            { label: "معرض التكنولوجيا", href: "#tech-showcase" },
            { label: "صالة كبار المشترين", href: "#side-events" },
          ],
        },
        {
          title: "المقر والإعلام",
          links: [
            { label: "مركز مترو للمعارض", href: "#editions" },
            { label: "القمة التنفيذية", href: "#side-events" },
            { label: "ورش العمل التطبيقية", href: "#side-events" },
            { label: "النشرة البريدية", href: "#newsletter" },
            { label: "تقرير الاستدامة", href: "#sustainability" },
          ],
        },
      ],
      copyright: "© 2027 مجموعة جوهر العالمية للمعارض. جميع الحقوق محفوظة.",
      privacy: "سياسة الخصوصية",
      terms: "شروط الاستخدام",
      accessibility: "إمكانية الوصول",
      conduct: "ميثاق السلوك",
      adminPortal: "لوحة الإدارة",
      top: "الأعلى",
    },
    modal: {
      visitorHeading: "التسجيل لشارة الزائر التجاري",
      exhibitorHeading: "حجز جناح عرض في جوهر",
      visitorSubtitle:
        "اعتماد تجاري مجاني للمشترين الموثقين والموزعين وفرق المشتريات المؤسسية.",
      exhibitorSubtitle:
        "احجز مساحة العرض واطلب مواصفات الأجنحة الجاهزة أو الجزيرية من فريق المبيعات.",
      programSubtitle:
        "أكّد أولوية الحضور للقمم المصاحبة وورش العمل الهندسية وجلسات التوفيق.",
      venueName: "مركز مترو الدولي للمعارض",
      springOption: "ربيع 2027 (15–18 أبريل)",
      autumnOption: "خريف 2027 (14–17 أكتوبر)",
      fullNameLabel: "الاسم الكامل *",
      emailLabel: "البريد الإلكتروني المهني *",
      phoneLabel: "رقم الهاتف *",
      companyLabel: "الشركة / المؤسسة *",
      countryLabel: "الدولة *",
      sectorLabel: "القطاع الصناعي *",
      editionLabel: "الدورة المطلوبة *",
      boothSizeLabel: "مساحة الجناح المفضلة *",
      boothSizes: [
        "9 م² جناح قياسي",
        "18 م² جناح مجهز",
        "36 م² جناح زاوية جزيري",
        "+54 م² جناح مخصص",
      ],
      cancelBtn: "إلغاء",
      submitBtn: "إرسال الطلب",
      submittingBtn: "جارٍ الإرسال...",
      returnBtn: "العودة للموقع",
      successExhibitor: "تم تأكيد طلب حجز الجناح",
      successVisitor: "تم تأكيد تسجيل الزائر",
      ticketLabel: "رقم التذكرة المرجعي",
      roleExhibitor: "عارض",
      roleVisitor: "زائر",
      networkError: "حدث خطأ في الشبكة أثناء الإرسال. يرجى المحاولة مجدداً.",
    },
  },

  fr: {
    brand: {
      name: "Jawhar",
      subtitle: "Jawhar Trade Expo · Édition 2027",
      organizerName: "Groupe Jawhar Global",
      organizerSub: "Expositions Internationales",
      siteTitle: "Jawhar 2027 | Salon International B2B",
    },
    nav: {
      organizedBy: "Organisé par",
      showInfoBtn: "Infos Salon & Horaires",
      exhibitorSupport: "Support Exposants",
      upcomingDatesLabel: "Prochaines Dates",
      upcomingDatesValue: "Printemps : 15–18 avr. 2027 · Automne : 14–17 oct. 2027",
      openingHoursLabel: "Horaires d'ouverture",
      openingHoursValue: "Tous les jours 09h30 – 18h00 (Dernier jour jusqu'à 17h00)",
      venueLabel: "Lieu du salon",
      venueValue: "Metro International Expo Center, Halls 1–6",
      bookStand: "Réserver un stand",
      registerVisit: "S'inscrire pour visiter",
      items: [
        {
          id: "exhibit",
          label: "Exposer",
          columns: [
            {
              heading: "Opportunités d'exposition",
              links: [
                {
                  label: "Pourquoi exposer chez Jawhar ?",
                  href: "#audience",
                  description: "Touchez plus de 42 000 décideurs achats qualifiés",
                },
                {
                  label: "Plan des halls 2027",
                  href: "#categories",
                  description: "Explorez 68 000 m² répartis sur 6 halls",
                },
                {
                  label: "Réserver un stand",
                  href: "#editions",
                  description: "Stands équipés clé en main ou îlots sur mesure",
                },
              ],
            },
            {
              heading: "Ressources Exposants",
              links: [
                {
                  label: "Rapport Post-Salon",
                  href: "#stats",
                  description: "Profils acheteurs vérifiés et volumes d'affaires",
                },
                {
                  label: "Stands Éco-Responsables",
                  href: "#sustainability",
                  description: "Charte modulaire zéro déchet",
                },
                {
                  label: "Packages Sponsoring",
                  href: "#tech-showcase",
                  description: "Visibilité de marque et lancements produits",
                },
              ],
            },
          ],
        },
        {
          id: "visit",
          label: "Visiter",
          columns: [
            {
              heading: "Préparer votre visite",
              links: [
                {
                  label: "Pourquoi participer ?",
                  href: "#pillars",
                  description: "6 atouts stratégiques pour les acheteurs B2B",
                },
                {
                  label: "Secteurs & Produits",
                  href: "#categories",
                  description: "Parcourez 8 pôles industriels et commerciaux",
                },
                {
                  label: "Badge Visiteur Professionnel",
                  href: "#hero",
                  description: "Accréditation rapide pour les professionnels",
                },
              ],
            },
            {
              heading: "Programmes Acheteurs",
              links: [
                {
                  label: "Rendez-vous B2B ciblés",
                  href: "#side-events",
                  description: "Rencontres 1-to-1 préprogrammées avec fournisseurs",
                },
                {
                  label: "Vitrine Technologique",
                  href: "#tech-showcase",
                  description: "Démonstrations en direct d'équipements industriels",
                },
                {
                  label: "Prochaines Éditions",
                  href: "#editions",
                  description: "Calendrier Printemps & Automne 2027",
                },
              ],
            },
          ],
        },
        {
          id: "program",
          label: "Programme",
          columns: [
            {
              heading: "Agenda Parallèle",
              links: [
                {
                  label: "Sommet Exécutif du Commerce",
                  href: "#side-events",
                  description: "Conférences sur la résilience des chaînes d'approvisionnement",
                },
                {
                  label: "Ateliers Techniques Appliqués",
                  href: "#side-events",
                  description: "Laboratoires d'ingénierie et d'automatisation",
                },
                {
                  label: "Forum Durabilité",
                  href: "#sustainability",
                  description: "Industrie circulaire et logistique verte",
                },
              ],
            },
          ],
        },
        {
          id: "venue",
          label: "Lieu & Accès",
          columns: [
            {
              heading: "Logistique & Accueil",
              links: [
                {
                  label: "Metro International Expo Center",
                  href: "#editions",
                  description: "Liaison ferroviaire directe avec l'aéroport",
                },
                {
                  label: "Hôtels Partenaires & Navettes",
                  href: "#footer",
                  description: "Tarifs négociés pour les délégations",
                },
                {
                  label: "Accessibilité & Conciergerie",
                  href: "#footer",
                  description: "Bureaux d'assistance multilingues sur site",
                },
              ],
            },
          ],
        },
        {
          id: "media",
          label: "Médias",
          columns: [
            {
              heading: "Presse & Actualités",
              links: [
                {
                  label: "Accréditation Presse",
                  href: "#newsletter",
                  description: "Accès salon presse et interviews",
                },
                {
                  label: "Actualités Sectorielles",
                  href: "#newsletter",
                  description: "Veille mensuelle et portraits d'exposants",
                },
              ],
            },
          ],
        },
      ],
    },
    hero: {
      dateText: "14–17 Octobre 2027",
      venueText: "Metro International Expo Center · Halls 1–6",
      headlinePrefix: "Jawhar : Là où l'Industrie ",
      headlineAccent: "Connecte & Négocie",
      subtitle:
        "Le salon professionnel B2B de référence réunissant fabricants de précision, pionniers de la supply chain et acheteurs institutionnels de plus de 115 pays durant quatre journées décisives.",
      ctaVisitor: "S'inscrire comme Acheteur",
      ctaExhibitor: "Réserver un Espace",
      trustFloor: "68 000 m² de surface d'exposition",
      trustVisitors: "42 000+ professionnels accrédités",
      snapshotKicker: "Aperçu Édition 2027",
      snapshotTitle: "Six Halls Industriels Dédiés",
      snapExhibitors: "Exposants Vérifiés",
      snapNations: "Pays Représentés",
      snapKeynotes: "Conférences Clés",
      snapSectors: "Secteurs Majeurs",
      earlyBirdTitle: "Attribution Anticipée des Pavillons",
      earlyBirdText:
        "Stands d'angle et îlots disponibles pour les réservations T1.",
      viewDates: "Voir les dates",
    },
    editions: {
      kicker: "Calendrier 2027",
      title: "Prochaines Éditions B2B",
      subtitle:
        "Deux rendez-vous annuels stratégiques alignés sur les cycles d'approvisionnement industriels mondiaux.",
      viewHallAllocation: "Voir le plan des halls →",
      items: [
        {
          id: "spring-2027",
          season: "Édition de Printemps",
          badge: "Inscriptions Ouvertes",
          title: "Jawhar Expo — Printemps 2027",
          dates: "15–18 Avril 2027",
          venue: "Halls 1–4 · Metro International Expo Center",
          description:
            "Axée sur le sourcing agile, le réapprovisionnement de mi-année et les partenariats industriels régionaux dans 45+ pavillons.",
          highlights: [
            "950+ Fournisseurs Vérifiés",
            "Forum Sourcing Printemps",
            "Conciergerie Acheteurs",
          ],
          ctaLabel: "Découvrir le Printemps",
          accentStyle: "gold",
        },
        {
          id: "autumn-2027",
          season: "Édition Phare",
          badge: "Réservation Active",
          title: "Jawhar Expo — Automne 2027",
          dates: "14–17 Octobre 2027",
          venue: "Halls 1–6 · Metro International Expo Center",
          description:
            "Notre grand rassemblement annuel réunissant leaders industriels mondiaux, pionniers technologiques et délégations officielles.",
          highlights: [
            "1 450+ Exposants Mondiaux",
            "Sommet Exécutif Commerce",
            "68 000 m² d'Exposition",
          ],
          ctaLabel: "Découvrir l'Automne",
          accentStyle: "dark",
        },
      ],
    },
    audience: {
      kicker: "Deux Perspectives · Un Marché",
      title: "Conçu pour les Acheteurs et les Exposants",
      visitorsBadge: "Pour les Visiteurs",
      visitorsTitle: "Sourcez plus vite. Vérifiez en direct.",
      visitorsDesc:
        "Pensé pour les directeurs des achats, ingénieurs produits et distributeurs recherchant des fabricants directs et des technologies éprouvées.",
      visitorsCta: "Obtenir votre Badge",
      visitorsLink: "Pourquoi visiter ? →",
      visitorsBenefits: [
        "Comparez 1 450+ OEM et fournisseurs de rang 1 sous un même toit",
        "Explorez huit halls spécialisés avec machines en fonctionnement",
        "Accédez gratuitement au salon Hosted Buyer et à l'interprétariat",
        "Sécurisez de nouveaux partenaires pour une supply chain résiliente",
      ],
      exhibitorsBadge: "Pour les Exposants",
      exhibitorsTitle: "Exposez à l'international. Signez.",
      exhibitorsDesc:
        "Positionnez votre marque face aux délégations internationales, grands comptes et distributeurs durant quatre journées d'affaires.",
      exhibitorsCta: "Réserver un Stand",
      exhibitorsLink: "Chiffres Clés →",
      exhibitorsBenefits: [
        "Rencontrez 42 000+ acheteurs qualifiés dotés de budgets actifs",
        "Optez pour des stands modulaires clé en main ou des îlots sur mesure",
        "Collectez des leads instantanément via badges QR et analytics",
        "Propulsez vos innovations via conférences presse et Tech Showcase",
      ],
    },
    stats: [
      {
        value: 1450,
        suffix: "+",
        label: "Exposants Mondiaux",
        sublabel: "Fabricants et offreurs de solutions",
      },
      {
        value: 42000,
        suffix: "+",
        label: "Visiteurs Professionnels",
        sublabel: "Décideurs achats accrédités",
      },
      {
        value: 115,
        suffix: "+",
        label: "Pays Représentés",
        sublabel: "Pavillons nationaux et délégations",
      },
      {
        value: 68000,
        suffix: " m²",
        label: "Surface d'Exposition",
        sublabel: "Six halls modernes interconnectés",
      },
    ],
    pillars: {
      kicker: "Pourquoi Participer",
      title: "Six Piliers Stratégiques de Jawhar Expo",
      subtitle:
        "Chaque mètre carré est structuré pour maximiser la découverte de fournisseurs, la validation technique et le retour sur investissement.",
      items: [
        {
          number: "01",
          title: "Sourcing Mondial Direct",
          description:
            "Évaluez produits finis, composants bruts et capacités OEM en face à face avec des fabricants audités.",
          iconName: "Globe",
        },
        {
          number: "02",
          title: "Matchmaking B2B Ciblé",
          description:
            "Planifiez vos entretiens commerciaux 1-to-1 avant l'ouverture grâce à notre portail de mise en relation.",
          iconName: "Handshake",
        },
        {
          number: "03",
          title: "Démos Technologiques Live",
          description:
            "Observez l'automatisation industrielle, le contrôle qualité et les logiciels logistiques en conditions réelles.",
          iconName: "Cpu",
        },
        {
          number: "04",
          title: "Conformité & Douanes",
          description:
            "Maîtrisez tarifs douaniers, normes techniques et certifications ESG auprès de conseillers réglementaires.",
          iconName: "ShieldCheck",
        },
        {
          number: "05",
          title: "Intelligence Marché",
          description:
            "Accédez aux prévisions 2027–2028 des matières premières et de la demande auprès d'économistes reconnus.",
          iconName: "TrendingUp",
        },
        {
          number: "06",
          title: "Intégration Supply Chain",
          description:
            "Connectez chaque maillon opérationnel : matières premières, outillage, fret frigorifique et emballage.",
          iconName: "Layers",
        },
      ],
    },
    categories: {
      kicker: "Annuaire des Halls",
      title: "Catégories de Produits Clés",
      allHalls: "Tous les halls",
      exhibitorsSuffix: "Exposants",
      hallFilters: [
        { key: "ALL", label: "Tous" },
        { key: "Hall 1", label: "Hall 1" },
        { key: "Hall 2", label: "Hall 2" },
        { key: "Hall 3", label: "Hall 3" },
        { key: "Hall 4", label: "Hall 4" },
        { key: "Hall 5", label: "Hall 5" },
        { key: "Hall 6", label: "Hall 6" },
      ],
      items: [
        {
          id: "automation",
          name: "Automatisation Industrielle",
          hallKey: "Hall 1",
          hallLabel: "Hall 1",
          exhibitorsCount: 240,
          summary: "Robotique, automates PLC, capteurs de vision et cobots.",
        },
        {
          id: "precision",
          name: "Composants de Précision",
          hallKey: "Hall 2",
          hallLabel: "Hall 2",
          exhibitorsCount: 310,
          summary: "Usinage CNC, micro-fixations, roulements et alliages spéciaux.",
        },
        {
          id: "logistics",
          name: "Supply Chain & Logistique",
          hallKey: "Hall 3",
          hallLabel: "Hall 3",
          exhibitorsCount: 185,
          summary: "Entrepôts autonomes, transit international et télémétrie.",
        },
        {
          id: "smart-mfg",
          name: "Industrie 4.0",
          hallKey: "Hall 1",
          hallLabel: "Hall 1",
          exhibitorsCount: 195,
          summary: "Fabrication additive 3D, jumeaux numériques et maintenance prédictive.",
        },
        {
          id: "packaging",
          name: "Matériaux & Emballage",
          hallKey: "Hall 4",
          hallLabel: "Hall 4",
          exhibitorsCount: 170,
          summary: "Polymères recyclables, caissage technique et étiquetage rapide.",
        },
        {
          id: "software",
          name: "Logiciels d'Entreprise",
          hallKey: "Hall 5",
          hallLabel: "Hall 5",
          exhibitorsCount: 120,
          summary: "Suites ERP, orchestration achats et automatisation douanière.",
        },
        {
          id: "energy",
          name: "Énergie Propre",
          hallKey: "Hall 6",
          hallLabel: "Hall 6",
          exhibitorsCount: 135,
          summary: "Micro-réseaux industriels, stockage batterie et récupération thermique.",
        },
        {
          id: "metrology",
          name: "Qualité & Métrologie",
          hallKey: "Hall 2",
          hallLabel: "Hall 2",
          exhibitorsCount: 95,
          summary: "Contrôle non destructif, métrologie laser et étalonnage ISO.",
        },
      ],
      techKicker: "Pavillons Innovation",
      techTitle: "Vitrine Technologique",
      techSubtitle:
        "Découvrez des systèmes industriels en direct, plateformes digitales et bancs de contrôle dans nos zones de démonstration.",
      viewSpecs: "Voir les spécifications",
      keyParams: "Paramètres Clés de Démonstration",
      closePreview: "Fermer l'aperçu",
      techItems: [
        {
          id: "autonomous-cell",
          category: "Automatisation",
          title: "Cellule Robotisée Modulaire",
          hallTag: "Hall 1 · Stand A14",
          description:
            "Ligne collaborative multi-axes démontrant une répétabilité submillimétrique et un changement d'outil sans arrêt.",
          specs: ["Précision ±0,02 mm", "Changement 18 sec", "Natif OPC-UA"],
          gradientClass: "from-[#1c1c1c] via-[#2d261d] to-[#c4975b]/40",
        },
        {
          id: "digital-twin",
          category: "Usine Intelligente",
          title: "Jumeau Numérique Temps Réel",
          hallTag: "Hall 5 · Stand C08",
          description:
            "Simulation spatiale reliant capteurs d'atelier et flux portuaires pour anticiper les goulots d'étranglement.",
          specs: ["Synchro télémétrique", "Tests de scénarios", "ERP API-first"],
          gradientClass: "from-[#161b22] via-[#232933] to-[#4d5b6e]/50",
        },
        {
          id: "laser-inspection",
          category: "Métrologie",
          title: "Scanner Optique en Ligne",
          hallTag: "Hall 2 · Stand B22",
          description:
            "Système de vision haute cadence inspectant 1 200 pièces par minute avec tri automatique des défauts.",
          specs: ["1 200 pièces/min", "Optique 4K multi-angles", "Sans contact"],
          gradientClass: "from-[#211d1a] via-[#3a2f23] to-[#c4975b]/50",
        },
        {
          id: "green-microgrid",
          category: "Énergie Propre",
          title: "Micro-Réseau & Stockage Usine",
          hallTag: "Hall 6 · Stand F04",
          description:
            "Architecture batterie modulaire conçue pour lisser les pics et sécuriser les lignes automatisées.",
          specs: ["Rack 2,4 MWh", "Rendement 96%", "Certifié UL/IEC"],
          gradientClass: "from-[#18211d] via-[#23312b] to-[#567567]/50",
        },
      ],
    },
    sideEvents: {
      kicker: "Programme Parallèle",
      title: "Événements, Sommets & Ateliers",
      subtitle:
        "Complétez votre sourcing par des conférences exécutives, cliniques d'ingénierie et rencontres B2B ciblées.",
      reserveSeat: "Réserver une Place Prioritaire",
      items: [
        {
          id: "summit",
          tag: "Conférence",
          title: "Sommet Exécutif Commerce & Supply",
          schedule: "Jours 1–2 · 10h00 – 16h30",
          location: "Auditorium Principal, Niveau 2",
          description:
            "Plus de trente tables rondes C-suite sur la relocalisation, la diversification fournisseurs et la finance export.",
          highlights: [
            "45 Intervenants Internationaux",
            "Traduction Simultanée",
            "Déjeuner Réseau Exécutif",
          ],
        },
        {
          id: "workshops",
          tag: "Ateliers Pratiques",
          title: "Cliniques d'Innovation Appliquée",
          schedule: "Jours 1–4 · Toutes les heures",
          location: "Arène Tech, Hall 5",
          description:
            "Sessions pratiques de 45 minutes sur le contrôle qualité par IA, les douanes automatisées et les entrepôts intelligents.",
          highlights: [
            "Démos sur Équipements",
            "Crédits Formation Continue",
            "Q&R avec Ingénieurs",
          ],
        },
        {
          id: "matchmaking",
          tag: "Sourcing VIP",
          title: "Salon Matchmaking Hosted Buyers",
          schedule: "Tous les jours · 09h30 – 18h00",
          location: "Salon Exécutif, Hall 3",
          description:
            "Rendez-vous privés accompagnés par des conseillers reliant acheteurs grands volumes et fabricants prêts à l'export.",
          highlights: [
            "Créneaux de 30 min pré-réservés",
            "Conseillers Commerciaux Dédiés",
            "Salles de Réunion Privées",
          ],
        },
      ],
    },
    newsletter: {
      kicker: "Veille Commerciale",
      title: "Recevez les Listes d'Exposants et Alertes d'Ouverture",
      subtitle:
        "Restez informé des plans de halls, études sectorielles et fenêtres d'accréditation VIP pour 2027.",
      rolePrompt: "Je m'inscris en tant que :",
      roles: [
        { value: "BUYER", label: "Acheteur" },
        { value: "EXHIBITOR", label: "Exposant" },
        { value: "MEDIA", label: "Média" },
      ],
      placeholder: "Votre adresse e-mail professionnelle",
      submitBtn: "S'abonner",
      savingBtn: "Enregistrement...",
      privacyNote:
        "Zéro spam. Désinscription possible à tout moment conformément à notre politique de données.",
      confirmedTitle: "Inscription Confirmée",
      updateBtn: "Modifier",
      networkError: "Erreur réseau. Veuillez réessayer dans un instant.",
    },
    sustainability: {
      kicker: "Salons Responsables",
      title: "Notre Engagement Durable en Trois Piliers",
      subtitle:
        "Jawhar Expo intègre des standards environnementaux mesurables dans les stands, l'énergie des halls et le numérique.",
      items: [
        {
          title: "Stands Modulaires Zéro Déchet",
          metric: "85% Structures Réutilisables",
          description:
            "Notre norme Better-Build remplace le bois à usage unique par des systèmes aluminium anodisés et panneaux certifiés FSC.",
          iconName: "Recycle",
        },
        {
          title: "Logistique Neutre en Carbone",
          metric: "100% Énergie Renouvelable",
          description:
            "Fret groupé, navettes électriques et certificats d'électricité renouvelable vérifiés dans les six halls.",
          iconName: "Leaf",
        },
        {
          title: "Opérations Zéro Papier",
          metric: "1,2M+ Brochures Économisées",
          description:
            "Capture de leads par badge QR, plans digitaux et catalogues cloud éliminent le gaspillage papier.",
          iconName: "Smartphone",
        },
      ],
    },
    supporters: {
      title: "Soutiens Institutionnels & Conseils Sectoriels",
      names: [
        "Conseil International du Commerce",
        "Guilde Mondiale des Fabricants",
        "Alliance Mondiale du Fret",
        "Office Régional des Exportations",
        "Forum Qualité Industrielle",
        "Réseau Industrie Circulaire",
      ],
    },
    footer: {
      conciergeKicker: "Conciergerie Commerciale Dédiée",
      conciergeSubtitle:
        "Besoin d'aide pour l'attribution d'un stand, les visas de groupe ou l'accréditation presse ?",
      liveDesk: "Bureau Exposants en Ligne",
      description:
        "Plateforme internationale d'expositions B2B connectant industriels, leaders supply chain et acheteurs institutionnels.",
      organizedBy: "Organisé par",
      columns: [
        {
          title: "Exposer",
          links: [
            { label: "Pourquoi exposer", href: "#audience" },
            { label: "Réserver un stand", href: "#editions" },
            { label: "Plan & Halls", href: "#categories" },
            { label: "Normes Stands Durables", href: "#sustainability" },
            { label: "Chiffres Post-Salon", href: "#stats" },
          ],
        },
        {
          title: "Visiter",
          links: [
            { label: "Inscription Visiteur", href: "#hero" },
            { label: "Pourquoi participer", href: "#pillars" },
            { label: "Catégories Produits", href: "#categories" },
            { label: "Vitrine Technologique", href: "#tech-showcase" },
            { label: "Salon Hosted Buyers", href: "#side-events" },
          ],
        },
        {
          title: "Lieu & Médias",
          links: [
            { label: "Metro Expo Center", href: "#editions" },
            { label: "Sommet Exécutif", href: "#side-events" },
            { label: "Ateliers Appliqués", href: "#side-events" },
            { label: "Newsletter Industrie", href: "#newsletter" },
            { label: "Rapport Durabilité", href: "#sustainability" },
          ],
        },
      ],
      copyright: "© 2027 Groupe Jawhar Global Expositions. Tous droits réservés.",
      privacy: "Confidentialité",
      terms: "Conditions d'utilisation",
      accessibility: "Accessibilité",
      conduct: "Code de conduite",
      adminPortal: "Portail Admin",
      top: "Haut",
    },
    modal: {
      visitorHeading: "Demander votre Badge Visiteur",
      exhibitorHeading: "Réserver un Stand à Jawhar",
      visitorSubtitle:
        "Accréditation professionnelle offerte aux acheteurs vérifiés, distributeurs et équipes achats.",
      exhibitorSubtitle:
        "Réservez votre emplacement et demandez nos offres clé en main ou îlots sur mesure.",
      programSubtitle:
        "Confirmez votre accès prioritaire aux sommets, ateliers techniques et séances de matchmaking.",
      venueName: "Metro International Expo Center",
      springOption: "Printemps 2027 (15–18 avr.)",
      autumnOption: "Automne 2027 (14–17 oct.)",
      fullNameLabel: "Nom Complet *",
      emailLabel: "E-mail Professionnel *",
      phoneLabel: "Téléphone *",
      companyLabel: "Entreprise / Organisation *",
      countryLabel: "Pays *",
      sectorLabel: "Secteur d'Activité *",
      editionLabel: "Édition Ciblée *",
      boothSizeLabel: "Surface de Stand Souhaitée *",
      boothSizes: [
        "9 m² Stand Standard",
        "18 m² Stand Équipé",
        "36 m² Îlot d'Angle",
        "54+ m² Pavillon Sur Mesure",
      ],
      cancelBtn: "Annuler",
      submitBtn: "Envoyer la Demande",
      submittingBtn: "Envoi en cours...",
      returnBtn: "Retour au Site",
      successExhibitor: "Demande de Stand Confirmée",
      successVisitor: "Inscription Visiteur Confirmée",
      ticketLabel: "Référence Ticket",
      roleExhibitor: "EXPOSANT",
      roleVisitor: "VISITEUR",
      networkError: "Erreur réseau lors de l'envoi. Veuillez réessayer.",
    },
  },

  en: {
    brand: {
      name: "Jawhar",
      subtitle: "Jawhar Trade Expo · 2027 Edition",
      organizerName: "Jawhar Global Group",
      organizerSub: "International Exhibitions",
      siteTitle: "Jawhar 2027 | International B2B Trade Exhibition",
    },
    nav: {
      organizedBy: "Organized by",
      showInfoBtn: "Show Information & Hours",
      exhibitorSupport: "Exhibitor Support",
      upcomingDatesLabel: "Upcoming Dates",
      upcomingDatesValue: "Spring: 15–18 Apr 2027 · Autumn: 14–17 Oct 2027",
      openingHoursLabel: "Opening Hours",
      openingHoursValue: "Daily 09:30 – 18:00 (Final Day until 17:00)",
      venueLabel: "Venue Location",
      venueValue: "Metro International Expo Center, Halls 1–6",
      bookStand: "Book a Stand",
      registerVisit: "Register to Visit",
      items: [
        {
          id: "exhibit",
          label: "Exhibit",
          columns: [
            {
              heading: "Exhibition Opportunities",
              links: [
                {
                  label: "Why Exhibit at Jawhar",
                  href: "#audience",
                  description: "Reach 42,000+ qualified procurement leaders",
                },
                {
                  label: "2027 Floor Plan & Halls",
                  href: "#categories",
                  description: "Explore 68,000 m² across 6 interconnected halls",
                },
                {
                  label: "Book a Stand",
                  href: "#editions",
                  description: "Reserve turnkey or custom island pavilions",
                },
              ],
            },
            {
              heading: "Exhibitor Resources",
              links: [
                {
                  label: "Post-Show Impact Report",
                  href: "#stats",
                  description: "Verified buyer demographics & trade volume",
                },
                {
                  label: "Modular Sustainable Booths",
                  href: "#sustainability",
                  description: "Zero-waste stand guidelines & credits",
                },
                {
                  label: "Sponsorship Packages",
                  href: "#tech-showcase",
                  description: "High-visibility brand & digital placements",
                },
              ],
            },
          ],
        },
        {
          id: "visit",
          label: "Visit",
          columns: [
            {
              heading: "Plan Your Visit",
              links: [
                {
                  label: "Why Attend",
                  href: "#pillars",
                  description: "6 strategic advantages for trade buyers",
                },
                {
                  label: "Product Sectors",
                  href: "#categories",
                  description: "Browse 8 industrial & commercial categories",
                },
                {
                  label: "Visitor Badge Registration",
                  href: "#hero",
                  description: "Fast-track accreditation for trade professionals",
                },
              ],
            },
            {
              heading: "Buyer Programs",
              links: [
                {
                  label: "Hosted Buyer Matchmaking",
                  href: "#side-events",
                  description: "Pre-scheduled 1-on-1 sourcing meetings",
                },
                {
                  label: "Technology Showcase",
                  href: "#tech-showcase",
                  description: "Live equipment & software demonstrations",
                },
                {
                  label: "Upcoming Editions",
                  href: "#editions",
                  description: "Spring & Autumn 2027 calendar",
                },
              ],
            },
          ],
        },
        {
          id: "program",
          label: "Program & Events",
          columns: [
            {
              heading: "Concurrent Agenda",
              links: [
                {
                  label: "Executive Trade Summit",
                  href: "#side-events",
                  description: "Keynotes on resilient global supply chains",
                },
                {
                  label: "Applied Tech Workshops",
                  href: "#side-events",
                  description: "Hands-on engineering & automation labs",
                },
                {
                  label: "Sustainability Forum",
                  href: "#sustainability",
                  description: "Circular manufacturing & green logistics",
                },
              ],
            },
          ],
        },
        {
          id: "venue",
          label: "Venue & Travel",
          columns: [
            {
              heading: "Logistics & Hospitality",
              links: [
                {
                  label: "Metro International Expo Center",
                  href: "#editions",
                  description: "Direct rail link to international airport",
                },
                {
                  label: "Partner Hotels & Shuttles",
                  href: "#footer",
                  description: "Negotiated delegate rates across the district",
                },
                {
                  label: "Accessibility & Concierge",
                  href: "#footer",
                  description: "Multilingual on-site assistance desks",
                },
              ],
            },
          ],
        },
        {
          id: "media",
          label: "Media",
          columns: [
            {
              heading: "Press & Insights",
              links: [
                {
                  label: "Press Accreditation",
                  href: "#newsletter",
                  description: "Media lounge access & interview booking",
                },
                {
                  label: "Industry Updates",
                  href: "#newsletter",
                  description: "Monthly trade briefs & exhibitor spotlights",
                },
              ],
            },
          ],
        },
      ],
    },
    hero: {
      dateText: "14–17 October 2027",
      venueText: "Metro International Expo Center · Halls 1–6",
      headlinePrefix: "Jawhar: Where Global Industry ",
      headlineAccent: "Connects & Trades",
      subtitle:
        "The premier international B2B trade exhibition uniting precision manufacturers, supply-chain pioneers, and institutional buyers from over 115 countries across four high-impact days.",
      ctaVisitor: "Register as a Buyer",
      ctaExhibitor: "Book Exhibition Space",
      trustFloor: "68,000 m² Exhibition Floor",
      trustVisitors: "42,000+ Accredited Trade Professionals",
      snapshotKicker: "2027 Exhibition Snapshot",
      snapshotTitle: "Six Dedicated Industry Halls",
      snapExhibitors: "Verified Exhibitors",
      snapNations: "Represented Nations",
      snapKeynotes: "Executive Keynotes",
      snapSectors: "Core Product Sectors",
      earlyBirdTitle: "Early-Bird Pavilion Allocation",
      earlyBirdText:
        "Prime island & corner stands open for Q1 reservation.",
      viewDates: "View Dates",
    },
    editions: {
      kicker: "2027 Calendar",
      title: "Upcoming B2B Editions",
      subtitle:
        "Two strategically timed annual gatherings aligned with global industrial procurement cycles and seasonal sourcing budgets.",
      viewHallAllocation: "View Hall Allocation →",
      items: [
        {
          id: "spring-2027",
          season: "Spring Edition",
          badge: "Registration Open",
          title: "Jawhar Expo — Spring 2027",
          dates: "15–18 April 2027",
          venue: "Halls 1–4 · Metro International Expo Center",
          description:
            "Focused on agile sourcing, mid-year inventory procurement, and emerging regional manufacturing partnerships across 45+ product pavilions.",
          highlights: [
            "950+ Verified Suppliers",
            "Spring Sourcing Forum",
            "4-Day Buyer Concierge",
          ],
          ctaLabel: "Explore Spring Edition",
          accentStyle: "gold",
        },
        {
          id: "autumn-2027",
          season: "Flagship Edition",
          badge: "Stand Booking Active",
          title: "Jawhar Expo — Autumn 2027",
          dates: "14–17 October 2027",
          venue: "Halls 1–6 · Metro International Expo Center",
          description:
            "Our flagship annual gathering uniting global industrial leaders, enterprise tech pioneers, and national trade delegations under one roof.",
          highlights: [
            "1,450+ Global Exhibitors",
            "Executive Trade Summit",
            "68,000 m² Exhibition Floor",
          ],
          ctaLabel: "Explore Autumn Flagship",
          accentStyle: "dark",
        },
      ],
    },
    audience: {
      kicker: "Two Perspectives · One Marketplace",
      title: "Built for Buyers & Exhibitors Alike",
      visitorsBadge: "For Trade Visitors",
      visitorsTitle: "Source Faster. Verify Directly.",
      visitorsDesc:
        "Designed for procurement directors, product engineers, wholesalers, and retail buyers seeking direct factory relationships and emerging manufacturing technologies.",
      visitorsCta: "Get Your Visitor Badge",
      visitorsLink: "Why Visit? →",
      visitorsBenefits: [
        "Compare 1,450+ vetted OEMs and tier-one suppliers in one venue",
        "Explore eight specialized industrial halls with live machinery demos",
        "Access complimentary Hosted Buyer concierge & translation lounges",
        "Source new regional partners to build resilient supply chains",
      ],
      exhibitorsBadge: "For Exhibitors",
      exhibitorsTitle: "Showcase Globally. Close Deals.",
      exhibitorsDesc:
        "Position your brand in front of international trade delegations, enterprise buyers, and regional distributors across four high-intent commercial days.",
      exhibitorsCta: "Book Your Stand",
      exhibitorsLink: "Post-Show Metrics →",
      exhibitorsBenefits: [
        "Engage 42,000+ qualified buyers with active annual procurement budgets",
        "Choose from turnkey modular stands or custom multi-story islands",
        "Capture instant digital leads with QR badge telemetry & analytics",
        "Amplify product launches via press briefings and Tech Showcase slots",
      ],
    },
    stats: [
      {
        value: 1450,
        suffix: "+",
        label: "Global Exhibitors",
        sublabel: "Manufacturers & solution providers",
      },
      {
        value: 42000,
        suffix: "+",
        label: "Trade Visitors",
        sublabel: "Verified procurement decision-makers",
      },
      {
        value: 115,
        suffix: "+",
        label: "Countries Represented",
        sublabel: "International pavilions & delegations",
      },
      {
        value: 68000,
        suffix: " m²",
        label: "Exhibition Space",
        sublabel: "Six interconnected modern halls",
      },
    ],
    pillars: {
      kicker: "Why Attend",
      title: "Six Strategic Pillars of Jawhar Expo",
      subtitle:
        "Every square meter of the exhibition is structured to maximize qualified discovery, technical validation, and commercial ROI.",
      items: [
        {
          number: "01",
          title: "Direct Global Sourcing",
          description:
            "Evaluate finished goods, raw components, and OEM capabilities face-to-face with vetted international manufacturers.",
          iconName: "Globe",
        },
        {
          number: "02",
          title: "Curated B2B Matchmaking",
          description:
            "Schedule targeted 1-on-1 commercial meetings before doors open using our AI-assisted buyer-supplier matching portal.",
          iconName: "Handshake",
        },
        {
          number: "03",
          title: "Live Technology Demos",
          description:
            "Inspect next-generation industrial automation, quality inspection rigs, and enterprise supply software running in real time.",
          iconName: "Cpu",
        },
        {
          number: "04",
          title: "Verified Trade Compliance",
          description:
            "Navigate cross-border tariffs, customs standards, and ESG certifications with dedicated regulatory advisory clinics.",
          iconName: "ShieldCheck",
        },
        {
          number: "05",
          title: "Market Intelligence Briefings",
          description:
            "Gain actionable 2027–2028 commodity forecasts and regional demand insights directly from chief economists and analysts.",
          iconName: "TrendingUp",
        },
        {
          number: "06",
          title: "End-to-End Supply Integration",
          description:
            "Connect every link in your operational chain—from upstream materials and tooling to cold-chain freight and packaging.",
          iconName: "Layers",
        },
      ],
    },
    categories: {
      kicker: "Exhibition Floor Directory",
      title: "Core Product Categories",
      allHalls: "All Halls",
      exhibitorsSuffix: "Exhibitors",
      hallFilters: [
        { key: "ALL", label: "All" },
        { key: "Hall 1", label: "Hall 1" },
        { key: "Hall 2", label: "Hall 2" },
        { key: "Hall 3", label: "Hall 3" },
        { key: "Hall 4", label: "Hall 4" },
        { key: "Hall 5", label: "Hall 5" },
        { key: "Hall 6", label: "Hall 6" },
      ],
      items: [
        {
          id: "automation",
          name: "Industrial Automation",
          hallKey: "Hall 1",
          hallLabel: "Hall 1",
          exhibitorsCount: 240,
          summary: "Robotics, PLC controls, vision sensors, and cobot assembly cells.",
        },
        {
          id: "precision",
          name: "Precision Components",
          hallKey: "Hall 2",
          hallLabel: "Hall 2",
          exhibitorsCount: 310,
          summary: "CNC machined parts, micro-fasteners, bearings, and custom alloys.",
        },
        {
          id: "logistics",
          name: "Supply Chain & Logistics",
          hallKey: "Hall 3",
          hallLabel: "Hall 3",
          exhibitorsCount: 185,
          summary: "Autonomous warehousing, freight forwarding, and fleet telemetry.",
        },
        {
          id: "smart-mfg",
          name: "Smart Manufacturing",
          hallKey: "Hall 1",
          hallLabel: "Hall 1",
          exhibitorsCount: 195,
          summary: "Additive 3D production, digital twins, and predictive maintenance.",
        },
        {
          id: "packaging",
          name: "Materials & Packaging",
          hallKey: "Hall 4",
          hallLabel: "Hall 4",
          exhibitorsCount: 170,
          summary: "Recyclable polymers, protective crating, and high-speed labeling.",
        },
        {
          id: "software",
          name: "Enterprise Software",
          hallKey: "Hall 5",
          hallLabel: "Hall 5",
          exhibitorsCount: 120,
          summary: "ERP suites, procurement orchestration, and customs automation.",
        },
        {
          id: "energy",
          name: "Clean Energy Systems",
          hallKey: "Hall 6",
          hallLabel: "Hall 6",
          exhibitorsCount: 135,
          summary: "Industrial microgrids, battery storage, and heat recovery units.",
        },
        {
          id: "metrology",
          name: "Quality & Testing",
          hallKey: "Hall 2",
          hallLabel: "Hall 2",
          exhibitorsCount: 95,
          summary: "Non-destructive testing, laser metrology, and ISO calibration labs.",
        },
      ],
      techKicker: "Innovation Pavilions",
      techTitle: "Technology Showcase",
      techSubtitle:
        "Experience live industrial systems, digital supply platforms, and automated inspection rigs in dedicated demonstration zones.",
      viewSpecs: "View Showcase Specs",
      keyParams: "Key Demonstration Parameters",
      closePreview: "Close Preview",
      techItems: [
        {
          id: "autonomous-cell",
          category: "Automation",
          title: "Modular Robotic Assembly Cell",
          hallTag: "Hall 1 · Booth A14",
          description:
            "Live multi-axis collaborative assembly line demonstrating sub-millimeter repeatability and zero-downtime tool changes.",
          specs: ["±0.02 mm precision", "18-sec cycle changeover", "OPC-UA native"],
          gradientClass: "from-[#1c1c1c] via-[#2d261d] to-[#c4975b]/40",
        },
        {
          id: "digital-twin",
          category: "Smart Factory",
          title: "Real-Time Supply Digital Twin",
          hallTag: "Hall 5 · Booth C08",
          description:
            "Interactive spatial simulation linking live floor sensors with global port transit feeds to predict bottlenecks days ahead.",
          specs: ["Live telemetry sync", "Scenario stress-testing", "API-first ERP"],
          gradientClass: "from-[#161b22] via-[#232933] to-[#4d5b6e]/50",
        },
        {
          id: "laser-inspection",
          category: "Metrology",
          title: "Inline Optical Defect Scanner",
          hallTag: "Hall 2 · Booth B22",
          description:
            "High-throughput machine vision rig inspecting 1,200 precision components per minute with automated reject sorting.",
          specs: ["1,200 parts/min", "4K multi-angle optics", "Zero contact"],
          gradientClass: "from-[#211d1a] via-[#3a2f23] to-[#c4975b]/50",
        },
        {
          id: "green-microgrid",
          category: "Clean Energy",
          title: "Factory Microgrid & Storage Node",
          hallTag: "Hall 6 · Booth F04",
          description:
            "Scalable industrial battery architecture engineered for peak-shaving and uninterrupted automated manufacturing lines.",
          specs: ["2.4 MWh modular rack", "96% round-trip eff.", "UL/IEC certified"],
          gradientClass: "from-[#18211d] via-[#23312b] to-[#567567]/50",
        },
      ],
    },
    sideEvents: {
      kicker: "Concurrent Program",
      title: "Side-Events, Summits & Workshops",
      subtitle:
        "Complement floor sourcing with executive briefings, technical engineering clinics, and curated buyer-supplier matchmaking.",
      reserveSeat: "Reserve Priority Seat",
      items: [
        {
          id: "summit",
          tag: "Conference",
          title: "Executive Trade & Supply Summit",
          schedule: "Day 1–2 · 10:00 – 16:30",
          location: "Main Auditorium, Level 2",
          description:
            "Thirty-plus C-suite panels examining nearshoring economics, resilient supplier diversification, and cross-border trade finance.",
          highlights: [
            "45 International Speakers",
            "Simultaneous Translation",
            "Executive Networking Lunch",
          ],
        },
        {
          id: "workshops",
          tag: "Hands-On Labs",
          title: "Applied Innovation Workshops",
          schedule: "Day 1–4 · Hourly Sessions",
          location: "Tech Arena, Hall 5",
          description:
            "Practical 45-minute engineering clinics covering AI quality control, automated customs compliance, and smart warehouse retrofits.",
          highlights: [
            "Live Equipment Walkthroughs",
            "CPD Accreditation Credits",
            "Open Q&A with Engineers",
          ],
        },
        {
          id: "matchmaking",
          tag: "VIP Sourcing",
          title: "Hosted Buyer Matchmaking Lounge",
          schedule: "Daily · 09:30 – 18:00",
          location: "Executive Lounge, Hall 3",
          description:
            "Private concierge-assisted table meetings pairing qualified volume buyers with pre-vetted export-ready manufacturers.",
          highlights: [
            "Pre-Booked 30-Min Slots",
            "Dedicated Trade Advisors",
            "Private Meeting Suites",
          ],
        },
      ],
    },
    newsletter: {
      kicker: "Trade Intelligence Dispatch",
      title: "Receive Exhibitor Lists & Early Registration Alerts",
      subtitle:
        "Stay ahead of floorplan releases, sector reports, and VIP buyer accreditation windows for both 2027 editions.",
      rolePrompt: "I am registering as:",
      roles: [
        { value: "BUYER", label: "Buyer" },
        { value: "EXHIBITOR", label: "Exhibitor" },
        { value: "MEDIA", label: "Media" },
      ],
      placeholder: "Enter your business email",
      submitBtn: "Subscribe",
      savingBtn: "Saving...",
      privacyNote:
        "Zero spam. Unsubscribe at any time in accordance with our data governance policy.",
      confirmedTitle: "Subscription Confirmed",
      updateBtn: "Update",
      networkError: "Network error. Please retry in a moment.",
    },
    sustainability: {
      kicker: "Responsible Exhibitions",
      title: "Our Three-Pillar Sustainability Commitment",
      subtitle:
        "Jawhar Expo embeds measurable environmental standards across stand construction, hall energy, and digital operations.",
      items: [
        {
          title: "Modular Zero-Waste Stands",
          metric: "85% Reusable Structures",
          description:
            "Our Better-Build standard replaces single-use timber framing with anodized aluminum modular systems and FSC-certified panels.",
          iconName: "Recycle",
        },
        {
          title: "Carbon-Neutral Logistics",
          metric: "100% Renewable Hall Power",
          description:
            "Consolidated freight marshaling, electric shuttle fleets, and verified renewable energy certificates across all six exhibition halls.",
          iconName: "Leaf",
        },
        {
          title: "Paperless Digital Operations",
          metric: "1.2M+ Brochures Saved",
          description:
            "Smart QR badge lead-capture, digital floor maps, and cloud exhibitor catalogs eliminate printed collateral waste.",
          iconName: "Smartphone",
        },
      ],
    },
    supporters: {
      title: "Institutional Supporters & Industry Councils",
      names: [
        "International Trade Council",
        "Global Manufacturers Guild",
        "World Freight Alliance",
        "Metro Export Board",
        "Industrial Quality Forum",
        "Circular Industry Network",
      ],
    },
    footer: {
      conciergeKicker: "Dedicated Trade Concierge",
      conciergeSubtitle:
        "Need assistance with stand allocation, group visas, or press accreditation?",
      liveDesk: "Live Exhibitor Desk",
      description:
        "An international B2B trade exhibition platform connecting global industrial manufacturers, supply-chain leaders, and institutional buyers.",
      organizedBy: "Organized By",
      columns: [
        {
          title: "Exhibit",
          links: [
            { label: "Why Exhibit", href: "#audience" },
            { label: "Book a Stand", href: "#editions" },
            { label: "Floor Plan & Halls", href: "#categories" },
            { label: "Modular Booth Standards", href: "#sustainability" },
            { label: "Post-Show Metrics", href: "#stats" },
          ],
        },
        {
          title: "Visit",
          links: [
            { label: "Visitor Registration", href: "#hero" },
            { label: "Why Attend", href: "#pillars" },
            { label: "Product Categories", href: "#categories" },
            { label: "Technology Showcase", href: "#tech-showcase" },
            { label: "Hosted Buyer Lounge", href: "#side-events" },
          ],
        },
        {
          title: "Venue & Media",
          links: [
            { label: "Metro Expo Center", href: "#editions" },
            { label: "Executive Summit", href: "#side-events" },
            { label: "Applied Workshops", href: "#side-events" },
            { label: "Industry Dispatch", href: "#newsletter" },
            { label: "Sustainability Report", href: "#sustainability" },
          ],
        },
      ],
      copyright: "© 2027 Jawhar Global Exhibitions Group. All rights reserved.",
      privacy: "Privacy Notice",
      terms: "Terms of Use",
      accessibility: "Accessibility",
      conduct: "Event Code of Conduct",
      adminPortal: "Admin Portal",
      top: "Top",
    },
    modal: {
      visitorHeading: "Register for Your Visitor Badge",
      exhibitorHeading: "Book Your Exhibition Stand",
      visitorSubtitle:
        "Complimentary trade accreditation for verified buyers, distributors, and corporate procurement teams.",
      exhibitorSubtitle:
        "Reserve floor space and request turnkey or custom island specifications from our exhibitor desk.",
      programSubtitle:
        "Confirm priority entry to concurrent summits, technical workshops, and matchmaking briefings.",
      venueName: "Metro International Expo Center",
      springOption: "Spring 2027 (Apr 15–18)",
      autumnOption: "Autumn 2027 (Oct 14–17)",
      fullNameLabel: "Full Name *",
      emailLabel: "Work Email *",
      phoneLabel: "Phone Number *",
      companyLabel: "Company / Organization *",
      countryLabel: "Country *",
      sectorLabel: "Industry Sector *",
      editionLabel: "Target Edition *",
      boothSizeLabel: "Preferred Booth Size *",
      boothSizes: [
        "9 m² Standard Shell",
        "18 m² Turnkey Shell",
        "36 m² Corner Island",
        "54+ m² Custom Pavilion",
      ],
      cancelBtn: "Cancel",
      submitBtn: "Submit Request",
      submittingBtn: "Submitting...",
      returnBtn: "Return to Page",
      successExhibitor: "Stand Inquiry Confirmed",
      successVisitor: "Visitor Registration Confirmed",
      ticketLabel: "Reference Ticket ID",
      roleExhibitor: "EXHIBITOR",
      roleVisitor: "VISITOR",
      networkError:
        "Network error while submitting your request. Please retry.",
    },
  },
};
