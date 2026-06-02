"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Sparkles, Eye, Camera, Layers, ChevronLeft } from "lucide-react";
import { usePageStore } from "@/store/usePageStore";
import { useLanguageStore } from "@/store/useLanguageStore";
import { t } from "@/lib/i18n";
import { products } from "@/data/products";

const colorPalettes = [
  {
    id: "p-1",
    name: { ar: "أمسيات دمشق", en: "Damascus Evenings" },
    colors: ["#8B2252", "#C76B8F", "#F4C2C2", "#2D1B2E", "#E8A0BF"],
    relatedCategories: ["roses", "gift-flowers"],
  },
  {
    id: "p-2",
    name: { ar: "ربيع الورد", en: "Rose Spring" },
    colors: ["#FF6B9D", "#FFB3C6", "#FFF0F5", "#C44569", "#FF85A2"],
    relatedCategories: ["roses", "tulips"],
  },
  {
    id: "p-3",
    name: { ar: "أحلام ليلية", en: "Midnight Dreams" },
    colors: ["#2D1B69", "#7B2D8E", "#B467E8", "#E0C3FC", "#4A1A8A"],
    relatedCategories: ["orchids"],
  },
  {
    id: "p-4",
    name: { ar: "غسق اللافندر", en: "Lavender Twilight" },
    colors: ["#6B5B95", "#9B8EC4", "#D5C6E0", "#E8E0F0", "#8868A5"],
    relatedCategories: ["gift-flowers"],
  },
  {
    id: "p-5",
    name: { ar: "صباح البياض", en: "White Morning" },
    colors: ["#FFFFFF", "#F5F5F5", "#E8E0E0", "#D4C5C5", "#F0E6E6"],
    relatedCategories: ["lilies", "wedding-bouquets"],
  },
];

const macroShots = [
  { id: "m-1", src: "/images/macro-pink.jpg", alt: { ar: "بتلات وردية مقربة", en: "Macro pink petals" }, size: "large" },
  { id: "m-2", src: "/images/macro-purple.jpg", alt: { ar: "زهرة بنفسجية مقربة", en: "Macro purple bloom" }, size: "medium" },
  { id: "m-3", src: "/images/mood-board-1.jpg", alt: { ar: "إلهام لوحة التصميم", en: "Mood board inspiration" }, size: "large" },
  { id: "m-4", src: "/images/mood-board-2.jpg", alt: { ar: "تفاصيل لوحة التصميم", en: "Mood board details" }, size: "medium" },
  { id: "m-5", src: "/images/floral-bg.png", alt: { ar: "ملمس خلفية زهرية", en: "Floral background texture" }, size: "small" },
  { id: "m-6", src: "/images/rose-bouquet.jpg", alt: { ar: "تفاصيل وردة", en: "Rose detail" }, size: "medium" },
];

const textures = [
  { id: "tx-1", name: { ar: "بتلات الورد", en: "Rose Petals" }, image: "/images/macro-pink.jpg", desc: { ar: "نعومة البتلات الحريرية", en: "Silk-soft petal texture" } },
  { id: "tx-2", name: { ar: "أوراق الخضر", en: "Green Leaves" }, image: "/images/mood-board-1.jpg", desc: { ar: "خطوط الأوراق الطبيعية", en: "Natural leaf patterns" } },
  { id: "tx-3", name: { ar: "شريطات الحرير", en: "Silk Ribbons" }, image: "/images/macro-purple.jpg", desc: { ar: "لمعان الحرير الفاخر", en: "Luxurious silk shimmer" } },
  { id: "tx-4", name: { ar: "ورق الكرافت", en: "Kraft Paper" }, image: "/images/mood-board-2.jpg", desc: { ar: "خامة طبيعية دافئة", en: "Warm natural texture" } },
];

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true } as const,
  transition: { duration: 0.7 },
};

export default function MoodBoardPage() {
  const { locale } = useLanguageStore();
  const [activePalette, setActivePalette] = useState<string | null>(null);

  const relatedProducts = activePalette
    ? products.filter((p) =>
        colorPalettes
          .find((cp) => cp.id === activePalette)
          ?.relatedCategories.includes(p.category)
      )
    : [];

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
        <div className="absolute top-8 left-[20%] w-2 h-2 rounded-full bg-purple-400/50" style={{ animation: 'floatingDot 4s ease-in-out infinite' }} />
        <div className="absolute top-20 right-[12%] w-1.5 h-1.5 rounded-full bg-purple-300/40" style={{ animation: 'floatingDotAlt 5s ease-in-out infinite 1s' }} />
        <div className="absolute bottom-10 left-[35%] w-2.5 h-2.5 rounded-full bg-violet-400/30" style={{ animation: 'floatingDot 6s ease-in-out infinite 0.5s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-6">
            <button onClick={() => { usePageStore.getState().setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-primary transition-colors">
              {locale === 'ar' ? 'الرئيسية' : 'Home'}
            </button>
            <ChevronLeft className="size-3" />
            <span className="text-white/70">{t(locale, 'moodboard.title')}</span>
          </nav>

          {/* Title row with icon */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <Palette className="size-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                {t(locale, 'moodboard.title')}
              </h1>
              <p className="text-sm text-white/50 mt-1">{t(locale, 'moodboard.subtitle')}</p>
            </div>
          </div>

          {/* Color palette swatch strip */}
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {colorPalettes.slice(0, 4).map((palette) => (
              <div
                key={palette.id}
                onClick={() => setActivePalette(activePalette === palette.id ? null : palette.id)}
                className={`group relative flex-shrink-0 w-44 sm:w-52 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.03] ${
                  activePalette === palette.id ? 'ring-2 ring-primary' : ''
                }`}
                style={{ background: '#0f0d1a', border: '1px solid rgba(139,92,246,0.15)' }}
              >
                <div className="p-4">
                  <p className="text-white text-sm font-semibold mb-3">
                    {locale === 'ar' ? palette.name.ar : palette.name.en}
                  </p>
                  <div className="flex gap-1.5">
                    {palette.colors.map((color, ci) => (
                      <div
                        key={ci}
                        className="w-8 h-8 rounded-full border border-white/10"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Color Palettes */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="size-6 text-primary" />
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                {t(locale, "moodboard.palettes")}
              </h2>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {colorPalettes.map((palette, i) => (
              <motion.div
                key={palette.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                onClick={() => setActivePalette(activePalette === palette.id ? null : palette.id)}
                className={`group relative bg-card rounded-2xl border p-6 cursor-pointer transition-all duration-500 hover:shadow-xl ${
                  activePalette === palette.id
                    ? "border-primary shadow-lg shadow-primary/10"
                    : "border-border hover:border-primary/30"
                }`}
              >
                <h3 className="text-lg font-bold text-foreground mb-4 text-center">
                  {locale === "ar" ? palette.name.ar : palette.name.en}
                </h3>
                <div className="flex justify-center gap-2 mb-4">
                  {palette.colors.map((color, ci) => (
                    <motion.div
                      key={ci}
                      className="w-10 h-10 rounded-full border-2 border-white/20 shadow-md"
                      style={{ backgroundColor: color }}
                      whileHover={{ scale: 1.2 }}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground text-center">
                  {t(locale, "moodboard.paletteClick")}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Related arrangements for active palette */}
          <AnimatePresence>
            {activePalette && relatedProducts.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-10 overflow-hidden"
              >
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  {locale === "ar" ? "الترتيبات المرتبطة" : "Related Arrangements"}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {relatedProducts.slice(0, 4).map((product, pi) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: pi * 0.1 }}
                      className="group relative overflow-hidden rounded-xl"
                    >
                      <div
                        className="aspect-square bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url(${product.images[0]})` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        <div className="absolute bottom-0 inset-x-0 p-4">
                          <p className="text-white font-semibold text-sm">{locale === "ar" && product.nameAr ? product.nameAr : product.name}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Macro Shots Gallery */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-background to-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <Camera className="size-6 text-primary" />
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                {t(locale, "moodboard.macro")}
              </h2>
            </div>
          </motion.div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {macroShots.map((shot, i) => (
              <motion.div
                key={shot.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative break-inside-avoid overflow-hidden rounded-2xl cursor-pointer"
              >
                <div
                  className="w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{
                    aspectRatio:
                      shot.size === "large" ? "3/4" : shot.size === "medium" ? "4/3" : "1/1",
                    backgroundImage: `url(${shot.src})`,
                  }}
                >
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">
                    <motion.div initial={false} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Eye className="size-6 text-white" />
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Textures & Materials */}
      <section className="py-20 lg:py-28 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <Layers className="size-6 text-primary" />
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                {t(locale, "moodboard.textures")}
              </h2>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {textures.map((tex, i) => (
              <motion.div
                key={tex.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className="group bg-background rounded-2xl border border-border overflow-hidden hover:border-primary/30 transition-all duration-500"
              >
                <div
                  className="aspect-square bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${tex.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-foreground mb-1">
                    {locale === "ar" ? tex.name.ar : tex.name.en}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {locale === "ar" ? tex.desc.ar : tex.desc.en}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#1a0a2e] to-[#0a0a1a]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(139,92,246,0.15),transparent_50%)]" />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeInUp}>
            <Sparkles className="size-10 text-violet-400 mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8">
              {t(locale, "moodboard.philosophy")}
            </h2>
            <p className="text-lg text-white/70 leading-relaxed">
              {t(locale, "moodboard.philosophyText")}
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
