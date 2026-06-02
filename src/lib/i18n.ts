export type Locale = 'ar' | 'en';

type TranslationMap = {
  [key: string]: string | TranslationMap;
};

const translations: Record<Locale, TranslationMap> = {
  ar: {
    // App
    app: {
      slogan: 'حيث تروي كل بتلة قصة',
    },

    // Services Section
    services: {
      title: 'ما نقدمه',
      subtitle: 'خدمات فنية استثنائية لكل مناسبة',
      wedding: {
        title: 'تصميم الأعراس',
        desc: 'نحوّل أحلامك في يوم الزفاف إلى حقيقة زهرية مبهرجة',
      },
      events: {
        title: 'ديكور المناسبات',
        desc: 'تصاميم فريدة تضفي لمسة فنية على كل مناسبة',
      },
      custom: {
        title: 'باقات مخصصة',
        desc: 'باقات صُممت بعناية لتعكس ذوقك الخاص',
      },
      installations: {
        title: 'تركيبات زهرية',
        desc: 'منحوتات زهرية ضخمة تحوّل الفضاءات إلى عوالم ساحرة',
      },
    },

    // Brand Showcase
    brandShowcase: {
      tagline: 'تميّز في عالم الأزهار',
      subtitle: 'نستخدم أجود الزهور من أنحاء العالم لصنع تحف فنية تخلّد أجمل اللحظات',
    },

    // Navigation
    nav: {
      home: 'الرئيسية',
      museum: 'المتحف',
      moodBoard: 'لوحة الإلهام',
      moodboard: 'لوحة الإلهام',
      customizer: 'صمّم باقتك',
      caseStudies: 'دراسات الحالة',
      artisans: 'الفنّيون',
      journal: 'المجلة',
      contact: 'تواصل',
      openMenu: 'فتح القائمة',
    },

    // Hero Section
    hero: {
      preTitle: 'حديقة بلوم',
      title: 'حيث تروي كل بتلة قصة',
      subtitle: 'نحول الطبيعة إلى تحف فنية استثنائية، نتقن فن تنسيق الأزهار بعناية فائقة لصنع لحظات لا تُنسى',
      cta: 'اكتشف أعمالنا',
      scrollDown: 'استكشف المزيد',
      explore: 'استكشف أعمالنا',
      about: 'تعرّف علينا',
    },

    // Philosophy Section
    philosophy: {
      title: 'فلسفتنا',
      text: 'نؤمن بأن الزهور ليست مجرد زينة — بل هي لغة عالمية تعبّر عن المشاعر والأفكار التي تعجز الكلمات عن وصفها. كل تنسيق نصنعه هو قصة بصرية فريدة تجمع بين الطبيعة الخام والخيال البشري، نستخدم فيه أجود الأزهار من حول العالم لنصنع تحفاً فنية تليق بأهم لحظات حياتكم.',
    },

    // Exhibitions Section
    exhibitions: {
      title: 'معارض مميزة',
      subtitle: 'قطع فنية مختارة من مجموعتنا',
      viewStory: 'اقرأ القصة',
    },

    // Stats Section
    stats: {
      designs: 'تصميم فريد',
      experience: 'سنوات خبرة',
      events: 'حدث ناجح',
      handcrafted: 'صنع يدوي',
    },

    // Testimonials Section
    testimonials: {
      title: 'ماذا يقول عملاؤنا',
      subtitle: 'قصص حقيقية من قلوب سعيدة',
    },

    // Editorial Section
    editorial: {
      title: 'المجلة التحريرية',
      readMore: 'اقرأ المزيد',
    },

    // CTA Section
    cta: {
      title: 'لنصنع معاً لحظة لا تُنسى',
      subtitle: 'تواصل معنا لتحويل رؤيتك الزهرية إلى واقع يجسّد الجمال والأبدية',
      contact: 'تواصل معنا',
    },

    // Museum / Gallery Section
    museum: {
      title: 'المتحف',
      subtitle: 'معرض أعمالنا الفنية',
      description: 'كل قطعة في مجموعتنا هي رحلة فنية، من اللمسات الأولى إلى التميمة النهائية. اكتشف عالمنا المليء بالجمال والإبداع.',
      filterAll: 'الكل',
      filterWeddings: 'الأعراس',
      filterEvents: 'المناسبات',
      filterBouquets: 'الباقات',
      filterInstallations: 'التركيبات',
      viewProject: 'عرض المشروع',
      sort: {
        name: 'الاسم',
        color: 'اللون',
      },
      story: {
        concept: 'المفهوم التصميمي',
        materials: 'المواد المستخدمة',
      },
    },

    // Mood Board Section
    moodBoard: {
      title: 'لوحة الإلهام',
      subtitle: 'من أين نستلهم إبداعنا',
      description: 'نلتقط اللحظات والألوان والأفكار التي تلهم أعمالنا. مجموعة من الصور والأنماط التي تشكّل هويتنا الإبداعية.',
      colors: 'الألوان',
      textures: 'الملامس',
      patterns: 'الأنماط',
      seasons: 'المواسم',
      tagRomantic: 'رومانسي',
      tagModern: 'عصري',
      tagClassic: 'كلاسيكي',
      tagMinimal: 'بسيط',
      tagBold: 'جريء',
      tagEthereal: 'أثيري',
      tagLuxury: 'فاخر',
      tagVintage: 'كلاسيكي عتيق',
      tagOrganic: 'عضوي',
    },

    // Case Studies Section
    caseStudies: {
      title: 'دراسات الحالة',
      subtitle: 'قصص نجاحنا',
      description: 'نستعرض بعضاً من أبرز مشاريعنا وكيف حوّلنا رؤى عملائنا إلى واقع يجسّد الجمال والأناقة.',
      viewDetails: 'عرض التفاصيل',
      challenge: 'التحدي',
      solution: 'الحل',
      result: 'النتيجة',
      client: 'العميل',
      duration: 'المدة',
      category: 'التصنيف',
      backToCaseStudies: 'العودة لدراسات الحالة',
      weddingRoyal: {
        title: 'عرس ملكي في دمشق',
        description: 'تصميم زهور فاخر لاحتفال ملكي أقيم في قلب دمشق القديمة',
        challenge: 'تحويل قصر تاريخي إلى واحة من الأزهار مع الحفاظ على الطابع المعماري الأصلي',
        solution: 'استخدمنا تنسيقات زهور عملاقة مع ألوان ذهبية وبيضاء تعكس روعة المكان',
        result: 'أكثر من ٣٠٠٠ ضيف شهدوا تجربة بصرية استثنائية حظيت بإشادات واسعة',
      },
      boutiqueHotel: {
        title: 'تصميم فندق بوتيك',
        description: 'إعادة إحياء فضاءات فندقية بلمسات زهور فنية متغيرة',
        challenge: 'إنشاء تصميمات زهور متجددة أسبوعياً تحافظ على هوية الفندق الفاخرة',
        solution: 'طورنا نظام دورة فنية يتضمن ٤ تنسيقات موسمية فريدة',
        result: 'زيادة بنسبة ٤٥٪ في رضا الضيوف عن تجربة الفندق',
      },
      artExhibition: {
        title: 'معرض فني دولي',
        description: 'تكامل بين الأزهار والفن التشكيلي في معرض عالمي',
        challenge: 'خلق تجربة بصرية تجمع بين المنحوتات وتركيبات الأزهار الحية',
        solution: 'تعاوننا مع ٥ فنانين لابتكار تركيبات زهور تتفاعل مع الأعمال الفنية',
        result: 'استقطب المعرض أكثر من ١٠,٠٠٠ زائر خلال أسبوعين',
      },
      luxuryBrand: {
        title: 'حملة علامة تجارية فاخرة',
        description: 'تصميم زهور لإطلاق مجموعة عطر جديدة من دار أزياء رائدة',
        challenge: 'ترجمة رائحة العطر إلى تجربة بصرية بالأزهار',
        solution: 'ابتكرنا ١٢ تركيبة زهور كل منها يمثل مكوناً من مكونات العطر',
        result: 'تغطية إعلامية في أكثر من ٢٠ منشوراً عالمياً في مجلات الموضة',
      },
    },

    // Artisans Section
    artisans: {
      title: 'الفنّيون',
      subtitle: 'عائلة الإبداع',
      description: 'فريقنا من الفنّيين الموهوبين يجمع بين الحرفية العريقة والرؤية المعاصرة. تعرّف على الأشخاص الذين يصنعون السحر.',
      role: 'الدور',
      experience: 'سنوات الخبرة',
      specialties: 'التخصصات',
      featuredWorks: 'أبرز الأعمال',
      philosophy: 'الفلسفة',
      founder: 'المؤسس والمدير الإبداعي',
      headDesigner: 'مدير التصميم',
      floralArtist: 'فنان زهور',
      colorSpecialist: 'متخصص في الألوان',
      eventDesigner: 'مصمم المناسبات',
      profiles: {
        layal: {
          name: 'ليال حسّان',
          bio: 'مؤسسة حديقة بلوم وروحها الإبداعية. تجمع بين خبرة ١٥ عاماً في فن تنسيق الأزهار وشغف لا ينتهي بالجمال الطبيعي.',
          philosophy: 'أؤمن بأن كل زهرة تحمل قصة، ومهمتي أن أحكيها بطريقة تلامس القلوب.',
        },
        samir: {
          name: 'سامي الدِين',
          bio: 'فنان بصرية متعدد المواهب يدمج بين التصميم المعماري وفن الأزهار لخلق تركيبات استثنائية.',
          philosophy: 'الأزهار هي العمارة الطبيعية — أحوّلها إلى فضاءات تُلهم.',
        },
        nora: {
          name: 'نورا خليل',
          bio: 'خبيرة في علم الألوان والتنسيق البصري. تحوّل مفاهيم مجردة إلى تجارب بصرية مذهلة.',
          philosophy: 'اللون هو اللغة التي تتحدث بها الأزهار — وأنا أتقن هذه اللغة.',
        },
        rami: {
          name: 'رامي شاهين',
          bio: 'مصمم مناسبات بارع يجعل من كل حدث تجربة متكاملة تمزج بين الأزهار والضوء والمكان.',
          philosophy: 'الحدث المثالي هو الذي يُنسى مكانه ويُتذكر إحساسه.',
        },
      },
    },

    // Editorial Journal Section
    journal: {
      title: 'المجلة',
      subtitle: 'مقالات تحريرية',
      description: 'خفايا عالم الأزهار والإلهام والإبداع. مقالات متعمّقة وأفكار من قلب ورشة العمل.',
      readArticle: 'اقرأ المقال',
      readMore: 'اقرأ المزيد',
      latestIssue: 'أحدث الإصدار',
      featuredArticles: 'مقالات مميزة',
      articles: {
        artOfWabiSabi: {
          title: 'فن الوابي سابي في تنسيق الأزهار',
          excerpt: 'كيف نكتشف الجمال في الكمال غير المكتمل — رحلة في الفلسفة اليابانية وتطبيقاتها في فن الأزهار.',
          category: 'فلسفة الفن',
          date: '١٥ مايو ٢٠٢٥',
          readTime: '٨ دقائق قراءة',
        },
        damascusRoses: {
          title: 'ورود دمشق: تراث يتفتّح من جديد',
          excerpt: 'رحلة استكشافية في تاريخ ورود دمشق الأسطورية وكيف نحافظ على إرثها في أعمالنا المعاصرة.',
          category: 'تراث وإلهام',
          date: '٢ مايو ٢٠٢٥',
          readTime: '١٢ دقيقة قراءة',
        },
        colorPsychology: {
          title: 'سيكولوجية الألوان: ماذا تخبرنا أزهارك',
          excerpt: 'اكتشف كيف يؤثر لون الأزهار التي تختارها على مزاجك وعلاقاتك وذكرياتك.',
          category: 'علوم وتحليلات',
          date: '١٨ أبريل ٢٠٢٥',
          readTime: '٦ دقائق قراءة',
        },
        sustainableFloristry: {
          title: 'تنسيق الأزهار المستدام: نحو مستقبل أخضر',
          excerpt: 'كيف نحوّل عالمنا إلى أكثر استدامة دون المساومة على الجمال والجودة.',
          category: 'استدامة',
          date: '٥ أبريل ٢٠٢٥',
          readTime: '١٠ دقائق قراءة',
        },
      },
    },

    // Customizer Section
    customizer: {
      title: 'صمّم باقتك',
      subtitle: 'أداة التخصيص',
      description: 'أنشئ باقتك المثالية باختيار الألوان والأنماط والأزهار المفضّلة. ثم شاركنا رؤيتك.',
      selectColor: 'اختر اللون',
      selectStyle: 'اختر النمط',
      selectFlower: 'اختر الأزهار',
      selectService: 'اختر الخدمة',
      addNote: 'أضف ملاحظة',
      placeholderNote: 'اكتب رسالتك هنا...',
      share: 'مشاركة',
      reset: 'إعادة تعيين',
      flowerLabel: 'نوع الزهرة',
      colors: 'اللون',
      wrapping: 'التغليف',
      arrangement: 'نمط الترتيب',
      preview: 'معاينة الباقة',
      save: 'حفظ كصورة',
      stepIndicator: 'الخطوة',
      of: 'من',
      estimatedPrice: 'السعر التقديري',
      currency: 'ل.س',
      flowerCount: 'عدد الزهور',
      addFlowerBtn: 'أضف إلى الباقة',
      removeFlower: 'إزالة',
      yourDesign: 'تصميمك',
      stepService: 'الخدمة',
      stepFlowers: 'الزهور النادرة',
      stepColors: 'الألوان',
      stepArrangement: 'الترتيب',
      stepNote: 'الملاحظات',
      stepOne: 'اللون',
      stepTwo: 'النمط',
      stepThree: 'الأزهار',
      stepFour: 'الملاحظات',
      styles: {
        romantic: 'رومانسي',
        modern: 'عصري',
        classic: 'كلاسيكي',
        wildflower: 'برّي',
        minimalist: 'بسيط',
      },
      flowers: {
        rose: 'ورد',
        peony: 'بيوني',
        lily: 'زنبق',
        orchid: 'أوركيد',
        tulip: 'توليب',
        lavender: 'لافندر',
      },
    },

    // Contact Section
    contact: {
      title: 'تواصل معنا',
      subtitle: 'لنبدأ مشروعك القادم',
      description: 'نحن هنا لتحويل رؤيتك إلى واقع. أخبرنا عن فكرتك وسنتواصل معك في أقرب وقت.',
      formName: 'الاسم الكامل',
      formEmail: 'البريد الإلكتروني',
      formPhone: 'رقم الهاتف',
      formSubject: 'الموضوع',
      formMessage: 'رسالتك',
      formPlaceholder: 'أخبرنا عن مشروعك أو فكرتك...',
      formSend: 'إرسال الرسالة',
      formSending: 'جارٍ الإرسال...',
      formSuccess: 'تم إرسال رسالتك بنجاح!',
      formError: 'حدث خطأ. يرجى المحاولة مرة أخرى.',
      info: {
        address: 'دمشق، سوريا',
        addressDetail: 'شارع أبو رمانة، بناية بلوم',
        phone: '+963 999 123 456',
        email: 'info@bloomgarden.com',
        hours: 'الاثنين - السبت: ٩ ص - ٨ م',
        hoursSunday: 'الأحد: ١٠ ص - ٦ م',
      },
      social: {
        instagram: 'إنستاغرام',
        facebook: 'فيسبوك',
        tiktok: 'تيك توك',
      },
    },

    // Footer
    footer: {
      tagline: 'حيث يلتقي الجمال بالحرفية',
      quickLinks: 'روابط سريعة',
      newsletter: 'النشرة البريدية',
      newsletterPlaceholder: 'بريدك الإلكتروني',
      newsletterButton: 'اشترك',
      newsletterSuccess: 'تم الاشتراك بنجاح!',
      rights: '© ٢٠٢٥ حديقة بلوم. جميع الحقوق محفوظة.',
      madeWith: 'صُنع بكل حب',
      scrollToTop: 'العودة للأعلى',
    },

    // Common
    common: {
      loading: 'جارٍ التحميل...',
      error: 'حدث خطأ',
      retry: 'إعادة المحاولة',
      comingSoon: 'قريباً',
      viewAll: 'عرض الكل',
      back: 'العودة',
      next: 'التالي',
      previous: 'السابق',
      close: 'إغلاق',
      open: 'فتح',
      search: 'بحث',
      filter: 'تصفية',
      sort: 'ترتيب',
      share: 'مشاركة',
      download: 'تحميل',
      copied: 'تم النسخ!',
      happyClient: 'عميل سعيد',
    },
  },

  en: {
    // App
    app: {
      slogan: 'Where Every Petal Tells a Story',
    },

    // Services Section
    services: {
      title: 'What We Offer',
      subtitle: 'Exceptional Artistry for Every Occasion',
      wedding: {
        title: 'Wedding Design',
        desc: 'We transform your wedding dreams into a dazzling floral reality',
      },
      events: {
        title: 'Event Decoration',
        desc: 'Unique designs that add an artistic touch to every occasion',
      },
      custom: {
        title: 'Custom Bouquets',
        desc: 'Bouquets carefully designed to reflect your unique taste',
      },
      installations: {
        title: 'Floral Installations',
        desc: 'Grand floral sculptures that transform spaces into enchanting worlds',
      },
    },

    // Brand Showcase
    brandShowcase: {
      tagline: 'Excellence in Floral Artistry',
      subtitle: 'We use the finest flowers from around the world to craft masterpieces that immortalize the most beautiful moments',
    },

    // Navigation
    nav: {
      home: 'Home',
      museum: 'Museum',
      moodBoard: 'Mood Board',
      moodboard: 'Mood Board',
      customizer: 'Customizer',
      caseStudies: 'Case Studies',
      artisans: 'Artisans',
      journal: 'Journal',
      contact: 'Contact',
      openMenu: 'Open menu',
    },

    // Hero Section
    hero: {
      preTitle: 'Bloom Garden',
      title: 'Where Every Petal Tells a Story',
      subtitle: 'We transform nature into extraordinary works of art, mastering the craft of floral design with meticulous care to create unforgettable moments',
      cta: 'Discover Our Work',
      scrollDown: 'Explore More',
      explore: 'Explore Our Work',
      about: 'Meet Us',
    },

    // Philosophy Section
    philosophy: {
      title: 'Our Philosophy',
      text: 'We believe flowers are not mere decoration — they are a universal language expressing emotions and ideas that words fail to capture. Every arrangement we create is a unique visual story blending raw nature with human imagination, using the finest flowers from around the world to craft masterpieces worthy of life\'s most important moments.',
    },

    // Exhibitions Section
    exhibitions: {
      title: 'Featured Exhibitions',
      subtitle: 'Selected artworks from our collection',
      viewStory: 'Read the Story',
    },

    // Stats Section
    stats: {
      designs: 'Unique Designs',
      experience: 'Years of Experience',
      events: 'Successful Events',
      handcrafted: 'Handcrafted',
    },

    // Testimonials Section
    testimonials: {
      title: 'What Our Clients Say',
      subtitle: 'Real stories from happy hearts',
    },

    // Editorial Section
    editorial: {
      title: 'Editorial Journal',
      readMore: 'Read More',
    },

    // CTA Section
    cta: {
      title: 'Let\'s Create an Unforgettable Moment Together',
      subtitle: 'Contact us to transform your floral vision into a reality that embodies beauty and eternity',
      contact: 'Get in Touch',
    },

    // Museum / Gallery Section
    museum: {
      title: 'The Museum',
      subtitle: 'Our Artistic Portfolio',
      description: 'Every piece in our collection is an artistic journey, from the first touch to the final masterpiece. Discover our world of beauty and creativity.',
      filterAll: 'All',
      filterWeddings: 'Weddings',
      filterEvents: 'Events',
      filterBouquets: 'Bouquets',
      filterInstallations: 'Installations',
      viewProject: 'View Project',
      sort: {
        name: 'Name',
        color: 'Color',
      },
      story: {
        concept: 'Design Concept',
        materials: 'Materials Used',
      },
    },

    // Mood Board Section
    moodBoard: {
      title: 'Mood Board',
      subtitle: 'Where We Draw Inspiration',
      description: 'We capture the moments, colors, and ideas that inspire our work. A curated collection of images and patterns that shape our creative identity.',
      colors: 'Colors',
      textures: 'Textures',
      patterns: 'Patterns',
      seasons: 'Seasons',
      tagRomantic: 'Romantic',
      tagModern: 'Modern',
      tagClassic: 'Classic',
      tagMinimal: 'Minimal',
      tagBold: 'Bold',
      tagEthereal: 'Ethereal',
      tagLuxury: 'Luxury',
      tagVintage: 'Vintage',
      tagOrganic: 'Organic',
    },

    // Case Studies Section
    caseStudies: {
      title: 'Case Studies',
      subtitle: 'Our Success Stories',
      description: 'We showcase some of our most notable projects and how we transformed our clients\' visions into reality embodying beauty and elegance.',
      viewDetails: 'View Details',
      challenge: 'Challenge',
      solution: 'Solution',
      result: 'Result',
      client: 'Client',
      duration: 'Duration',
      category: 'Category',
      backToCaseStudies: 'Back to Case Studies',
      weddingRoyal: {
        title: 'Royal Wedding in Damascus',
        description: 'Luxury floral design for a royal celebration in the heart of Old Damascus',
        challenge: 'Transforming a historic palace into a floral oasis while preserving the original architectural character',
        solution: 'We used massive floral arrangements with gold and white colors reflecting the grandeur of the venue',
        result: 'Over 3,000 guests witnessed an exceptional visual experience that received widespread acclaim',
      },
      boutiqueHotel: {
        title: 'Boutique Hotel Design',
        description: 'Revitalizing hotel spaces with ever-changing artistic floral touches',
        challenge: 'Creating weekly-renewed floral designs that maintain the hotel\'s luxurious identity',
        solution: 'We developed an artistic rotation system featuring 4 unique seasonal arrangements',
        result: '45% increase in guest satisfaction with the hotel experience',
      },
      artExhibition: {
        title: 'International Art Exhibition',
        description: 'Integration of flowers and visual arts in a world-class exhibition',
        challenge: 'Creating a visual experience that combines sculptures with living floral installations',
        solution: 'Collaborated with 5 artists to create floral installations that interact with artworks',
        result: 'The exhibition attracted over 10,000 visitors in two weeks',
      },
      luxuryBrand: {
        title: 'Luxury Brand Campaign',
        description: 'Floral design for a new perfume collection launch by a leading fashion house',
        challenge: 'Translating a fragrance into a visual experience using flowers',
        solution: 'Created 12 floral installations each representing a component of the perfume',
        result: 'Media coverage in over 20 international fashion magazines',
      },
    },

    // Artisans Section
    artisans: {
      title: 'The Artisans',
      subtitle: 'Our Creative Family',
      description: 'Our team of talented artisans combines heritage craftsmanship with contemporary vision. Meet the people who make the magic happen.',
      role: 'Role',
      experience: 'Years of Experience',
      specialties: 'Specialties',
      featuredWorks: 'Featured Works',
      philosophy: 'Philosophy',
      founder: 'Founder & Creative Director',
      headDesigner: 'Head of Design',
      floralArtist: 'Floral Artist',
      colorSpecialist: 'Color Specialist',
      eventDesigner: 'Event Designer',
      profiles: {
        layal: {
          name: 'Layal Hassaan',
          bio: 'Founder of Bloom Garden and its creative soul. Combines 15 years of floral design expertise with an endless passion for natural beauty.',
          philosophy: 'I believe every flower carries a story, and my mission is to tell it in a way that touches hearts.',
        },
        samir: {
          name: 'Sami El-Din',
          bio: 'A multi-talented visual artist who merges architectural design with floral art to create extraordinary installations.',
          philosophy: 'Flowers are natural architecture — I transform them into spaces that inspire.',
        },
        nora: {
          name: 'Nora Khalil',
          bio: 'Expert in color science and visual composition. Transforms abstract concepts into stunning visual experiences.',
          philosophy: 'Color is the language flowers speak — and I am fluent in it.',
        },
        rami: {
          name: 'Rami Shahin',
          bio: 'An accomplished event designer who makes every occasion a complete experience blending flowers, light, and space.',
          philosophy: 'The perfect event is one where you forget the place and remember the feeling.',
        },
      },
    },

    // Editorial Journal Section
    journal: {
      title: 'The Journal',
      subtitle: 'Editorial Articles',
      description: 'Secrets of the floral world, inspiration, and creativity. In-depth articles and ideas from the heart of our workshop.',
      readArticle: 'Read Article',
      readMore: 'Read More',
      latestIssue: 'Latest Issue',
      featuredArticles: 'Featured Articles',
      articles: {
        artOfWabiSabi: {
          title: 'The Art of Wabi-Sabi in Floral Design',
          excerpt: 'Discovering beauty in imperfection — a journey into Japanese philosophy and its applications in floral art.',
          category: 'Art Philosophy',
          date: 'May 15, 2025',
          readTime: '8 min read',
        },
        damascusRoses: {
          title: 'Damascus Roses: A Heritage Reblooming',
          excerpt: 'An exploratory journey into the history of legendary Damascus roses and how we preserve their legacy in our contemporary work.',
          category: 'Heritage & Inspiration',
          date: 'May 2, 2025',
          readTime: '12 min read',
        },
        colorPsychology: {
          title: 'Color Psychology: What Your Flowers Reveal',
          excerpt: 'Discover how the color of flowers you choose affects your mood, relationships, and memories.',
          category: 'Science & Analysis',
          date: 'April 18, 2025',
          readTime: '6 min read',
        },
        sustainableFloristry: {
          title: 'Sustainable Floristry: Toward a Greener Future',
          excerpt: 'How we make our world more sustainable without compromising on beauty and quality.',
          category: 'Sustainability',
          date: 'April 5, 2025',
          readTime: '10 min read',
        },
      },
    },

    // Customizer Section
    customizer: {
      title: 'Design Your Bouquet',
      subtitle: 'Customization Tool',
      description: 'Create your perfect bouquet by choosing colors, styles, and preferred flowers. Then share your vision with us.',
      selectColor: 'Choose Color',
      selectStyle: 'Choose Style',
      selectFlower: 'Choose Flowers',
      selectService: 'Select Service',
      addNote: 'Add a Note',
      placeholderNote: 'Write your message here...',
      share: 'Share',
      reset: 'Reset',
      flowerLabel: 'Flower Type',
      colors: 'Color',
      wrapping: 'Wrapping',
      arrangement: 'Arrangement Style',
      preview: 'Bouquet Preview',
      save: 'Save as Image',
      stepIndicator: 'Step',
      of: 'of',
      estimatedPrice: 'Estimated Price',
      currency: 'SYP',
      flowerCount: 'Flower Count',
      addFlowerBtn: 'Add to Bouquet',
      removeFlower: 'Remove',
      yourDesign: 'Your Design',
      stepService: 'Service',
      stepFlowers: 'Rare Flowers',
      stepColors: 'Colors',
      stepArrangement: 'Arrangement',
      stepNote: 'Notes',
      stepOne: 'Color',
      stepTwo: 'Style',
      stepThree: 'Flowers',
      stepFour: 'Notes',
      styles: {
        romantic: 'Romantic',
        modern: 'Modern',
        classic: 'Classic',
        wildflower: 'Wildflower',
        minimalist: 'Minimalist',
      },
      flowers: {
        rose: 'Rose',
        peony: 'Peony',
        lily: 'Lily',
        orchid: 'Orchid',
        tulip: 'Tulip',
        lavender: 'Lavender',
      },
    },

    // Contact Section
    contact: {
      title: 'Get in Touch',
      subtitle: 'Let\'s Start Your Next Project',
      description: 'We\'re here to turn your vision into reality. Tell us about your idea and we\'ll get back to you as soon as possible.',
      formName: 'Full Name',
      formEmail: 'Email Address',
      formPhone: 'Phone Number',
      formSubject: 'Subject',
      formMessage: 'Your Message',
      formPlaceholder: 'Tell us about your project or idea...',
      formSend: 'Send Message',
      formSending: 'Sending...',
      formSuccess: 'Your message was sent successfully!',
      formError: 'An error occurred. Please try again.',
      info: {
        address: 'Damascus, Syria',
        addressDetail: 'Abu Roumaneh Street, Bloom Building',
        phone: '+963 999 123 456',
        email: 'info@bloomgarden.com',
        hours: 'Monday - Saturday: 9 AM - 8 PM',
        hoursSunday: 'Sunday: 10 AM - 6 PM',
      },
      social: {
        instagram: 'Instagram',
        facebook: 'Facebook',
        tiktok: 'TikTok',
      },
    },

    // Footer
    footer: {
      tagline: 'Where Beauty Meets Craftsmanship',
      quickLinks: 'Quick Links',
      newsletter: 'Newsletter',
      newsletterPlaceholder: 'Your email address',
      newsletterButton: 'Subscribe',
      newsletterSuccess: 'Subscribed successfully!',
      rights: '© 2025 Bloom Garden. All rights reserved.',
      madeWith: 'Made with love',
      scrollToTop: 'Back to Top',
    },

    // Common
    common: {
      loading: 'Loading...',
      error: 'An error occurred',
      retry: 'Retry',
      comingSoon: 'Coming Soon',
      viewAll: 'View All',
      back: 'Back',
      next: 'Next',
      previous: 'Previous',
      close: 'Close',
      open: 'Open',
      search: 'Search',
      filter: 'Filter',
      sort: 'Sort',
      share: 'Share',
      download: 'Download',
      copied: 'Copied!',
      happyClient: 'Happy Client',
    },
  },
} as const;

/**
 * Get a translation by dot-notation path.
 * e.g. t('ar', 'nav.home') => 'الرئيسية'
 * e.g. t('en', 'hero.title') => 'Where Every Petal Tells a Story'
 */
export function t(locale: Locale, path: string): string {
  const keys = path.split('.');
  let current: string | TranslationMap | undefined = translations[locale];

  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = (current as TranslationMap)[key];
    } else {
      // Fallback to English if Arabic key not found
      let fallback: string | TranslationMap | undefined = translations.en;
      for (const fbKey of keys) {
        if (fallback && typeof fallback === 'object' && fbKey in fallback) {
          fallback = (fallback as TranslationMap)[fbKey];
        } else {
          return path;
        }
      }
      return typeof fallback === 'string' ? fallback : path;
    }
  }

  return typeof current === 'string' ? current : path;
}

export default translations;
