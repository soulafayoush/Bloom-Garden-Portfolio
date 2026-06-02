"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Palette,
  Flower2,
  Download,
  Share2,
  RotateCcw,
  Check,
  Sparkles,
  Heart,
  PartyPopper,
  Building2,
  Gift,
  Calendar,
  ChevronLeft,
  ChevronRight,
  X,
  Crown,
  MessageSquarePlus,
  Gem,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguageStore } from "@/store/useLanguageStore";
import { usePageStore } from "@/store/usePageStore";
import { t } from "@/lib/i18n";
import type { LucideIcon } from "lucide-react";

/* ───────────────────────── DATA ───────────────────────── */

interface FlowerType {
  id: string;
  ar: string;
  en: string;
  emoji: string;
  color: string;
  rare: boolean;
  desc_ar: string;
  desc_en: string;
  price: number;
}

interface ServiceType {
  id: string;
  ar: string;
  en: string;
  icon: LucideIcon;
  desc_ar: string;
  desc_en: string;
}

interface BouquetFlower {
  type: string;
  color: string;
  emoji: string;
  x: number;
  y: number;
  rotation: number;
  size: number;
  stemHeight: number;
}

const flowerTypes: FlowerType[] = [
  { id: "middlemist", ar: "ميدلماي الحمراء", en: "Middlemist Red", emoji: "🌹", color: "#CC2936", rare: true, desc_ar: "أندر زهرة في العالم", desc_en: "Rarest flower in the world", price: 85000 },
  { id: "juliet", ar: "وردة جولييت", en: "Juliet Rose", emoji: "🌺", color: "#E8A0BF", rare: true, desc_ar: "وردة بريطانية نادرة بقيمة ٣ ملايين", desc_en: "Rare British rose valued at £3M", price: 120000 },
  { id: "ghost", ar: "الأوركيد الشبح", en: "Ghost Orchid", emoji: "🤍", color: "#E8E8E8", rare: true, desc_ar: "أوركيد شبحي من غابات فلوريدا", desc_en: "Phantom orchid from Florida forests", price: 95000 },
  { id: "kadupul", ar: "كادوبول", en: "Kadupul Flower", emoji: "✨", color: "#FFE4B5", rare: true, desc_ar: "تتفتح ليلة واحدة فقط في السنة", desc_en: "Blooms only one night per year", price: 110000 },
  { id: "chocolate", ar: "كوسموس الشوكولاتة", en: "Chocolate Cosmos", emoji: "🟤", color: "#3E1F0D", rare: true, desc_ar: "زهرة بعبق الشوكولاتة الحقيقي", desc_en: "Flower with real chocolate scent", price: 70000 },
  { id: "lady", ar: "حذاء السيدة", en: "Lady's Slipper Orchid", emoji: "👞", color: "#9B5DE5", rare: true, desc_ar: "أوركيد نادر بشكل حذاء السيدة", desc_en: "Rare orchid shaped like a lady's slipper", price: 100000 },
];

const serviceTypes: ServiceType[] = [
  { id: "wedding", ar: "تنسيق زفاف", en: "Wedding Arrangement", icon: Heart, desc_ar: "تنسيقات زهور ملكية لكل فئات الزفاف", desc_en: "Royal floral arrangements for all wedding types" },
  { id: "event", ar: "ديكور مناسبات", en: "Event Decoration", icon: PartyPopper, desc_ar: "ديكورات زهرية احترافية للمناسبات الكبرى", desc_en: "Professional floral décor for major events" },
  { id: "corporate", ar: "زهور مؤسساتية", en: "Corporate Flowers", icon: Building2, desc_ar: "باقات وأنظمة زهور للمكاتب والفنادق", desc_en: "Bouquet systems for offices and hotels" },
  { id: "gift", ar: "باقات هدايا", en: "Gift Bouquets", icon: Gift, desc_ar: "باقات فاخرة مُغلّفة للهدايا الخاصة", desc_en: "Luxury wrapped bouquets for special gifts" },
  { id: "subscription", ar: "اشتراك شهري", en: "Monthly Subscription", icon: Calendar, desc_ar: "باقات جديدة توصلك كل شهر", desc_en: "Fresh bouquets delivered every month" },
  { id: "custom", ar: "تصميم مخصص", en: "Custom Design", icon: Sparkles, desc_ar: "تصميم فريد مصنوع حسب طلبك", desc_en: "A unique design crafted to your request" },
];

const colorOptions = [
  { id: "pink", ar: "وردي", en: "Pink", value: "#FF69B4" },
  { id: "purple", ar: "بنفسجي", en: "Purple", value: "#9B5DE5" },
  { id: "white", ar: "أبيض", en: "White", value: "#FFF5EE" },
  { id: "red", ar: "أحمر", en: "Red", value: "#DC143C" },
  { id: "yellow", ar: "أصفر", en: "Yellow", value: "#FFD700" },
  { id: "lavender", ar: "لافندر", en: "Lavender", value: "#B8A9C9" },
];

const arrangementStyles = [
  { id: "round", ar: "دائري", en: "Round" },
  { id: "cascade", ar: "متدلي", en: "Cascade" },
  { id: "handTied", ar: "ربط يدوي", en: "Hand-tied" },
];

const TOTAL_STEPS = 5;

const stepKeys: Record<number, string> = {
  1: "stepService",
  2: "stepFlowers",
  3: "stepColors",
  4: "stepArrangement",
  5: "stepNote",
};

/* ───────────────────────── COMPONENT ───────────────────────── */

export default function CustomizerPage() {
  const { locale } = useLanguageStore();
  const isRTL = locale === "ar";

  // Wizard state
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedFlower, setSelectedFlower] = useState<string>("middlemist");
  const [selectedColor, setSelectedColor] = useState<string>("purple");
  const [selectedArrangement, setSelectedArrangement] = useState<string>("round");
  const [note, setNote] = useState("");

  // Bouquet state
  const [bouquetFlowers, setBouquetFlowers] = useState<BouquetFlower[]>([]);
  const [savedMsg, setSavedMsg] = useState(false);
  const [sharedMsg, setSharedMsg] = useState(false);
  const [hoveredFlower, setHoveredFlower] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const activeFlowerType = flowerTypes.find((f) => f.id === selectedFlower);

  /* ── Helpers ── */
  const canGoNext = (): boolean => {
    switch (currentStep) {
      case 1: return !!selectedService;
      case 2: return true;
      case 3: return true;
      case 4: return true;
      case 5: return true;
      default: return true;
    }
  };

  const goNext = () => {
    if (currentStep < TOTAL_STEPS && canGoNext()) {
      setCurrentStep((s) => s + 1);
    }
  };

  const goPrev = () => {
    if (currentStep > 1) {
      setCurrentStep((s) => s - 1);
    }
  };

  const addFlowerToBouquet = useCallback(() => {
    if (!activeFlowerType) return;
    const angle = Math.random() * Math.PI * 2;
    const radius = selectedArrangement === "cascade"
      ? Math.random() * 45 + 10
      : Math.random() * 35 + 12;

    const newFlower: BouquetFlower = {
      type: selectedFlower,
      color: activeFlowerType.color,
      emoji: activeFlowerType.emoji,
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius - (selectedArrangement === "cascade" ? 15 : 25),
      rotation: Math.random() * 30 - 15,
      size: 36 + Math.random() * 20,
      stemHeight: 40 + Math.random() * 30,
    };
    setBouquetFlowers((prev) => [...prev.slice(-19), newFlower]);
  }, [selectedFlower, selectedArrangement, activeFlowerType]);

  const removeFlowerAt = (index: number) => {
    setBouquetFlowers((prev) => prev.filter((_, i) => i !== index));
  };

  const clearBouquet = () => setBouquetFlowers([]);

  const estimatedPrice = bouquetFlowers.reduce((sum, bf) => {
    const ft = flowerTypes.find((f) => f.id === bf.type);
    return sum + (ft?.price ?? 0);
  }, 0);

  const formatPrice = (price: number) =>
    isRTL ? `${price.toLocaleString("ar-SY")} ${t(locale, "customizer.currency")}` : `${price.toLocaleString("en-US")} ${t(locale, "customizer.currency")}`;

  /* ── Save / Share ── */
  const handleSave = () => {
    if (!previewRef.current) return;
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="520" viewBox="0 0 400 520">
      <defs>
        <radialGradient id="bg" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stop-color="#2d1b4e"/>
          <stop offset="100%" stop-color="#0a0a1a"/>
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <rect width="400" height="520" fill="url(#bg)" rx="16"/>
      <text x="200" y="36" text-anchor="middle" fill="#c084fc" font-size="14" font-family="sans-serif" font-weight="bold">Bloom Garden — ${t(locale, "customizer.yourDesign")}</text>
      ${bouquetFlowers
        .map(
          (f) => {
            const stemY = 250 + f.stemHeight;
            return `<line x1="200" y1="${stemY}" x2="${200 + f.x}" y2="${250 + f.y}" stroke="#4ade80" stroke-width="2" opacity="0.6"/>
              <text x="${200 + f.x}" y="${250 + f.y}" text-anchor="middle" font-size="${f.size * 0.65}" filter="url(#glow)">${f.emoji}</text>`;
          }
        )
        .join("\n")}
      <rect x="130" y="310" width="140" height="20" rx="4" fill="#C4A882" opacity="0.5"/>
      <rect x="150" y="330" width="100" height="8" rx="4" fill="#E8B4C8" opacity="0.4"/>
      <text x="200" y="380" text-anchor="middle" fill="#9ca3af" font-size="9" font-family="sans-serif">Created with Bloom Garden</text>
    </svg>`;
    const blob = new Blob([svgContent], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bloom-garden-bouquet.svg";
    a.click();
    URL.revokeObjectURL(url);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 3000);
  };

  const handleShare = () => {
    const text = isRTL
      ? "صممت باقتي من الزهور النادرة في بُلووم غاردن! 🌹✨ #BloomGarden #RareFlowers"
      : "I designed my bouquet of rare flowers at Bloom Garden! 🌹✨ #BloomGarden #RareFlowers";
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    setSharedMsg(true);
    setTimeout(() => setSharedMsg(false), 3000);
  };

  const handleReset = () => {
    setBouquetFlowers([]);
    setNote("");
    setSelectedService("");
    setSelectedFlower("middlemist");
    setSelectedColor("purple");
    setSelectedArrangement("round");
    setCurrentStep(1);
  };

  /* ───────────────────────── RENDER ───────────────────────── */

  return (
    <div className="space-y-0">
      {/* ─── Compact Section Header ─── */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0a0a1a, #1a0a2e, #0a0a1a)' }}>
        {/* Animated gradient background */}
        <div className="absolute inset-0 opacity-30" style={{
          background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 50%, #8b5cf6 100%)',
          backgroundSize: '200% 200%',
          animation: 'gradientShift 8s ease infinite'
        }} />
        {/* Floating dots */}
        <div className="absolute top-8 left-[22%] w-2 h-2 rounded-full bg-purple-400/50" style={{ animation: 'floatingDot 4s ease-in-out infinite' }} />
        <div className="absolute top-18 right-[15%] w-1.5 h-1.5 rounded-full bg-purple-300/40" style={{ animation: 'floatingDotAlt 5s ease-in-out infinite 1s' }} />
        <div className="absolute bottom-10 right-[32%] w-2.5 h-2.5 rounded-full bg-violet-400/30" style={{ animation: 'floatingDot 6s ease-in-out infinite 0.5s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-6">
            <button onClick={() => { usePageStore.getState().setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-primary transition-colors">
              {locale === 'ar' ? 'الرئيسية' : 'Home'}
            </button>
            <ChevronLeft className="size-3" />
            <span className="text-white/70">{t(locale, 'customizer.title')}</span>
          </nav>

          {/* Title row with icon */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <Palette className="size-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                {t(locale, 'customizer.title')}
              </h1>
              <p className="text-sm text-white/50 mt-1">{t(locale, 'customizer.description')}</p>
            </div>
          </div>

          {/* Featured rare flowers strip */}
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {flowerTypes.slice(0, 3).map((ft) => (
              <div
                key={ft.id}
                className="flex-shrink-0 flex items-center gap-3 px-5 py-3 rounded-xl cursor-pointer hover:scale-[1.02] transition-transform duration-200"
                style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.12)' }}
              >
                <span className="text-3xl">{ft.emoji}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-white text-sm font-semibold">
                      {locale === 'ar' ? ft.ar : ft.en}
                    </p>
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-[9px] font-bold text-white">
                      <Crown className="size-2.5" />
                      {locale === 'ar' ? 'نادر' : 'Rare'}
                    </span>
                  </div>
                  <p className="text-white/40 text-xs">
                    {locale === 'ar' ? ft.desc_ar : ft.desc_en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Workspace ─── */}
      <section className="py-10 lg:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* ── Progress Bar ── */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-muted-foreground">
                {t(locale, "customizer.stepIndicator")} {currentStep} {t(locale, "customizer.of")} {TOTAL_STEPS}
              </span>
              <span className="text-sm font-bold text-violet-600">
                — {t(locale, `customizer.${stepKeys[currentStep]}`)}
              </span>
            </div>
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-600"
                initial={{ width: `${((currentStep - 1) / TOTAL_STEPS) * 100}%` }}
                animate={{ width: `${(currentStep / TOTAL_STEPS) * 100}%` }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              />
            </div>
            {/* Step dots */}
            <div className="flex items-center justify-center gap-2 mt-4">
              {Array.from({ length: TOTAL_STEPS }, (_, i) => i + 1).map((step) => (
                <motion.button
                  key={step}
                  onClick={() => setCurrentStep(step)}
                  className={`relative w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                    step === currentStep
                      ? "bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg shadow-purple-500/30"
                      : step < currentStep
                        ? "bg-violet-200 text-violet-700"
                        : "bg-muted text-muted-foreground"
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {step < currentStep ? <Check className="size-4" /> : step}
                </motion.button>
              ))}
            </div>
          </div>

          {/* ── Main Grid: Steps (left) + Preview (right) ── */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">

            {/* ─── Steps Panel ─── */}
            <div className="lg:col-span-3 space-y-6">
              <AnimatePresence mode="wait">
                {/* STEP 1 — Service Type */}
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: isRTL ? -30 : 30 }}
                    transition={{ duration: 0.35 }}
                    className="bg-card rounded-2xl border border-border p-6"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                        <Gem className="size-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground">
                          {t(locale, "customizer.selectService")}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {isRTL ? "اختر نوع الخدمة المناسب لاحتياجاتك" : "Choose the service type that fits your needs"}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {serviceTypes.map((svc) => {
                        const IconComp = svc.icon;
                        const isActive = selectedService === svc.id;
                        return (
                          <motion.button
                            key={svc.id}
                            whileHover={{ scale: 1.03, y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setSelectedService(svc.id)}
                            className={`relative flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-all duration-300 ${
                              isActive
                                ? "border-violet-500 bg-violet-50 dark:bg-violet-950/30 shadow-lg shadow-violet-500/10"
                                : "border-border bg-background hover:border-violet-300"
                            }`}
                          >
                            {isActive && (
                              <motion.div
                                layoutId="service-active"
                                className="absolute -top-1 -start-1 w-6 h-6 rounded-full bg-gradient-to-r from-violet-500 to-purple-600 flex items-center justify-center"
                                initial={false}
                                animate={{ scale: 1 }}
                              >
                                <Check className="size-3.5 text-white" />
                              </motion.div>
                            )}
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                              isActive ? "bg-violet-500 text-white" : "bg-muted text-muted-foreground"
                            }`}>
                              <IconComp className="size-5" />
                            </div>
                            <div className="text-center">
                              <span className="block text-sm font-bold text-foreground">
                                {locale === "ar" ? svc.ar : svc.en}
                              </span>
                              <span className="block text-[11px] text-muted-foreground mt-0.5 leading-tight">
                                {locale === "ar" ? svc.desc_ar : svc.desc_en}
                              </span>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 2 — Rare Flowers */}
                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: isRTL ? -30 : 30 }}
                    transition={{ duration: 0.35 }}
                    className="bg-card rounded-2xl border border-border p-6"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                        <Flower2 className="size-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground">
                          {t(locale, "customizer.stepFlowers")}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {isRTL ? "اختر من بين أندر زهور العالم" : "Choose from the world's rarest flowers"}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {flowerTypes.map((ft) => {
                        const isActive = selectedFlower === ft.id;
                        return (
                          <motion.button
                            key={ft.id}
                            whileHover={{ scale: 1.03, y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setSelectedFlower(ft.id)}
                            className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-300 ${
                              isActive
                                ? "border-violet-500 bg-violet-50 dark:bg-violet-950/30 shadow-lg shadow-violet-500/10"
                                : "border-border bg-background hover:border-violet-300"
                            }`}
                          >
                            {/* Rare badge */}
                            <div className="absolute -top-2 start-1/2 -translate-x-1/2">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-[10px] font-bold text-white shadow-md">
                                <Crown className="size-3" />
                                {isRTL ? "نادر" : "Rare"}
                              </span>
                            </div>

                            <span className="text-4xl mt-2">{ft.emoji}</span>
                            <span className="text-sm font-bold text-foreground">
                              {locale === "ar" ? ft.ar : ft.en}
                            </span>
                            <span className="text-[11px] text-muted-foreground leading-tight">
                              {locale === "ar" ? ft.desc_ar : ft.desc_en}
                            </span>

                            {isActive && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute bottom-2 end-2 w-5 h-5 rounded-full bg-violet-500 flex items-center justify-center"
                              >
                                <Check className="size-3 text-white" />
                              </motion.div>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 3 — Colors */}
                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: isRTL ? -30 : 30 }}
                    transition={{ duration: 0.35 }}
                    className="bg-card rounded-2xl border border-border p-6"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                        <Sparkles className="size-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground">
                          {t(locale, "customizer.stepColors")}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {isRTL ? "اختر لون الغلاف والتنسيق" : "Choose wrapping and arrangement color"}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-5 justify-center">
                      {colorOptions.map((co) => (
                        <motion.button
                          key={co.id}
                          whileHover={{ scale: 1.15, y: -3 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setSelectedColor(co.id)}
                          className="flex flex-col items-center gap-2"
                        >
                          <div className="relative">
                            <div
                              className={`w-16 h-16 rounded-full border-3 transition-all duration-300 ${
                                selectedColor === co.id
                                  ? "border-violet-500 scale-110 shadow-xl"
                                  : "border-transparent shadow-md"
                              }`}
                              style={{ backgroundColor: co.value }}
                            />
                            {selectedColor === co.id && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute -inset-1.5 rounded-full border-2 border-violet-500"
                              />
                            )}
                            {selectedColor === co.id && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute inset-0 rounded-full flex items-center justify-center"
                              >
                                <Check className="size-6 text-white drop-shadow-lg" />
                              </motion.div>
                            )}
                          </div>
                          <span className="text-xs font-medium text-foreground">
                            {locale === "ar" ? co.ar : co.en}
                          </span>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* STEP 4 — Arrangement Style */}
                {currentStep === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: isRTL ? -30 : 30 }}
                    transition={{ duration: 0.35 }}
                    className="bg-card rounded-2xl border border-border p-6"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                        <Palette className="size-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground">
                          {t(locale, "customizer.stepArrangement")}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {isRTL ? "اختر شكل التنسيق المناسب" : "Choose the preferred arrangement shape"}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      {arrangementStyles.map((as) => {
                        const isActive = selectedArrangement === as.id;
                        return (
                          <motion.button
                            key={as.id}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedArrangement(as.id)}
                            className={`relative p-6 rounded-xl border-2 text-center transition-all duration-300 ${
                              isActive
                                ? "border-violet-500 bg-violet-50 dark:bg-violet-950/30 shadow-lg shadow-violet-500/10"
                                : "border-border bg-background hover:border-violet-300"
                            }`}
                          >
                            {/* Arrangement visual */}
                            <div className="mb-3 flex justify-center">
                              <div className="relative w-14 h-14">
                                {/* Stylized arrangement icon using emojis */}
                                <span className="absolute top-0 start-1/2 -translate-x-1/2 text-2xl">🌹</span>
                                <span className="absolute top-2 start-2 text-lg">🌸</span>
                                <span className="absolute top-2 end-2 text-lg">🌺</span>
                                <span className="absolute top-4 start-1/2 -translate-x-1/2 text-lg">💮</span>
                              </div>
                            </div>
                            <span className="block text-sm font-bold text-foreground">
                              {locale === "ar" ? as.ar : as.en}
                            </span>
                            {isActive && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute -top-1 -end-1 w-5 h-5 rounded-full bg-violet-500 flex items-center justify-center"
                              >
                                <Check className="size-3 text-white" />
                              </motion.div>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 5 — Note & Finalize */}
                {currentStep === 5 && (
                  <motion.div
                    key="step5"
                    initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: isRTL ? -30 : 30 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-6"
                  >
                    {/* Note */}
                    <div className="bg-card rounded-2xl border border-border p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                          <MessageSquarePlus className="size-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-foreground">
                            {t(locale, "customizer.addNote")}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {isRTL ? "أضف ملاحظاتك وتفاصيل الطلب" : "Add your notes and order details"}
                          </p>
                        </div>
                      </div>
                      <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder={t(locale, "customizer.placeholderNote")}
                        className="w-full h-28 rounded-xl border border-border bg-background p-4 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500 transition-all resize-none"
                      />
                    </div>

                    {/* Summary */}
                    <div className="bg-card rounded-2xl border border-border p-6">
                      <h3 className="text-lg font-bold text-foreground mb-4">
                        {isRTL ? "ملخص الطلب" : "Order Summary"}
                      </h3>
                      <div className="space-y-3">
                        {selectedService && (
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">{t(locale, "customizer.selectService")}</span>
                            <span className="font-semibold text-foreground">
                              {locale === "ar"
                                ? serviceTypes.find((s) => s.id === selectedService)?.ar
                                : serviceTypes.find((s) => s.id === selectedService)?.en}
                            </span>
                          </div>
                        )}
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">{t(locale, "customizer.flowerLabel")}</span>
                          <span className="font-semibold text-foreground">
                            {activeFlowerType ? activeFlowerType.emoji : ""}{" "}
                            {activeFlowerType ? (locale === "ar" ? activeFlowerType.ar : activeFlowerType.en) : ""}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">{t(locale, "customizer.colors")}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: colorOptions.find((c) => c.id === selectedColor)?.value }} />
                            <span className="font-semibold text-foreground">
                              {locale === "ar"
                                ? colorOptions.find((c) => c.id === selectedColor)?.ar
                                : colorOptions.find((c) => c.id === selectedColor)?.en}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">{t(locale, "customizer.arrangement")}</span>
                          <span className="font-semibold text-foreground">
                            {locale === "ar"
                              ? arrangementStyles.find((a) => a.id === selectedArrangement)?.ar
                              : arrangementStyles.find((a) => a.id === selectedArrangement)?.en}
                          </span>
                        </div>
                        <div className="border-t border-border pt-3 flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">{t(locale, "customizer.flowerCount")}</span>
                          <span className="font-bold text-violet-600">{bouquetFlowers.length}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">{t(locale, "customizer.estimatedPrice")}</span>
                          <span className="font-bold text-violet-600">{formatPrice(estimatedPrice)}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── Navigation Buttons ── */}
              <div className="flex items-center justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={goPrev}
                  disabled={currentStep === 1}
                  className={`rounded-xl border-primary/30 text-primary hover:bg-primary/5 ${currentStep === 1 ? "opacity-40 pointer-events-none" : ""}`}
                >
                  {isRTL ? <ChevronRight className="size-4 me-1" /> : <ChevronLeft className="size-4 me-1" />}
                  {t(locale, "common.previous")}
                </Button>

                {currentStep < TOTAL_STEPS ? (
                  <Button
                    onClick={goNext}
                    className="rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white hover:from-violet-600 hover:to-purple-700 shadow-lg shadow-purple-500/20"
                  >
                    {t(locale, "common.next")}
                    {isRTL ? <ChevronLeft className="size-4 ms-1" /> : <ChevronRight className="size-4 ms-1" />}
                  </Button>
                ) : (
                  <Button
                    onClick={handleShare}
                    className="rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white hover:from-violet-600 hover:to-purple-700 shadow-lg shadow-purple-500/20"
                  >
                    <Share2 className={`size-4 ${isRTL ? "ms-2" : "me-2"}`} />
                    {t(locale, "customizer.share")}
                  </Button>
                )}
              </div>
            </div>

            {/* ─── Preview Sidebar ─── */}
            <div className="lg:col-span-2">
              <div className="sticky top-24 space-y-4">
                {/* Preview Card */}
                <div
                  ref={previewRef}
                  className="relative rounded-2xl overflow-hidden border border-border"
                >
                  {/* Dark luxury background */}
                  <div className="relative bg-gradient-to-b from-[#1a0a2e] via-[#150820] to-[#0a0a1a]">
                    {/* Preview header */}
                    <div className="p-4 flex items-center justify-between border-b border-white/10">
                      <h3 className="text-sm font-bold text-violet-300 flex items-center gap-2">
                        <Flower2 className="size-4" />
                        {t(locale, "customizer.preview")}
                      </h3>
                      <div className="flex items-center gap-2">
                        {bouquetFlowers.length > 0 && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 text-xs font-bold">
                            <Flower2 className="size-3" />
                            {bouquetFlowers.length}
                          </span>
                        )}
                        {bouquetFlowers.length > 0 && (
                          <button
                            onClick={clearBouquet}
                            className="w-7 h-7 rounded-full bg-red-500/20 flex items-center justify-center text-red-400 hover:bg-red-500/30 transition-colors"
                            title={t(locale, "customizer.reset")}
                          >
                            <RotateCcw className="size-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Canvas */}
                    <div className="relative min-h-[380px] flex items-center justify-center overflow-hidden">
                      {/* Subtle radial glow */}
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.08),transparent_70%)]" />

                      {/* Bouquet container */}
                      <div className="relative w-full h-full flex items-center justify-center pb-4">
                        {bouquetFlowers.length === 0 ? (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center px-6"
                          >
                            <div className="text-6xl mb-4 opacity-30">💐</div>
                            <p className="text-sm text-white/30">
                              {isRTL
                                ? "اختر زهرة نادرة ثم اضغط لإضافتها"
                                : "Pick a rare flower, then tap to add"}
                            </p>
                          </motion.div>
                        ) : (
                          <div className="relative w-72 h-72 sm:w-80 sm:h-80">
                            {/* Flowers with stems */}
                            {bouquetFlowers.map((bf, i) => (
                              <motion.div
                                key={`${i}-${bf.type}`}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                transition={{
                                  type: "spring",
                                  bounce: 0.4,
                                  delay: i * 0.04,
                                }}
                                className="absolute"
                                style={{
                                  left: `calc(50% + ${bf.x}px)`,
                                  top: `calc(50% + ${bf.y}px)`,
                                  transform: `translate(-50%, -50%) rotate(${bf.rotation}deg)`,
                                  zIndex: i,
                                }}
                                onMouseEnter={() => setHoveredFlower(i)}
                                onMouseLeave={() => setHoveredFlower(null)}
                              >
                                {/* Stem */}
                                <motion.div
                                  className="absolute start-1/2 top-full -translate-x-1/2"
                                  style={{
                                    height: bf.stemHeight,
                                  }}
                                  initial={{ scaleY: 0 }}
                                  animate={{ scaleY: 1 }}
                                  transition={{ delay: i * 0.04 + 0.1, duration: 0.3 }}
                                >
                                  <div
                                    className="w-[2px] h-full rounded-full"
                                    style={{
                                      background: "linear-gradient(to bottom, #4ade80, #166534)",
                                      transformOrigin: "top center",
                                    }}
                                  />
                                </motion.div>

                                {/* Glow */}
                                <div
                                  className="absolute inset-0 rounded-full blur-xl opacity-30"
                                  style={{ backgroundColor: bf.color }}
                                />

                                {/* Flower emoji */}
                                <span
                                  className="relative block cursor-pointer transition-transform duration-200"
                                  style={{ fontSize: `${bf.size}px`, lineHeight: 1 }}
                                  onClick={() => removeFlowerAt(i)}
                                >
                                  {bf.emoji}
                                </span>

                                {/* Remove tooltip */}
                                <AnimatePresence>
                                  {hoveredFlower === i && (
                                    <motion.div
                                      initial={{ opacity: 0, y: 5 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      exit={{ opacity: 0, y: 5 }}
                                      className="absolute -top-8 start-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-red-500 text-white text-[10px] font-bold whitespace-nowrap"
                                    >
                                      <X className="size-3 inline me-0.5" />
                                      {t(locale, "customizer.removeFlower")}
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </motion.div>
                            ))}

                            {/* Wrapping paper */}
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 sm:w-56">
                              {/* Main wrap */}
                              <motion.div
                                initial={{ scaleY: 0 }}
                                animate={{ scaleY: 1 }}
                                className="relative h-16 rounded-t-2xl overflow-hidden"
                                style={{
                                  backgroundColor: colorOptions.find((c) => c.id === selectedColor)?.value || "#C4A882",
                                  opacity: 0.35,
                                  transformOrigin: "bottom center",
                                }}
                              >
                                {/* Fold lines */}
                                <div className="absolute inset-0 opacity-20">
                                  <div className="absolute top-2 start-1/4 w-px h-full bg-black/30" />
                                  <div className="absolute top-2 start-1/2 w-px h-full bg-black/30" />
                                  <div className="absolute top-2 start-3/4 w-px h-full bg-black/30" />
                                </div>
                              </motion.div>
                              {/* Ribbon */}
                              <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-20 h-3 rounded-full"
                                style={{
                                  background: "linear-gradient(90deg, #C084FC, #A855F7, #C084FC)",
                                  transformOrigin: "center center",
                                }}
                              />
                            </div>

                            {/* Vase shadow */}
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-4 rounded-full bg-violet-500/10 blur-md" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bottom bar: price + add button */}
                    <div className="p-4 border-t border-white/10 bg-black/20">
                      {/* Price display */}
                      {bouquetFlowers.length > 0 && (
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs text-violet-300/70">
                            {t(locale, "customizer.estimatedPrice")}
                          </span>
                          <span className="text-sm font-bold text-violet-300">
                            {formatPrice(estimatedPrice)}
                          </span>
                        </div>
                      )}

                      {/* Add flower button */}
                      <Button
                        onClick={addFlowerToBouquet}
                        className="w-full rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white hover:from-violet-600 hover:to-purple-700 py-5 text-base font-bold shadow-lg shadow-purple-500/25 active:scale-[0.98] transition-transform"
                      >
                        <motion.span
                          className="flex items-center justify-center gap-2"
                          whileTap={{ scale: 0.95 }}
                        >
                          <Flower2 className="size-5" />
                          <span>{t(locale, "customizer.addFlowerBtn")}</span>
                          {activeFlowerType && (
                            <span className="text-lg">{activeFlowerType.emoji}</span>
                          )}
                        </motion.span>
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    size="lg"
                    className="rounded-xl border-primary/30 text-primary hover:bg-primary/5 py-4"
                    onClick={handleSave}
                  >
                    <AnimatePresence mode="wait">
                      {savedMsg ? (
                        <motion.span
                          key="saved"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="flex items-center gap-2"
                        >
                          <Check className="size-4" />
                          {isRTL ? "تم الحفظ!" : "Saved!"}
                        </motion.span>
                      ) : (
                        <motion.span
                          key="save"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <Download className="size-4" />
                          {t(locale, "customizer.save")}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Button>

                  <Button
                    size="lg"
                    className="rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white hover:from-violet-600 hover:to-purple-700 py-4 shadow-lg shadow-violet-500/20"
                    onClick={handleShare}
                  >
                    <AnimatePresence mode="wait">
                      {sharedMsg ? (
                        <motion.span
                          key="shared"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="flex items-center gap-2"
                        >
                          <Check className="size-4" />
                          {isRTL ? "تم النسخ!" : "Copied!"}
                        </motion.span>
                      ) : (
                        <motion.span
                          key="share"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <Share2 className="size-4" />
                          {t(locale, "customizer.share")}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Button>
                </div>

                {/* Reset */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  onClick={handleReset}
                >
                  <RotateCcw className={`size-4 ${isRTL ? "ms-2" : "me-2"}`} />
                  {t(locale, "customizer.reset")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
