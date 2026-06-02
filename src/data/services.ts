import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "srv-1",
    title: "Wedding Decoration",
    titleAr: "تنسيق أعراس",
    description:
      "Transform your wedding venue into a floral wonderland. From breathtaking bridal bouquets and boutonnieres to grand arch installations and table centerpieces, our expert florists craft bespoke arrangements that perfectly match your theme and vision.",
    descriptionAr:
      "حوّل مكان حفل زفافك إلى عالم زهور ساحر. من باقات العروس والروز بوتونيير المذهلة إلى تركيبات القوس الكبرى وتنسيقات الطاولات، يصمم خبراؤنا ترتيبات فريدة تتناسب مع موضوعك ورؤيتك تمامًا.",
    image: "/images/event-decor.jpg",
    icon: "Heart",
    features: [
      "Bridal & bridesmaid bouquets",
      "Ceremony arch & backdrop design",
      "Reception table centerpieces",
      "Boutonnieres & corsages",
      "On-site setup & coordination",
      "Complimentary consultation",
    ],
    featuresAr: [
      "باقات العروس وعرائس الشرف",
      "تصميم قوس الحفل والخلفية",
      "تنسيقات طاولات الاستقبال",
      "روز بوتونيير وكورساج",
      "إعداد وتنسيق في الموقع",
      "استشارة مجانية",
    ],
    price: "From $500",
  },
  {
    id: "srv-2",
    title: "Event Flowers",
    titleAr: "أزهار المناسبات",
    description:
      "Make every event unforgettable with stunning floral designs. Whether it's a birthday celebration, anniversary dinner, baby shower, or corporate gala, we create captivating arrangements that set the mood and leave a lasting impression on your guests.",
    descriptionAr:
      "اجعل كل مناسبة لا تُنسى بتصاميم زهور مذهلة. سواء كان حفلة عيد ميلاد أو عشاء ذكرى سنوية أو حفلة استقبال مولود أو حفل مؤسسي، نقدم تنسيقات آسرة تضبط الأجواء وتترك انطباعًا دائمًا لدى ضيوفك.",
    image: "/images/event-decor.jpg",
    icon: "Sparkles",
    features: [
      "Custom-themed arrangements",
      "Stage & podium decoration",
      "Entrance & welcome displays",
      "Balloon & floral combinations",
      "Same-week turnaround available",
      "Event-day delivery & setup",
    ],
    featuresAr: [
      "تنسيقات حسب الموضوع المخصص",
      "تزيين المنصة والمحفل",
      "عرض المدخل والترحيب",
      "مجموعات بالونات وزهور",
      "إمكانية الإنجاز خلال الأسبوع",
      "توصيل وإعداد يوم المناسبة",
    ],
    price: "From $200",
  },
  {
    id: "srv-3",
    title: "Corporate Flowers",
    titleAr: "أزهار مؤسساتية",
    description:
      "Elevate your workspace with professionally curated floral subscriptions. Our corporate service provides fresh weekly or bi-weekly arrangements for lobbies, meeting rooms, and offices — enhancing your brand image and boosting employee well-being.",
    descriptionAr:
      "ارتقِ بمساحة عملك مع اشتراكات زهور مهنية متقنة. توفر خدمتنا المؤسساتية تنسيقات طازجة أسبوعية أو نصف شهرية لصالات الاستقبال وقاعات الاجتماعات والمكاتب — ما يعزز صورة علامتك التجارية ويرفع معنويات الموظفين.",
    image: "/images/arrangement-1.jpg",
    icon: "Palette",
    features: [
      "Weekly & bi-weekly subscriptions",
      "Custom branding & color schemes",
      "Lobby & reception arrangements",
      "Conference room displays",
      "Seasonal rotation plans",
      "Dedicated account manager",
    ],
    featuresAr: [
      "اشتراكات أسبوعية ونصف شهرية",
      "هوية بصرية وأنظمة ألوان مخصصة",
      "تنسيقات البهو والاستقبال",
      "عرض قاعات المؤتمرات",
      "خطط التناوب الموسمي",
      "مدير حساب مخصص",
    ],
    price: "From $150/mo",
  },
  {
    id: "srv-4",
    title: "Custom Bouquets",
    titleAr: "باقات مخصصة",
    description:
      "Design your dream bouquet with the guidance of our skilled florists. Choose from a wide selection of premium blooms, colors, and wrapping styles to create a one-of-a-kind arrangement that perfectly expresses your feelings and fits your budget.",
    descriptionAr:
      "صمم باقتك المثالية بتوجيه من مصممي الزهور المهرة لدينا. اختر من تشكيلة واسعة من الأزهار المميزة والألوان وأساليب التغليف لإنشاء ترتيب فريد من نوعه يعبر عن مشاعرك تمامًا ويناسب ميزانيتك.",
    image: "/images/mixed-bouquet.jpg",
    icon: "Gift",
    features: [
      "One-on-one design consultation",
      "Premium flower selection",
      "Custom wrapping & packaging",
      "Personalized greeting cards",
      "Size customization (S/M/L/XL)",
      "Photo preview before delivery",
    ],
    featuresAr: [
      "استشارة تصميم فردية",
      "اختيار زهور فاخرة",
      "تغليف وتعبئة مخصصة",
      "بطاقات تهنئة شخصية",
      "تخصيص المقاس (ص/م/ل/ك)",
      "معاينة صورة قبل التوصيل",
    ],
    price: "From $35",
  },
  {
    id: "srv-5",
    title: "Same Day Delivery",
    titleAr: "توصيل في نفس اليوم",
    description:
      "Need flowers in a hurry? Our reliable same-day delivery service ensures your thoughtful gift arrives fresh and on time, even when ordered at the last minute. Available across the city with eco-friendly packaging and real-time tracking.",
    descriptionAr:
      "هل تحتاج زهورًا بشكل عاجل؟ تضمن خدمة التوصيل في نفس اليوم الموثوقة وصول هديتك المميزة طازجة وفي الوقت المحدد، حتى عند الطلب في اللحظات الأخيرة. متاحة في جميع أنحاء المدينة مع تغليف صديق للبيئة وتتبع فوري.",
    image: "/images/delivery.jpg",
    icon: "Truck",
    features: [
      "Order before 2 PM for same-day",
      "Citywide coverage",
      "Real-time delivery tracking",
      "Eco-friendly packaging",
      "Photo confirmation on delivery",
      "7 days a week availability",
    ],
    featuresAr: [
      "اطلب قبل الثانية ظهرًا لنفس اليوم",
      "تغطية جميع أنحاء المدينة",
      "تتبع التوصيل فوريًا",
      "تغليف صديق للبيئة",
      "تأكيد بصورة عند التوصيل",
      "متاح سبعة أيام في الأسبوع",
    ],
    price: "$12 flat rate",
  },
];
