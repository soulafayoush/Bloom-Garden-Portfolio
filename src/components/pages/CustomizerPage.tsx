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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguageStore } from "@/store/useLanguageStore";
import { t } from "@/lib/i18n";

interface FlowerType {
  id: string;
  ar: string;
  en: string;
  emoji: string;
  color: string;
}

interface BouquetFlower {
  type: string;
  color: string;
  x: number;
  y: number;
  rotation: number;
  size: number;
}

const flowerTypes: FlowerType[] = [
  { id: "roses", ar: "ورود", en: "Roses", emoji: "🌹", color: "#FF4D6D" },
  { id: "tulips", ar: "زنابق", en: "Tulips", emoji: "🌷", color: "#FF85A1" },
  { id: "orchids", ar: "أوركيد", en: "Orchids", emoji: "🌸", color: "#C77DFF" },
  { id: "lilies", ar: "ليليات", en: "Lilies", emoji: "💮", color: "#FFD6FF" },
];

const colorOptions = [
  { id: "pink", ar: "وردي", en: "Pink", value: "#FF69B4" },
  { id: "purple", ar: "بنفسجي", en: "Purple", value: "#9B5DE5" },
  { id: "white", ar: "أبيض", en: "White", value: "#FFF5EE" },
  { id: "red", ar: "أحمر", en: "Red", value: "#DC143C" },
  { id: "yellow", ar: "أصفر", en: "Yellow", value: "#FFD700" },
  { id: "lavender", ar: "لافندر", en: "Lavender", value: "#B8A9C9" },
];

const wrappingStyles = [
  { id: "kraft", ar: "ورق كرافت", en: "Kraft Paper", bg: "#C4A882", border: "#A0845C" },
  { id: "silk", ar: "شريطة حرير", en: "Silk Ribbon", bg: "#E8B4C8", border: "#D4899E" },
  { id: "velvet", ar: "صندوق مخمل", en: "Velvet Box", bg: "#6B3A6B", border: "#4A264A" },
];

const arrangementStyles = [
  { id: "round", ar: "دائري", en: "Round" },
  { id: "cascade", ar: "متدلي", en: "Cascade" },
  { id: "handTied", ar: "ربط يدوي", en: "Hand-tied" },
];

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true } as const,
  transition: { duration: 0.7 },
};

export default function CustomizerPage() {
  const { locale } = useLanguageStore();
  const [selectedFlower, setSelectedFlower] = useState<string>("roses");
  const [selectedColor, setSelectedColor] = useState<string>("purple");
  const [selectedWrapping, setSelectedWrapping] = useState<string>("kraft");
  const [selectedArrangement, setSelectedArrangement] = useState<string>("round");
  const [bouquetFlowers, setBouquetFlowers] = useState<BouquetFlower[]>([]);
  const [savedMsg, setSavedMsg] = useState(false);
  const [sharedMsg, setSharedMsg] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const addFlowerToBouquet = useCallback(() => {
    const angle = Math.random() * Math.PI * 2;
    const radius = selectedArrangement === "cascade" ? Math.random() * 50 + 10 : Math.random() * 40 + 15;
    const newFlower: BouquetFlower = {
      type: selectedFlower,
      color: colorOptions.find((c) => c.id === selectedColor)?.value || "#FF69B4",
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius - (selectedArrangement === "cascade" ? 10 : 20),
      rotation: Math.random() * 40 - 20,
      size: 24 + Math.random() * 16,
    };
    setBouquetFlowers((prev) => [...prev.slice(-15), newFlower]);
  }, [selectedFlower, selectedColor, selectedArrangement]);

  const clearBouquet = () => setBouquetFlowers([]);

  const handleSave = () => {
    if (!previewRef.current) return;
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">
      <defs>
        <radialGradient id="bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#1a0a2e"/>
          <stop offset="100%" stop-color="#0a0a1a"/>
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#bg)"/>
      <text x="200" y="40" text-anchor="middle" fill="#8b5cf6" font-size="16" font-family="sans-serif">Bloom Garden Custom Bouquet</text>
      ${bouquetFlowers
        .map(
          (f, i) =>
            `<circle cx="${200 + f.x}" cy="${250 + f.y}" r="${f.size / 2}" fill="${f.color}" opacity="0.9" transform="rotate(${f.rotation} ${200 + f.x} ${250 + f.y})"/>`
        )
        .join("\n")}
      <text x="200" y="470" text-anchor="middle" fill="#9ca3af" font-size="10" font-family="sans-serif">Created with Bloom Garden</text>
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
    const text =
      locale === "ar"
        ? "صممت باقتي المفقّرة في بُلووم غاردن! 🌹🌸"
        : "I designed my dream bouquet at Bloom Garden! 🌹🌸";
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text + "\n#BloomGarden #FloralDesign");
    }
    setSharedMsg(true);
    setTimeout(() => setSharedMsg(false), 3000);
  };

  const activeFlowerType = flowerTypes.find((f) => f.id === selectedFlower);
  const activeWrapping = wrappingStyles.find((w) => w.id === selectedWrapping);

  return (
    <div className="space-y-0">
      {/* Hero */}
      <section className="relative py-24 lg:py-36 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#1a0a2e] to-[#0a0a1a]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.2),transparent_60%)]" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Palette className="size-12 text-violet-400 mx-auto mb-6" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              {t(locale, "customizer.title")}
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              {t(locale, "customizer.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Customizer Workspace */}
      <section className="py-12 lg:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Controls Panel */}
            <div className="space-y-6">
              {/* Flower Type */}
              <motion.div {...fadeInUp}>
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                    <Flower2 className="size-5 text-primary" />
                    {t(locale, "customizer.flowerLabel")}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {flowerTypes.map((ft) => (
                      <motion.button
                        key={ft.id}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedFlower(ft.id)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-300 ${
                          selectedFlower === ft.id
                            ? "border-primary bg-primary/10 shadow-md shadow-primary/10"
                            : "border-border bg-background hover:border-primary/30"
                        }`}
                      >
                        <span className="text-2xl">{ft.emoji}</span>
                        <span className="text-sm font-medium text-foreground">
                          {locale === "ar" ? ft.ar : ft.en}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Colors */}
              <motion.div {...fadeInUp} transition={{ duration: 0.7, delay: 0.1 }}>
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                    <Sparkles className="size-5 text-primary" />
                    {t(locale, "customizer.colors")}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {colorOptions.map((co) => (
                      <motion.button
                        key={co.id}
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setSelectedColor(co.id)}
                        className="relative group"
                      >
                        <div
                          className={`w-12 h-12 rounded-full border-3 transition-all duration-300 ${
                            selectedColor === co.id
                              ? "border-primary scale-110 shadow-lg"
                              : "border-transparent"
                          }`}
                          style={{ backgroundColor: co.value, borderColor: selectedColor === co.id ? undefined : "rgba(128,128,128,0.3)" }}
                        />
                        {selectedColor === co.id && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute inset-0 rounded-full border-2 border-primary"
                          />
                        )}
                        <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-muted-foreground whitespace-nowrap">
                          {locale === "ar" ? co.ar : co.en}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                  <div className="h-5" />
                </div>
              </motion.div>

              {/* Wrapping Style */}
              <motion.div {...fadeInUp} transition={{ duration: 0.7, delay: 0.15 }}>
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    {t(locale, "customizer.wrapping")}
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    {wrappingStyles.map((ws) => (
                      <motion.button
                        key={ws.id}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedWrapping(ws.id)}
                        className={`p-4 rounded-xl border text-center transition-all duration-300 ${
                          selectedWrapping === ws.id
                            ? "border-primary bg-primary/10"
                            : "border-border bg-background hover:border-primary/30"
                        }`}
                      >
                        <div
                          className="w-full h-12 rounded-lg mb-2"
                          style={{ backgroundColor: ws.bg }}
                        />
                        <span className="text-xs font-medium text-foreground">
                          {locale === "ar" ? ws.ar : ws.en}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Arrangement Style */}
              <motion.div {...fadeInUp} transition={{ duration: 0.7, delay: 0.2 }}>
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    {t(locale, "customizer.arrangement")}
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    {arrangementStyles.map((as) => (
                      <motion.button
                        key={as.id}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedArrangement(as.id)}
                        className={`p-4 rounded-xl border text-center transition-all duration-300 ${
                          selectedArrangement === as.id
                            ? "border-primary bg-primary/10"
                            : "border-border bg-background hover:border-primary/30"
                        }`}
                      >
                        <span className="text-sm font-medium text-foreground">
                          {locale === "ar" ? as.ar : as.en}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Preview Area */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="sticky top-24 space-y-6">
                {/* Preview Card */}
                <div
                  ref={previewRef}
                  className="relative rounded-3xl border border-border overflow-hidden"
                  style={{
                    background: activeWrapping
                      ? `linear-gradient(135deg, ${activeWrapping.bg}40, ${activeWrapping.bg}20)`
                      : "#1a0a2e",
                  }}
                >
                  {/* Preview Header */}
                  <div className="p-4 flex items-center justify-between border-b border-white/10">
                    <h3 className="text-lg font-bold text-foreground">
                      {t(locale, "customizer.preview")}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {bouquetFlowers.length}{" "}
                        {locale === "ar" ? "زهرة" : "flowers"}
                      </span>
                      {bouquetFlowers.length > 0 && (
                        <button
                          onClick={clearBouquet}
                          className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-red-400 hover:bg-red-500/30 transition-colors"
                        >
                          <RotateCcw className="size-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Canvas Area */}
                  <div className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
                    {/* Background decoration */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />

                    {/* Bouquet circle */}
                    <div className="relative w-64 h-64 lg:w-80 lg:h-80">
                      {/* Wrapping indicator */}
                      <div
                        className="absolute bottom-0 inset-x-0 h-16 rounded-t-full"
                        style={{
                          backgroundColor: activeWrapping?.bg || "#C4A882",
                          opacity: 0.4,
                        }}
                      />

                      {/* Flowers */}
                      {bouquetFlowers.length === 0 ? (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <Flower2 className="size-12 text-muted-foreground/30 mx-auto mb-3" />
                            <p className="text-sm text-muted-foreground/50">
                              {locale === "ar"
                                ? "اضغط لإضافة زهور"
                                : "Tap to add flowers"}
                            </p>
                          </div>
                        </div>
                      ) : (
                        bouquetFlowers.map((bf, i) => {
                          const ft = flowerTypes.find((f) => f.id === bf.type);
                          return (
                            <motion.div
                              key={i}
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{
                                type: "spring",
                                bounce: 0.5,
                                delay: i * 0.05,
                              }}
                              className="absolute"
                              style={{
                                left: `calc(50% + ${bf.x}px - ${bf.size / 2}px)`,
                                top: `calc(50% + ${bf.y}px - ${bf.size / 2}px)`,
                                transform: `rotate(${bf.rotation}deg)`,
                              }}
                            >
                              <div
                                className="rounded-full shadow-lg"
                                style={{
                                  width: bf.size,
                                  height: bf.size,
                                  backgroundColor: bf.color,
                                  boxShadow: `0 4px 15px ${bf.color}40`,
                                }}
                              />
                            </motion.div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Add flower button */}
                  <div className="p-4 border-t border-white/10">
                    <Button
                      onClick={addFlowerToBouquet}
                      className="w-full rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white hover:from-violet-600 hover:to-purple-700 py-5"
                    >
                      <Flower2 className={`size-5 ${locale === "ar" ? "ms-2" : "me-2"}`} />
                      {locale === "ar"
                        ? `إضافة ${activeFlowerType ? (locale === "ar" ? activeFlowerType.ar : activeFlowerType.en) : "زهرة"}`
                        : `Add ${activeFlowerType ? activeFlowerType.en : "flower"}`}
                    </Button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-4">
                  <Button
                    variant="outline"
                    size="lg"
                    className="rounded-2xl border-primary/30 text-primary hover:bg-primary/5 py-5"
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
                          <Check className="size-5" />
                          {locale === "ar" ? "تم الحفظ!" : "Saved!"}
                        </motion.span>
                      ) : (
                        <motion.span
                          key="save"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <Download className="size-5" />
                          {t(locale, "customizer.save")}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Button>

                  <Button
                    size="lg"
                    className="rounded-2xl bg-gradient-to-r from-violet-500 to-purple-600 text-white hover:from-violet-600 hover:to-purple-700 py-5 shadow-lg shadow-violet-500/20"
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
                          <Check className="size-5" />
                          {locale === "ar" ? "تم النسخ!" : "Copied!"}
                        </motion.span>
                      ) : (
                        <motion.span
                          key="share"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <Share2 className="size-5" />
                          {t(locale, "customizer.share")}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
