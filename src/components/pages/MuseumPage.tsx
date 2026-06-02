"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flower2, X, BookOpen, ChevronDown, ChevronLeft } from "lucide-react";
import { usePageStore } from "@/store/usePageStore";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLanguageStore } from "@/store/useLanguageStore";
import { t } from "@/lib/i18n";
import { products } from "@/data/products";

const filters = [
  { key: "all", ar: "الكل", en: "All", filterFn: () => true },
  { key: "roses", ar: "ورود", en: "Roses", filterFn: (p: typeof products[0]) => p.category === "roses" },
  { key: "tulips", ar: "زنابق", en: "Tulips", filterFn: (p: typeof products[0]) => p.category === "tulips" },
  { key: "lilies", ar: "ليليات", en: "Lilies", filterFn: (p: typeof products[0]) => p.category === "lilies" },
  { key: "orchids", ar: "أوركيد", en: "Orchids", filterFn: (p: typeof products[0]) => p.category === "orchids" },
  { key: "wedding", ar: "باقات زفاف", en: "Wedding", filterFn: (p: typeof products[0]) => p.category === "wedding-bouquets" },
  { key: "gifts", ar: "باقات هدايا", en: "Gifts", filterFn: (p: typeof products[0]) => p.category === "gift-flowers" },
];

const colorMap: Record<string, string> = {
  red: "from-red-500",
  pink: "from-violet-400",
  purple: "from-purple-500",
  lavender: "from-violet-400",
  white: "from-gray-200",
  mixed: "from-amber-400",
};

const storyData: Record<string, { concept: { ar: string; en: string }; materials: { ar: string[]; en: string[] } }> = {
  "prod-1": {
    concept: {
      ar: "تصميم كلاسيكي يحتفي بالجمال الأبدي للورد الأحمر. كل وردة اختيرت بعناية فائقة لتعكس عمق المشاعر الإنسانية، مرتبة في تناغم يوحي بالدفء والحميمية.",
      en: "A classic design celebrating the eternal beauty of red roses. Each rose was carefully selected to reflect the depth of human emotions, arranged in harmony that evokes warmth and intimacy.",
    },
    materials: { ar: ["ورد أحمر", "ورق حرير", "شريطة ساتان", "أوراق خضراء"], en: ["Red Rose", "Silk Paper", "Satin Ribbon", "Greenery"] },
  },
  "prod-2": {
    concept: {
      ar: "باقة عروس فاتنة تجمع بين البياض النقي والأناقة المطلقة. صُممت لتكون التاج الزهري لأجمل يوم في حياة العروس.",
      en: "A stunning bridal bouquet combining pure white and absolute elegance. Designed to be the floral crown for the most beautiful day in a bride's life.",
    },
    materials: { ar: ["بيوني أبيض", "ورد حدائق", "رانونكولوس", "خضرة متدلية", "شريطة حرير"], en: ["White Peonies", "Garden Roses", "Ranunculus", "Trailing Greenery", "Silk Ribbon"] },
  },
  "prod-3": {
    concept: {
      ar: "باقة بهجة الربيع بلمسات الوردي الرقيقة. كل زنقة تحكي عن عودة الحياة والأمل مع كل فصل جديد.",
      en: "A bouquet of spring joy with delicate pink touches. Each tulip tells of the return of life and hope with every new season.",
    },
    materials: { ar: ["زنابق وردية", "ماء منعش", "فازة شفافة"], en: ["Pink Tulips", "Fresh Water", "Clear Vase"] },
  },
  "prod-4": {
    concept: {
      ar: "ترتيب راقٍ يجسد النقاء والرقي. زنابق البيضاء تعبّق عن الراحة والسلام بعبقها الآسر.",
      en: "An elegant arrangement embodying purity and sophistication. White lilies express comfort and peace with their captivating fragrance.",
    },
    materials: { ar: ["زنابق بيضاء شرقية", "خضرة خصبة", "خشب الزان"], en: ["White Oriental Lilies", "Lush Foliage", "Beech Wood"] },
  },
  "prod-5": {
    concept: {
      ar: "عرض فاخر يجمع بين الإكسوتيك والرقي. أوركيد فالاينوبسيس في أصيص سيراميك أنيق.",
      en: "A luxurious display combining the exotic and the refined. Phalaenopsis orchids in an elegant ceramic pot.",
    },
    materials: { ar: ["أوركيد فالاينوبسيس", "أصيص سيراميك", "طحالب طبيعية"], en: ["Phalaenopsis Orchid", "Ceramic Pot", "Natural Moss"] },
  },
  "prod-6": {
    concept: {
      ar: "باقة نشاط وبهجة تجمع ألوان الربيع في تناغم مبتهج. مثل حديقة صغيرة تنبض بالحياة.",
      en: "A vibrant bouquet bringing spring colors together in joyful harmony. Like a small garden pulsing with life.",
    },
    materials: { ar: ["أقحوان", "قرنفل", "ورد سبراي", "ورق كرافت", "شريطة ساتان"], en: ["Daisies", "Carnations", "Spray Roses", "Kraft Paper", "Satin Bow"] },
  },
  "prod-7": {
    concept: {
      ar: "باقة هدوء وسكينة مستوحاة من حقول اللافندر الفرنسية. عطرها المُرخي يحوّل أي مكان إلى واحة من الهدوء.",
      en: "A bouquet of calm and serenity inspired by French lavender fields. Its soothing fragrance transforms any space into an oasis of tranquility.",
    },
    materials: { ar: ["لافندر فرنسي", "ليمونيوم بنفسجي", "ستاتيس أبيض"], en: ["French Lavender", "Purple Limonium", "White Statice"] },
  },
  "prod-8": {
    concept: {
      ar: "هدية فاخرة تدوم طوال العام. ورود محفوظة بعناية في صندوق مخملي — تحفة فنية من الزهور الخالدة.",
      en: "A luxury gift that lasts all year. Carefully preserved roses in a velvet box — a masterpiece of eternal flowers.",
    },
    materials: { ar: ["ورد محفوظ", "صندوق مخملي", "ذهب مزخرف", "ورق حريري"], en: ["Preserved Roses", "Velvet Box", "Decorated Gold", "Silk Paper"] },
  },
};

type SortOption = "name" | "color";

export default function MuseumPage() {
  const { locale } = useLanguageStore();
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortOption, setSortOption] = useState<SortOption>("name");
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [hoveredBg, setHoveredBg] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const filter = filters.find((f) => f.key === activeFilter);
    let result = filter ? products.filter(filter.filterFn) : products;

    if (sortOption === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      result = [...result].sort((a, b) => {
        const colorA = Object.entries(colorMap).find(([k]) =>
          a.tags.some((tag) => tag.includes(k)) || a.category.includes(k)
        )?.[0] || "mixed";
        const colorB = Object.entries(colorMap).find(([k]) =>
          b.tags.some((tag) => tag.includes(k)) || b.category.includes(k)
        )?.[0] || "mixed";
        return colorA.localeCompare(colorB);
      });
    }
    return result;
  }, [activeFilter, sortOption]);

  const getBgColorClass = (product: typeof products[0]) => {
    const tag = product.tags.find((tg) =>
      ["red", "pink", "purple", "lavender", "white", "yellow"].some(
        (c) => tg.includes(c)
      )
    );
    return tag ? colorMap[tag] || "" : colorMap["mixed"] || "";
  };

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
        <div className="absolute top-6 right-[15%] w-2 h-2 rounded-full bg-purple-400/50" style={{ animation: 'floatingDot 4s ease-in-out infinite' }} />
        <div className="absolute top-16 left-[10%] w-1.5 h-1.5 rounded-full bg-purple-300/40" style={{ animation: 'floatingDotAlt 5s ease-in-out infinite 1s' }} />
        <div className="absolute bottom-8 right-[30%] w-2.5 h-2.5 rounded-full bg-violet-400/30" style={{ animation: 'floatingDot 6s ease-in-out infinite 0.5s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-6">
            <button onClick={() => { usePageStore.getState().setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-primary transition-colors">
              {locale === 'ar' ? 'الرئيسية' : 'Home'}
            </button>
            <ChevronLeft className="size-3" />
            <span className="text-white/70">{t(locale, 'museum.title')}</span>
          </nav>

          {/* Title row with icon */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <Flower2 className="size-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                {t(locale, 'museum.title')}
              </h1>
              <p className="text-sm text-white/50 mt-1">{t(locale, 'museum.subtitle')}</p>
            </div>
          </div>

          {/* Featured gallery strip */}
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {products.slice(0, 4).map((product) => (
              <div
                key={product.id}
                className="group relative flex-shrink-0 w-40 sm:w-48 rounded-xl overflow-hidden cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >
                <div
                  className="aspect-[3/4] bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${product.images[0]})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-3">
                  <p className="text-white text-sm font-semibold truncate">
                    {locale === 'ar' && product.nameAr ? product.nameAr : product.name}
                  </p>
                  <p className="text-white/50 text-xs truncate">
                    {locale === 'ar' && product.categoryAr ? product.categoryAr : product.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters & Sort */}
      <section className="sticky top-16 lg:top-20 z-30 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <motion.button
                  key={filter.key}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeFilter === filter.key
                      ? "bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-500/20"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  }`}
                >
                  {locale === "ar" ? filter.ar : filter.en}
                </motion.button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground hidden sm:inline">
                {locale === "ar" ? "ترتيب:" : "Sort:"}
              </span>
              <div className="flex rounded-full border border-border overflow-hidden">
                <button
                  onClick={() => setSortOption("name")}
                  className={`px-4 py-1.5 text-sm transition-colors ${
                    sortOption === "name"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t(locale, "museum.sort.name")}
                </button>
                <button
                  onClick={() => setSortOption("color")}
                  className={`px-4 py-1.5 text-sm transition-colors ${
                    sortOption === "color"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t(locale, "museum.sort.color")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 lg:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6"
            >
              {filteredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  onMouseEnter={() => setHoveredBg(product.id)}
                  onMouseLeave={() => setHoveredBg(null)}
                  className={`group relative overflow-hidden rounded-2xl cursor-pointer bg-card border border-border hover:border-primary/30 transition-colors duration-500`}
                >
                  <div
                    className="relative aspect-[4/5] bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: `url(${product.images[0]})`,
                    }}
                  >
                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-50 group-hover:opacity-90 transition-opacity duration-500" />

                    {/* Story button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        initial={false}
                        className="opacity-0 group-hover:opacity-100 transition-all duration-300"
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          className="rounded-full border-white/40 text-white hover:bg-white/20 backdrop-blur-sm px-6"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProduct(product);
                          }}
                        >
                          <BookOpen className={`size-4 ${locale === "ar" ? "ms-2" : "me-2"}`} />
                          {t(locale, "exhibitions.viewStory")}
                        </Button>
                      </motion.div>
                    </div>

                    {/* Bottom info */}
                    <div className="absolute bottom-0 inset-x-0 p-5">
                      <h3 className="text-lg font-bold text-white mb-1">
                        {locale === "ar" && product.nameAr ? product.nameAr : product.name}
                      </h3>
                      <p className="text-white/60 text-sm line-clamp-2">
                        {locale === "ar" && product.shortDescriptionAr ? product.shortDescriptionAr : product.shortDescription}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {product.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full bg-white/10 text-white/70 text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <Flower2 className="size-16 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">
                {locale === "ar" ? "لا توجد عناصر في هذا التصنيف" : "No items in this category"}
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Story Modal */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-[#0a0a1a] border-white/10 text-white p-0">
          <DialogTitle className="sr-only">
            {selectedProduct ? (locale === "ar" && selectedProduct.nameAr ? selectedProduct.nameAr : selectedProduct.name) : (locale === "ar" ? "القصة" : "Story")}
          </DialogTitle>
          {selectedProduct && (
            <div className="relative">
              {/* Header image */}
              <div
                className="relative w-full aspect-[16/9] bg-cover bg-center"
                style={{ backgroundImage: `url(${selectedProduct.images[0]})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1a] via-[#0a0a1a]/40 to-transparent" />
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:bg-black/70 transition-colors"
                >
                  <X className="size-5" />
                </button>
              </div>

              <div className="p-6 lg:p-8 -mt-16 relative z-10">
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                  {locale === "ar" && selectedProduct.nameAr ? selectedProduct.nameAr : selectedProduct.name}
                </h2>
                <p className="text-white/50 text-sm mb-6">{locale === "ar" && selectedProduct.categoryAr ? selectedProduct.categoryAr : selectedProduct.category}</p>

                {storyData[selectedProduct.id] && (
                  <>
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold text-violet-300 mb-3 flex items-center gap-2">
                        <BookOpen className="size-5" />
                        {t(locale, "museum.story.concept")}
                      </h3>
                      <p className="text-white/70 leading-relaxed">
                        {locale === "ar"
                          ? storyData[selectedProduct.id].concept.ar
                          : storyData[selectedProduct.id].concept.en}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-violet-300 mb-3">
                        {t(locale, "museum.story.materials")}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {(locale === "ar" ? storyData[selectedProduct.id].materials.ar : storyData[selectedProduct.id].materials.en).map((mat, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 rounded-full bg-white/10 text-white/70 text-sm border border-white/10"
                          >
                            {mat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
