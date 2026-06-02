"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  ArrowRight,
  X,
  Check,
  Sparkles,
  Layers,
  ChevronLeft,
} from "lucide-react";
import { usePageStore } from "@/store/usePageStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguageStore } from "@/store/useLanguageStore";
import { t } from "@/lib/i18n";

interface CaseStudy {
  id: string;
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  image: string;
  concept: { ar: string; en: string };
  challenge: { ar: string; en: string };
  solution: { ar: string; en: string };
  materials: { ar: string[]; en: string[] };
  color: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "cs-1",
    title: { ar: "زفاف فاخر في دمشق", en: "Luxury Damascus Wedding" },
    subtitle: {
      ar: "تصميم زهري كامل لقاعة زفاف فخمة في قلب دمشق القديمة",
      en: "Complete floral design for a luxury wedding hall in the heart of Old Damascus",
    },
    image: "/images/case-study-wedding.jpg",
    concept: {
      ar: "الرؤية كانت خلق تجربة زهرية تناسب عراقة المكان ورومانسية المناسبة. استخدمنا مزيجاً من الورود البيضاء والبيوني لتعكس النقاء والفخامة.",
      en: "The vision was to create a floral experience matching the venue's heritage and the occasion's romance. We used a blend of white roses and peonies to reflect purity and luxury.",
    },
    challenge: {
      ar: "التحدي كان في تحقيق التوازن بين الحفاظ على الطابع المعماري التاريخي للقاعة وإضافة لمسة عصرية تناسب أذواق العروسين الشابة.",
      en: "The challenge was balancing the preservation of the venue's historical architectural character while adding a modern touch suited to the young couple's tastes.",
    },
    solution: {
      ar: "صممنا أقواساً زهرية بأسلوب عصري مع استخدام خيوط ذهبية رفيعة وعناصر زجاجية شفافة. كل قطعة صُنعت يدوياً على مدار أسبوع كامل.",
      en: "We designed modern-style floral arches with fine gold threads and transparent glass elements. Each piece was handcrafted over a full week.",
    },
    materials: {
      ar: ["ورد أبيض إيطالي", "بيوني شجرة", "رانونكولوس", "خضراء متدلية", "شريطة ذهبية", "أقواس معدنية", "شموع عائمة"],
      en: ["Italian White Roses", "Tree Peonies", "Ranunculus", "Trailing Greenery", "Gold Ribbon", "Metal Arches", "Floating Candles"],
    },
    color: "from-purple-900/80",
  },
  {
    id: "cs-2",
    title: { ar: "حفل إطلاق منتج فاخر", en: "Luxury Product Launch" },
    subtitle: {
      ar: "تنسيق زهري لعلامة أزياء رائدة خلال حفل إطلاق مجموعتها الجديدة",
      en: "Floral arrangement for a leading fashion brand during their new collection launch",
    },
    image: "/images/event-decor.jpg",
    concept: {
      ar: "المفهوم تصوري مستوحى من هوية العلامة التجارية — أناقة مينيمالية مع لمسات من الألوان الداكنة الفاخرة.",
      en: "A conceptual design inspired by the brand identity — minimalist elegance with touches of dark luxury colors.",
    },
    challenge: {
      ar: "تحويل مساحة تجارية واسعة إلى بيئة حميمية وفاخرة باستخدام الزهور فقط، دون حواجز مادية.",
      en: "Transforming a wide commercial space into an intimate and luxurious environment using only flowers, without physical barriers.",
    },
    solution: {
      ar: "أنشأنا جدراناً زهرية متدرجة الارتفاع تعمل ك فواصل طبيعية، مع مراكز طاولات بأشكال هندسية غير تقليدية.",
      en: "We created graduated-height floral walls acting as natural dividers, with geometrically unconventional table centers.",
    },
    materials: {
      ar: ["أوركيد أسود", "ورد بورقوندي", "خشب الصندل", "خيزران", "إضاءة مخفية", "أحواض مائية"],
      en: ["Black Orchids", "Burgundy Roses", "Sandalwood", "Bamboo", "Hidden Lighting", "Water Basins"],
    },
    color: "from-violet-900/80",
  },
  {
    id: "cs-3",
    title: { ar: "تنسيق حديقة منزلية", en: "Home Garden Arrangement" },
    subtitle: {
      ar: "تحويل حديقة خاصة إلى واحة خضراء مزهرية على مدار الفصول",
      en: "Transforming a private garden into a year-round blooming green oasis",
    },
    image: "/images/arrangement-1.jpg",
    concept: {
      ar: "خلق مساحة خارجية تنبض بالحياة كل يوم، حيث تتجلى الطبيعة في أبهى صورها أمام باب المنزل.",
      en: "Creating an outdoor space that pulses with life every day, where nature manifests in its most beautiful form at the doorstep.",
    },
    challenge: {
      ar: "المناخ المحلي المتباين وتوفير إزهار مستمر على مدار ثمانية أشهر من السنة مع اختلاف درجات الحرارة.",
      en: "The varied local climate and providing continuous blooming over eight months of the year with fluctuating temperatures.",
    },
    solution: {
      ar: "اخترنا مزيجاً من النباتات الموسمية والمعمرة مع نظام ري ذكي وتصميم طبقي يضمن الإزهار الدائم.",
      en: "We chose a mix of seasonal and perennial plants with a smart irrigation system and layered design ensuring permanent bloom.",
    },
    materials: {
      ar: ["ورود شجرية", "لافندر", "ياسمين", "جاردينيا", "حصى زينة", "أحواض خشبية"],
      en: ["Tree Roses", "Lavender", "Jasmine", "Gardenia", "Decorative Pebbles", "Wooden Planters"],
    },
    color: "from-emerald-900/80",
  },
  {
    id: "cs-4",
    title: { ar: "حفل تخرج راقي", en: "Elegant Graduation Ceremony" },
    subtitle: {
      ar: "تصميم زهري مميز لحفل تخرج جامعي في أجواء احتفالية فريدة",
      en: "A distinctive floral design for a university graduation in a unique celebratory atmosphere",
    },
    image: "/images/mixed-bouquet.jpg",
    concept: {
      ar: "الاحتفال بالإنجاز بمزيج من الألوان المبهجة والزهور الموسمية تعبّق عن الفخر والأمل.",
      en: "Celebrating achievement with a mix of vibrant colors and seasonal flowers expressing pride and hope.",
    },
    challenge: {
      ar: "تصميم يليق بحدث أكاديمي رسمي مع الحفاظ على لمسة بهجة واحتفالية مناسبة.",
      en: "A design befitting a formal academic event while maintaining a touch of joy and appropriate festivity.",
    },
    solution: {
      ar: "استخدمنا لوحات ألوان دافئة مع تنسيقات معمارية للمنصة وأكاليل للخريجين باختلاف التخصصات.",
      en: "We used warm color palettes with architectural arrangements for the stage and garlands for graduates by specialty.",
    },
    materials: {
      ar: ["أقحوان ذهبي", "ورود حمراء وبيضاء", "دوار الشمس", "زهور ميدالية", "قاعدة خشبية منحوتة"],
      en: ["Golden Chrysanthemums", "Red & White Roses", "Sunflowers", "Medal Flowers", "Carved Wooden Base"],
    },
    color: "from-amber-900/80",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true } as const,
  transition: { duration: 0.7 },
};

export default function CaseStudiesPage() {
  const { locale } = useLanguageStore();
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  return (
    <div className="space-y-0">
      {/* Compact Section Header */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0a0a1a, #1a0a2e, #0a0a1a)' }}>
        {/* Animated gradient background */}
        <div className="absolute inset-0 opacity-30" style={{
          background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 50%, #8b5cf6 100%)',
          backgroundSize: '200% 200%',
          animation: 'gradientShift 8s ease infinite'
        }} />
        {/* Floating dots */}
        <div className="absolute top-6 left-[18%] w-2 h-2 rounded-full bg-purple-400/50" style={{ animation: 'floatingDot 4s ease-in-out infinite' }} />
        <div className="absolute top-14 right-[25%] w-1.5 h-1.5 rounded-full bg-purple-300/40" style={{ animation: 'floatingDotAlt 5s ease-in-out infinite 1s' }} />
        <div className="absolute bottom-8 left-[40%] w-2.5 h-2.5 rounded-full bg-violet-400/30" style={{ animation: 'floatingDot 6s ease-in-out infinite 0.5s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-6">
            <button onClick={() => { usePageStore.getState().setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-primary transition-colors">
              {locale === 'ar' ? 'الرئيسية' : 'Home'}
            </button>
            <ChevronLeft className="size-3" />
            <span className="text-white/70">{t(locale, 'caseStudies.title')}</span>
          </nav>

          {/* Title row with icon */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <Briefcase className="size-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                {t(locale, 'caseStudies.title')}
              </h1>
              <p className="text-sm text-white/50 mt-1">{t(locale, 'caseStudies.subtitle')}</p>
            </div>
          </div>

          {/* Case study thumbnails strip */}
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {caseStudies.map((cs) => (
              <div
                key={cs.id}
                className="group relative flex-shrink-0 w-48 sm:w-56 rounded-xl overflow-hidden cursor-pointer"
                onClick={() => setSelectedCase(cs)}
              >
                <div
                  className="aspect-[16/9] bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${cs.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-3">
                  <p className="text-white text-sm font-semibold truncate">
                    {locale === 'ar' ? cs.title.ar : cs.title.en}
                  </p>
                  <p className="text-white/50 text-xs truncate">
                    {locale === 'ar' ? cs.subtitle.ar : cs.subtitle.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {caseStudies.map((cs, i) => (
            <motion.article
              key={cs.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card hover:border-primary/20 transition-all duration-500"
            >
              {/* Full width hero image */}
              <div className="relative aspect-[21/9] bg-cover bg-center">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{ backgroundImage: `url(${cs.image})` }}
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${cs.color} via-${cs.color.split("/")[0].replace("from-", "")}/40 to-transparent`} />
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />

                <div className="absolute bottom-0 inset-x-0 p-6 lg:p-10">
                  <motion.div initial={false} className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
                      {locale === "ar" ? cs.title.ar : cs.title.en}
                    </h2>
                    <p className="text-white/70 text-sm sm:text-base max-w-2xl">
                      {locale === "ar" ? cs.subtitle.ar : cs.subtitle.en}
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                  {/* Concept */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="size-5 text-violet-400" />
                      <h3 className="text-lg font-bold text-foreground">
                        {t(locale, "caseStudies.concept")}
                      </h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {locale === "ar" ? cs.concept.ar : cs.concept.en}
                    </p>
                  </div>

                  {/* Challenge */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Layers className="size-5 text-amber-400" />
                      <h3 className="text-lg font-bold text-foreground">
                        {t(locale, "caseStudies.challenge")}
                      </h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {locale === "ar" ? cs.challenge.ar : cs.challenge.en}
                    </p>
                  </div>

                  {/* Solution */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Check className="size-5 text-emerald-400" />
                      <h3 className="text-lg font-bold text-foreground">
                        {t(locale, "caseStudies.solution")}
                      </h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {locale === "ar" ? cs.solution.ar : cs.solution.en}
                    </p>
                  </div>
                </div>

                {/* Materials */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-2">
                      {t(locale, "caseStudies.materials")}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(locale === "ar" ? cs.materials.ar : cs.materials.en).map((mat, mi) => (
                        <Badge
                          key={mi}
                          variant="outline"
                          className="rounded-full text-xs border-primary/20 text-primary bg-primary/5"
                        >
                          {mat}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="rounded-2xl border-primary/30 text-primary hover:bg-primary/5 shrink-0"
                    onClick={() => setSelectedCase(cs)}
                  >
                    {t(locale, "caseStudies.viewDetails")}
                    <ArrowRight className={`size-4 ${locale === "ar" ? "rotate-180 ms-2" : "me-2"}`} />
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Detailed Case Study Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedCase(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#0a0a1a] border border-white/10 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="relative aspect-[16/9] bg-cover bg-center">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${selectedCase.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1a] via-[#0a0a1a]/60 to-transparent" />
                <button
                  onClick={() => setSelectedCase(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors"
                >
                  <X className="size-5" />
                </button>
                <div className="absolute bottom-0 inset-x-0 p-6 lg:p-10">
                  <h2 className="text-2xl lg:text-4xl font-bold text-white mb-2">
                    {locale === "ar" ? selectedCase.title.ar : selectedCase.title.en}
                  </h2>
                  <p className="text-white/60">
                    {locale === "ar" ? selectedCase.subtitle.ar : selectedCase.subtitle.en}
                  </p>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 lg:p-10 space-y-8">
                {[
                  { icon: Sparkles, label: t(locale, "caseStudies.concept"), ar: selectedCase.concept.ar, en: selectedCase.concept.en, color: "text-violet-400" },
                  { icon: Layers, label: t(locale, "caseStudies.challenge"), ar: selectedCase.challenge.ar, en: selectedCase.challenge.en, color: "text-amber-400" },
                  { icon: Check, label: t(locale, "caseStudies.solution"), ar: selectedCase.solution.ar, en: selectedCase.solution.en, color: "text-emerald-400" },
                ].map((section, si) => (
                  <div key={si}>
                    <div className="flex items-center gap-2 mb-3">
                      <section.icon className={`size-5 ${section.color}`} />
                      <h3 className="text-lg font-bold text-white">{section.label}</h3>
                    </div>
                    <p className="text-white/70 leading-relaxed">
                      {locale === "ar" ? section.ar : section.en}
                    </p>
                  </div>
                ))}

                <div className="pt-4 border-t border-white/10">
                  <p className="text-sm font-semibold text-white mb-3">
                    {t(locale, "caseStudies.materials")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(locale === "ar" ? selectedCase.materials.ar : selectedCase.materials.en).map((mat, mi) => (
                      <Badge
                        key={mi}
                        className="rounded-full text-xs bg-white/10 text-white/80 border border-white/20"
                      >
                        {mat}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="rounded-2xl border-white/30 text-white hover:bg-white/10 w-full"
                  onClick={() => setSelectedCase(null)}
                >
                  {t(locale, "caseStudies.back")}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
