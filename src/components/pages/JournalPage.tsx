"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ArrowRight, Clock, Calendar, ChevronLeft } from "lucide-react";
import { usePageStore } from "@/store/usePageStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguageStore } from "@/store/useLanguageStore";
import { t } from "@/lib/i18n";
import { blogPosts } from "@/data/blog-posts";

const categoryFilters = [
  { key: "all", ar: "الكل", en: "All", match: () => true },
  { key: "care", ar: "العناية بالزهور", en: "Flower Care", match: (p: typeof blogPosts[0]) => p.category === "Flower Care" },
  { key: "seasonal", ar: "موسمية", en: "Seasonal", match: (p: typeof blogPosts[0]) => p.category === "Seasonal" },
  { key: "gifts", ar: "أدلة الهدايا", en: "Gift Guides", match: (p: typeof blogPosts[0]) => p.category === "Gift Guide" },
];

const categoryAr: Record<string, string> = {
  "Flower Care": "العناية بالزهور",
  "Seasonal": "موسمية",
  "Gift Guide": "أدلة الهدايا",
};

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true } as const,
  transition: { duration: 0.7 },
};

export default function JournalPage() {
  const { locale } = useLanguageStore();
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredPosts = useMemo(() => {
    const filter = categoryFilters.find((f) => f.key === activeFilter);
    return filter ? blogPosts.filter(filter.match) : blogPosts;
  }, [activeFilter]);

  const featured = filteredPosts[0];
  const otherPosts = filteredPosts.slice(1);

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
        <div className="absolute top-6 left-[15%] w-2 h-2 rounded-full bg-purple-400/50" style={{ animation: 'floatingDot 4s ease-in-out infinite' }} />
        <div className="absolute top-16 right-[22%] w-1.5 h-1.5 rounded-full bg-purple-300/40" style={{ animation: 'floatingDotAlt 5s ease-in-out infinite 1s' }} />
        <div className="absolute bottom-10 left-[30%] w-2.5 h-2.5 rounded-full bg-violet-400/30" style={{ animation: 'floatingDot 6s ease-in-out infinite 0.5s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-6">
            <button onClick={() => { usePageStore.getState().setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-primary transition-colors">
              {locale === 'ar' ? 'الرئيسية' : 'Home'}
            </button>
            <ChevronLeft className="size-3" />
            <span className="text-white/70">{t(locale, 'journal.title')}</span>
          </nav>

          {/* Title row with icon */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <BookOpen className="size-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                {t(locale, 'journal.title')}
              </h1>
              <p className="text-sm text-white/50 mt-1">{t(locale, 'journal.subtitle')}</p>
            </div>
          </div>

          {/* Latest articles thumbnails strip */}
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {blogPosts.slice(0, 3).map((post) => (
              <div
                key={post.id}
                className="group relative flex-shrink-0 w-48 sm:w-60 rounded-xl overflow-hidden cursor-pointer"
              >
                <div
                  className="aspect-[16/10] bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${post.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-3">
                  <p className="text-white text-sm font-semibold line-clamp-2">
                    {locale === 'ar' && post.titleAr ? post.titleAr : post.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-white/40 text-[10px] flex items-center gap-1">
                      <Clock className="size-3" />
                      {post.readTime}
                    </span>
                    <span className="text-white/40 text-[10px] flex items-center gap-1">
                      <Calendar className="size-3" />
                      {post.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="sticky top-16 lg:top-20 z-30 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categoryFilters.map((filter) => (
              <motion.button
                key={filter.key}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter.key
                    ? "bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-500/20"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                {locale === "ar" ? filter.ar : filter.en}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-12 lg:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-16"
            >
              {filteredPosts.length === 0 ? (
                <div className="text-center py-20">
                  <BookOpen className="size-16 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground text-lg">
                    {locale === "ar" ? "لا توجد مقالات في هذا التصنيف" : "No articles in this category"}
                  </p>
                </div>
              ) : (
                <>
                  {/* Featured Post - Full Width */}
                  {featured && (
                    <motion.article
                      {...fadeInUp}
                      className="group relative overflow-hidden rounded-3xl cursor-pointer"
                    >
                      <div
                        className="relative w-full aspect-[21/9] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                        style={{ backgroundImage: `url(${featured.image})` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />

                        <div className="absolute bottom-0 inset-x-0 p-6 lg:p-12">
                          <div className="flex items-center gap-3 mb-4">
                            <Badge className="rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30 text-xs">
                              {locale === "ar" ? categoryAr[featured.category] : featured.category}
                            </Badge>
                            <span className="text-white/50 text-xs flex items-center gap-1">
                              <Clock className="size-3" />
                              {featured.readTime}
                            </span>
                            <span className="text-white/50 text-xs flex items-center gap-1">
                              <Calendar className="size-3" />
                              {featured.date}
                            </span>
                          </div>
                          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 leading-tight max-w-3xl">
                            {locale === "ar" && featured.titleAr ? featured.titleAr : featured.title}
                          </h2>
                          <p className="text-white/60 text-sm sm:text-base max-w-2xl mb-4 line-clamp-2">
                            {locale === "ar" && featured.excerptAr ? featured.excerptAr : featured.excerpt}
                          </p>
                          <div className="inline-flex items-center gap-2 text-violet-300 text-sm font-medium group-hover:gap-3 transition-all">
                            {t(locale, "editorial.readMore")}
                            <ArrowRight className={`size-4 ${locale === "ar" ? "rotate-180" : ""}`} />
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  )}

                  {/* Other Posts - 2 Column Magazine */}
                  {otherPosts.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                      {otherPosts.map((post, i) => (
                        <motion.article
                          key={post.id}
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: i * 0.1 }}
                          className="group relative overflow-hidden rounded-2xl cursor-pointer bg-card border border-border hover:border-primary/20 transition-all duration-500"
                        >
                          {/* Image */}
                          <div
                            className="relative aspect-[16/10] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                            style={{ backgroundImage: `url(${post.image})` }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="absolute top-4 left-4">
                              <Badge className="rounded-full bg-black/40 backdrop-blur-sm text-white/80 border-white/20 text-xs">
                                {locale === "ar" ? categoryAr[post.category] : post.category}
                              </Badge>
                            </div>
                          </div>

                          {/* Content */}
                          <div className="p-5 lg:p-6">
                            <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Clock className="size-3" />
                                {post.readTime}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="size-3" />
                                {post.date}
                              </span>
                            </div>

                            <h3 className="text-lg lg:text-xl font-bold text-foreground mb-2 leading-tight group-hover:text-primary transition-colors duration-300">
                              {locale === "ar" && post.titleAr ? post.titleAr : post.title}
                            </h3>
                            <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                              {locale === "ar" && post.excerptAr ? post.excerptAr : post.excerpt}
                            </p>

                            <div className="flex items-center gap-2 text-primary text-sm font-medium group-hover:gap-3 transition-all">
                              {t(locale, "editorial.readMore")}
                              <ArrowRight className={`size-4 ${locale === "ar" ? "rotate-180" : ""}`} />
                            </div>
                          </div>
                        </motion.article>
                      ))}
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
