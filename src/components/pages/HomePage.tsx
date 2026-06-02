'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Flower2,
  ArrowRight,
  Star,
  Quote,
  BookOpen,
  Sparkles,
  Heart,
  Gem,
  PartyPopper,
  Palette,
  Trees,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePageStore } from '@/store/usePageStore';
import { useLanguageStore } from '@/store/useLanguageStore';
import { t } from '@/lib/i18n';
import { blogPosts } from '@/data/blog-posts';

/* ────────────────── Animation Helpers ────────────────── */

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true } as const,
  transition: { duration: 0.7 },
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.12 } },
  viewport: { once: true } as const,
};

const staggerItem = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true } as const,
};

/* ────────────────── Floating Petal Particles ────────────────── */

function FloatingPetal() {
  const petals = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 10 + Math.random() * 8,
    size: 4 + Math.random() * 10,
    color: i % 2 === 0 ? 'bg-violet-500/10' : 'bg-violet-700/8',
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-full ${p.color}`}
          style={{ width: p.size, height: p.size, left: `${p.x}%` }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.sin(p.delay) * 60],
            rotate: [0, 360],
            opacity: [0, 0.3, 0.15, 0],
          }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }}
        />
      ))}
    </div>
  );
}

/* ────────────────── Section Divider ────────────────── */

function SectionDivider({ variant = 'gradient' }: { variant?: 'gradient' | 'dots' }) {
  if (variant === 'dots') {
    return (
      <div className="flex items-center justify-center py-6">
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="rounded-full"
              style={{
                width: i === 1 ? 8 : 5,
                height: i === 1 ? 8 : 5,
                background: i === 1 ? 'linear-gradient(135deg, #8b5cf6, #6d28d9)' : 'rgba(139, 92, 246, 0.3)',
              }}
            />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center py-8">
      <div
        className="h-[1px] w-32 sm:w-48"
        style={{ background: 'linear-gradient(90deg, transparent, #8b5cf6, #6d28d9, transparent)' }}
      />
    </div>
  );
}

/* ────────────────── Data ────────────────── */

const designStories = [
  {
    id: 'ds-1',
    title: 'عشق الورود الحمراء',
    titleEn: 'Red Rose Passion',
    story: 'تصميم مستوحى من شغف الحب الأول',
    storyEn: 'A design inspired by the passion of first love',
    image: '/images/rose-bouquet.jpg',
    color: 'from-violet-900/80',
    accent: 'hover:shadow-violet-500/20',
  },
  {
    id: 'ds-2',
    title: 'أحلام الزفاف',
    titleEn: 'Wedding Dreams',
    story: 'حيث يلتقي الأبيض بالأحلام',
    storyEn: 'Where white meets dreams',
    image: '/images/wedding-bouquet.jpg',
    color: 'from-purple-900/80',
    accent: 'hover:shadow-purple-500/20',
  },
  {
    id: 'ds-3',
    title: 'ربيع الزنابق',
    titleEn: 'Tulip Spring',
    story: 'بشارة الربيع بابتسامة نابضة',
    storyEn: "Spring's promise with a vibrant smile",
    image: '/images/pink-tulips.jpg',
    color: 'from-violet-900/80',
    accent: 'hover:shadow-violet-500/20',
  },
  {
    id: 'ds-4',
    title: 'أوركيد الغروب',
    titleEn: 'Sunset Orchid',
    story: 'ألوان الغروب في زهرة استوائية',
    storyEn: 'Sunset colors in an exotic bloom',
    image: '/images/orchid-set.jpg',
    color: 'from-indigo-900/80',
    accent: 'hover:shadow-indigo-500/20',
  },
];

const statsData = [
  { number: '150+', labelKey: 'stats.designs' },
  { number: '8', labelKey: 'stats.experience' },
  { number: '500+', labelKey: 'stats.events' },
  { number: '100%', labelKey: 'stats.handcrafted' },
];

const serviceItems = [
  { key: 'wedding', icon: Heart, color: 'from-violet-500 to-purple-600' },
  { key: 'events', icon: PartyPopper, color: 'from-purple-500 to-indigo-600' },
  { key: 'custom', icon: Palette, color: 'from-violet-600 to-purple-700' },
  { key: 'installations', icon: Trees, color: 'from-indigo-500 to-violet-700' },
];

/* ────────────────── Inline Bilingual Testimonials ────────────────── */

const testimonialsData = [
  {
    id: 't-1',
    name: { ar: 'فاطمة الحربي', en: 'Fatima Al-Harbi' },
    comment: { ar: 'حديقة بلوم جعلت يوم زفافي سحرياً بكل تفاصيله. تنسيقات الأزهار فاقت كل التوقعات.', en: 'Bloom Garden made my wedding day absolutely magical. The floral arrangements exceeded every expectation.' },
    rating: 5,
  },
  {
    id: 't-2',
    name: { ar: 'ليلى محمود', en: 'Layla Mahmoud' },
    comment: { ar: 'طلبت باقة الورد الفاخرة لذكرى زواجنا وكانت مذهلة. الورود المحفظة لا تزال جميلة بعد أشهر!', en: 'I ordered the Luxury Rose Gift Box for our anniversary and it was absolutely stunning. The preserved roses are still beautiful after months!' },
    rating: 5,
  },
  {
    id: 't-3',
    name: { ar: 'عمر خليل', en: 'Omar Khalil' },
    comment: { ar: 'خدمة الاشتراك الشهري حوّلت أجواء مكتبنا بالكامل. فريقنا يحبها والعملاء دائماً يعلّقون عليها.', en: 'Their monthly subscription service has completely transformed our office atmosphere. Our team loves it and clients always comment on it.' },
    rating: 5,
  },
];

/* ────────────────── Category Map for Journal ────────────────── */

const categoryMap: Record<string, { ar: string; en: string }> = {
  'Flower Care': { ar: 'العناية بالزهور', en: 'Flower Care' },
  'Seasonal': { ar: 'موسمية', en: 'Seasonal' },
  'Gift Guides': { ar: 'أدلة الهدايا', en: 'Gift Guides' },
  'Gift Guide': { ar: 'أدلة الهدايا', en: 'Gift Guide' },
  'Floral Design': { ar: 'تصميم الأزهار', en: 'Floral Design' },
};

/* ────────────────── Animated Counter ────────────────── */

function AnimatedNumber({ target, suffix = '' }: { target: string; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const numericPart = target.replace(/[^0-9]/g, '');
  const prefix = target.match(/^[^0-9]*/)?.[0] || '';
  const endSuffix = target.match(/[^0-9]*$/)?.[0] || '';

  return (
    <motion.span
      ref={ref}
      className="inline-block"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, type: 'spring' }}
    >
      {prefix}{numericPart}{endSuffix}{suffix}
    </motion.span>
  );
}

/* ────────────────── Marquee Banner ────────────────── */

function MarqueeBanner() {
  const items = [
    { ar: 'تصميم أزهار', en: 'Floral Design' },
    { ar: '✦', en: '✦' },
    { ar: 'أعراس فاخرة', en: 'Luxury Weddings' },
    { ar: '✦', en: '✦' },
    { ar: 'تركيبات فنية', en: 'Art Installations' },
    { ar: '✦', en: '✦' },
    { ar: 'ديكور مناسبات', en: 'Event Decoration' },
    { ar: '✦', en: '✦' },
    { ar: 'باقات ملكية', en: 'Royal Bouquets' },
    { ar: '✦', en: '✦' },
    { ar: 'فن تنسيق', en: 'Artistry' },
    { ar: '✦', en: '✦' },
  ];
  const doubled = [...items, ...items, ...items];
  const { locale } = useLanguageStore();

  return (
    <div className="relative overflow-hidden py-6 border-y border-white/5" style={{ background: 'linear-gradient(90deg, #08080f, #12082e, #08080f)' }}>
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: locale === 'ar' ? [0, '-33.33%'] : ['-33.33%', 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="text-sm sm:text-base font-medium tracking-wider uppercase text-white/20">
            {locale === 'ar' ? item.ar : item.en}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* Horizontal Scroll Gallery */

function HorizontalGallery({ locale }: { locale: 'ar' | 'en' }) {
  const galleryItems = [
    { id: 'hg1', image: '/images/hero-middlemist.jpg', title: { ar: 'زهرة ميدلماي النادرة', en: 'Rare Middlemist Red' } },
    { id: 'hg2', image: '/images/rose-bouquet.jpg', title: { ar: 'وردة جولييت', en: 'Juliet Rose' } },
    { id: 'hg3', image: '/images/orchid-set.jpg', title: { ar: 'أوركيد نادر', en: 'Rare Orchid' } },
    { id: 'hg4', image: '/images/white-lilies.jpg', title: { ar: 'زنابق بيضاء', en: 'White Lilies' } },
    { id: 'hg5', image: '/images/lavender-bouquet.jpg', title: { ar: 'لافندر', en: 'Lavender' } },
    { id: 'hg6', image: '/images/pink-tulips.jpg', title: { ar: 'زنابق وردية', en: 'Pink Tulips' } },
    { id: 'hg7', image: '/images/gift-box.jpg', title: { ar: 'صندوق هدايا', en: 'Gift Box' } },
    { id: 'hg8', image: '/images/wedding-bouquet.jpg', title: { ar: 'باقة زفاف', en: 'Wedding Bouquet' } },
  ];

  const { setCurrentPage } = usePageStore();

  const handleCardClick = () => {
    setCurrentPage('museum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const bgUrl = (path: string) => `url(${path})`;

  return (
    <div className="relative overflow-hidden py-12 lg:py-16">
      <div
        className="flex gap-5 overflow-x-auto px-4 sm:px-6 lg:px-8 pb-4 snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none' }}
      >
        {galleryItems.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group relative min-w-[280px] sm:min-w-[320px] lg:min-w-[380px] snap-center"
          >
            <div
              className="relative rounded-2xl overflow-hidden cursor-pointer"
              style={{ aspectRatio: '3/4' }}
              onClick={handleCardClick}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: bgUrl(item.image) }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-br from-violet-900/0 to-violet-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="absolute bottom-0 inset-x-0 p-5 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-lg font-bold text-white">{locale === 'ar' ? item.title.ar : item.title.en}</h3>
              </div>

              <div className="absolute top-4 start-4 text-5xl font-bold text-white/10 select-none leading-none">
                {String(i + 1).padStart(2, '0')}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   ═══════════  HOME PAGE  ═══════════
   ══════════════════════════════════════════════════════ */

export default function HomePage() {
  const { setCurrentPage } = usePageStore();
  const { locale } = useLanguageStore();
  const latestPosts = blogPosts.slice(0, 3);

  const navigate = (page: string) => {
    setCurrentPage(page as 'home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>

      {/* ═══════════════ SECTION 1: HERO — Split Layout with Middlemist Rose ═══════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-black">
        {/* Dark cinematic background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#06060e] via-[#0a0618] to-black" />

        {/* Purple ambient blurs */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-violet-600/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-900/8 rounded-full blur-[180px]" />

        <FloatingPetal />

        {/* Split hero content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Text side — in RTL this will be on the RIGHT */}
            <div className="order-2 lg:order-1">
              {/* Pre-title badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', bounce: 0.3, duration: 0.8 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/8 backdrop-blur-md border border-white/15 text-white/90 text-sm mb-8"
              >
                <Flower2 className="size-4" />
                <span>{locale === 'ar' ? 'حديقة بلوم' : 'Bloom Garden'}</span>
              </motion.div>

              {/* Main heading */}
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight"
              >
                <span className="text-gradient-brand">{t(locale, 'app.slogan')}</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="text-lg sm:text-xl text-white/60 max-w-2xl mb-10 leading-relaxed"
              >
                {t(locale, 'hero.subtitle')}
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                <Button
                  size="lg"
                  className="rounded-2xl bg-gradient-to-r from-violet-500 to-purple-600 text-white hover:from-violet-600 hover:to-purple-700 px-8 py-6 text-base shadow-lg shadow-violet-500/20"
                  onClick={() => navigate('museum')}
                >
                  {t(locale, 'hero.explore')}
                  <ArrowRight className={`size-5 ${locale === 'ar' ? 'rotate-180 ms-2' : 'me-2'}`} />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-2xl border-white/25 text-white hover:bg-white/8 backdrop-blur-sm px-8 py-6 text-base"
                  onClick={() => navigate('artisans')}
                >
                  {t(locale, 'hero.about')}
                </Button>
              </motion.div>
            </div>

            {/* Image side — in RTL this will be on the LEFT */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                className="relative"
              >
                {/* Outer glow ring */}
                <div className="absolute inset-0 rounded-full bg-violet-500/10 blur-[40px] scale-110" />

                {/* Oval/Circular clipped image */}
                <div
                  className="relative max-h-[70vh] w-[320px] sm:w-[400px] lg:w-[480px] xl:w-[540px] rounded-full overflow-hidden border-2 border-white/10 shadow-2xl shadow-violet-900/30"
                >
                  <img
                    src="/images/hero-middlemist.jpg"
                    alt={locale === 'ar' ? 'زهرة ميدلماي الحمراء النادرة' : "Middlemist's Red Rose"}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/25 flex items-start justify-center p-1">
            <motion.div
              className="w-1.5 h-3 rounded-full bg-white/50"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      <MarqueeBanner />

      {/* ═══════════════ SECTION 2: BRAND SHOWCASE ═══════════════ */}
      <section className="relative py-12 lg:py-16 bg-background overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[600px] h-[600px] bg-violet-500/4 rounded-full blur-[150px]" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              <span className="text-gradient-brand">{t(locale, 'brandShowcase.tagline')}</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              {t(locale, 'brandShowcase.subtitle')}
            </p>
          </motion.div>

          {/* Brand image with floating logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden group"
          >
            <div
              className="relative w-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
              style={{ aspectRatio: '16/9', backgroundImage: 'url(/images/brand-roses.jpg)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
            </div>

            {/* Floating logo badge */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="glass-dark rounded-2xl px-8 py-5 flex items-center gap-3"
              >
                <Flower2 className="size-8 text-violet-400" />
                <div>
                  <p className="text-white font-bold text-lg">
                    <span className="text-gradient-brand">Bloom</span> Garden
                  </p>
                  <p className="text-white/40 text-xs tracking-wider uppercase">
                    {locale === 'ar' ? 'حديقة بلوم' : 'Bloom Garden'}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Edge glow */}
            <div className="absolute -inset-px rounded-3xl pointer-events-none" style={{ boxShadow: 'inset 0 0 60px rgba(139, 92, 246, 0.06), inset 0 0 120px rgba(124, 58, 237, 0.04)' }} />
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ SECTION 2.5: HORIZONTAL SCROLL GALLERY ═══════════════ */}
      <section className="relative py-12 lg:py-16 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <motion.div {...fadeInUp} className="flex items-end justify-between">
            <div>
              <span className="text-sm text-primary/60 uppercase tracking-wider">{locale === 'ar' ? 'معرض' : 'Portfolio'}</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-1">
                {locale === 'ar' ? 'معرض أعمالنا المختارة' : 'Selected Works'}
              </h2>
            </div>
            <Button variant="ghost" className="text-primary hover:bg-primary/5" onClick={() => navigate('museum')}>
              {t(locale, 'common.viewAll')}
              <ArrowRight className={`size-4 ${locale === 'ar' ? 'rotate-180 ms-1' : 'ms-1'}`} />
            </Button>
          </motion.div>
        </div>
        <HorizontalGallery locale={locale} />
      </section>

      <SectionDivider variant="dots" />

      {/* ═══════════════ SECTION 3: PHILOSOPHY ═══════════════ */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-b from-background via-card/50 to-background overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.2), transparent)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(109,40,217,0.2), transparent)' }} />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeInUp}>
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-violet-500/30" />
              <Sparkles className="size-5 text-violet-500/50" />
              <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-violet-500/30" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-10">
              {t(locale, 'philosophy.title')}
            </h2>

            <blockquote className="relative">
              <Quote className="absolute -top-6 start-0 sm:start-8 size-12 text-violet-500/10 -rotate-12" />
              <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground leading-loose max-w-3xl mx-auto ps-8 sm:ps-16 pe-8 italic">
                {t(locale, 'philosophy.text')}
              </p>
              <Quote className="absolute -bottom-4 end-0 sm:end-8 size-10 text-violet-700/10 rotate-12" />
            </blockquote>
          </motion.div>
        </div>
      </section>

      <SectionDivider variant="gradient" />

      {/* ═══════════════ SECTION 4: DIGITAL FLORAL MUSEUM PREVIEW ═══════════════ */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/8 text-primary text-sm mb-4">
              <Gem className="size-4" />
              <span>{t(locale, 'exhibitions.title')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t(locale, 'exhibitions.title')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              {t(locale, 'exhibitions.subtitle')}
            </p>
          </motion.div>

          {/* Asymmetric masonry layout: 1 large + 3 smaller */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {/* Large featured card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-3xl cursor-pointer"
              onClick={() => navigate('museum')}
            >
              <div
                className="relative w-full bg-cover bg-center transition-all duration-700 group-hover:scale-105"
                style={{ aspectRatio: '4/3', backgroundImage: `url(${designStories[0].image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-70 group-hover:opacity-95 transition-opacity duration-500" />
                <div className={`absolute inset-0 bg-gradient-to-br ${designStories[0].color} opacity-0 group-hover:opacity-40 transition-opacity duration-500`} />

                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-violet-300 text-xs font-medium tracking-wider uppercase mb-3">
                      {locale === 'ar' ? designStories[0].story : designStories[0].storyEn}
                    </p>
                    <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                      {locale === 'ar' ? designStories[0].title : designStories[0].titleEn}
                    </h3>
                    <Button
                      variant="ghost"
                      className="w-fit text-white/60 hover:text-white hover:bg-white/8 p-0 mt-2"
                    >
                      {t(locale, 'exhibitions.viewStory')}
                      <ArrowRight className={`size-4 ${locale === 'ar' ? 'rotate-180 ms-1' : 'ms-1'}`} />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 3 smaller cards */}
            {designStories.slice(1, 4).map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 * (i + 1) }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                onClick={() => navigate('museum')}
              >
                <div
                  className="relative w-full bg-cover bg-center transition-all duration-700 group-hover:scale-110"
                  style={{ aspectRatio: '3/2', backgroundImage: `url(${item.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />

                  <div className="absolute inset-0 flex flex-col justify-end p-5">
                    <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-lg font-bold text-white mb-1">
                        {locale === 'ar' ? item.title : item.titleEn}
                      </h3>
                      <p className="text-white/40 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        {locale === 'ar' ? item.story : item.storyEn}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ SECTION 5: STATS COUNTER ═══════════════ */}
      <section className="relative py-12 lg:py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#06060e] via-[#12082e] to-[#06060e]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.1),transparent_70%)]" />

        <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, #8b5cf6, transparent)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent, #6d28d9, transparent)' }} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {statsData.map((stat, i) => (
              <motion.div
                key={stat.labelKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gradient-brand mb-2">
                  <AnimatedNumber target={stat.number} />
                </div>
                <p className="text-white/50 text-sm sm:text-base font-medium">
                  {t(locale, stat.labelKey)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="dots" />

      {/* ═══════════════ SECTION 6: SERVICES ═══════════════ */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t(locale, 'services.title')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              {t(locale, 'services.subtitle')}
            </p>
          </motion.div>

          <motion.div
            {...staggerContainer}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-thin lg:grid lg:grid-cols-4 lg:overflow-x-visible lg:pb-0"
            style={{ scrollbarWidth: 'thin', scrollbarColor: '#8b5cf6 transparent' }}
          >
            {serviceItems.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.key}
                  {...staggerItem}
                  className="min-w-[280px] sm:min-w-[300px] snap-center lg:min-w-0 group relative"
                >
                  <div className="h-full p-8 rounded-3xl bg-card border border-border hover:border-primary/15 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                      <Icon className="size-7 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {t(locale, `services.${service.key}.title`)}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {t(locale, `services.${service.key}.desc`)}
                    </p>

                    <div className="absolute top-0 end-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute top-3 end-3 w-12 h-12 rounded-bl-3xl bg-gradient-to-bl from-primary/8 to-transparent" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <SectionDivider variant="gradient" />

      {/* ═══════════════ SECTION 7: TESTIMONIALS ═══════════════ */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-background via-card/30 to-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t(locale, 'testimonials.title')}
            </h2>
            <p className="text-muted-foreground text-lg">
              {t(locale, 'testimonials.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {testimonialsData.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -8 }}
                className="group relative bg-card rounded-3xl border border-border p-8 hover:border-primary/20 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5"
              >
                <div className="absolute top-6 end-6 text-6xl font-serif text-primary/8 leading-none select-none">&ldquo;</div>

                <div className="flex gap-1 mb-6">
                  {Array.from({ length: item.rating }, (_, j) => (
                    <Star key={j} className="size-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8">
                  {locale === 'ar' ? item.comment.ar : item.comment.en}
                </p>

                <div className="flex items-center gap-4 mt-auto pt-6 border-t border-border/50">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {locale === 'ar' ? item.name.ar.charAt(0) : item.name.en.charAt(0)}
                  </div>
                  <div>
                    <p className="text-foreground font-semibold">{locale === 'ar' ? item.name.ar : item.name.en}</p>
                    <p className="text-muted-foreground text-sm">
                      {t(locale, 'common.happyClient')}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="dots" />

      {/* ═══════════════ SECTION 8: JOURNAL PREVIEW ═══════════════ */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="flex items-end justify-between mb-10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <BookOpen className="size-5 text-violet-400" />
                <span className="text-sm text-muted-foreground uppercase tracking-wider">{locale === 'ar' ? 'المجلة' : 'Journal'}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                {t(locale, 'editorial.title')}
              </h2>
            </div>
            <Button
              variant="outline"
              className="rounded-2xl border-primary/20 text-primary hover:bg-primary/5 hidden sm:flex"
              onClick={() => navigate('journal')}
            >
              {t(locale, 'editorial.readMore')}
              <ArrowRight className={`size-4 ${locale === 'ar' ? 'rotate-180 ms-2' : 'me-2'}`} />
            </Button>
          </motion.div>

          {/* Magazine layout: 1 large feature + 2 smaller */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 lg:row-span-2 group relative overflow-hidden rounded-3xl cursor-pointer"
              onClick={() => navigate('journal')}
            >
              <div
                className="relative w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ aspectRatio: '16/10', backgroundImage: `url(${latestPosts[0].image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full bg-white/8 backdrop-blur-sm text-white/80 text-xs">
                      {categoryMap[latestPosts[0].category]
                        ? (locale === 'ar' ? categoryMap[latestPosts[0].category].ar : categoryMap[latestPosts[0].category].en)
                        : latestPosts[0].category}
                    </span>
                    <span className="text-white/40 text-xs">{latestPosts[0].readTime}</span>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-white leading-snug mb-2">
                    {latestPosts[0].title}
                  </h3>
                  <p className="text-white/40 text-sm sm:text-base line-clamp-2">{latestPosts[0].excerpt}</p>
                </div>
              </div>
            </motion.article>

            {latestPosts.slice(1, 3).map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 * (i + 1) }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                onClick={() => navigate('journal')}
              >
                <div
                  className="relative w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ aspectRatio: '4/3', backgroundImage: `url(${post.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/8 backdrop-blur-sm text-white/80 text-xs">
                        {categoryMap[post.category]
                          ? (locale === 'ar' ? categoryMap[post.category].ar : categoryMap[post.category].en)
                          : post.category}
                      </span>
                      <span className="text-white/40 text-xs">{post.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug line-clamp-2 mb-1">
                      {post.title}
                    </h3>
                    <p className="text-white/40 text-sm line-clamp-2">{post.excerpt}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <Button
            variant="outline"
            className="rounded-2xl border-primary/20 text-primary hover:bg-primary/5 sm:hidden mt-6 w-full"
            onClick={() => navigate('journal')}
          >
            {t(locale, 'editorial.readMore')}
            <ArrowRight className={`size-4 ${locale === 'ar' ? 'rotate-180 ms-2' : 'me-2'}`} />
          </Button>
        </div>
      </section>

      {/* ═══════════════ SECTION 9: CONTACT CTA ═══════════════ */}
      <section className="relative py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#06060e] via-[#12082e] to-[#1a0a3e]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(139,92,246,0.15),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(109,40,217,0.1),transparent_60%)]" />

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 3 }, (_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-violet-500/6"
              style={{
                width: 200 + i * 80,
                height: 200 + i * 80,
                top: `${20 + i * 15}%`,
                left: `${10 + i * 25}%`,
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{ duration: 6 + i * 2, repeat: Infinity, delay: i }}
            />
          ))}
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeInUp}>
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/5 border border-white/8 mb-8">
              <Flower2 className="size-10 text-violet-400" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              {t(locale, 'cta.title')}
            </h2>
            <p className="text-lg text-white/50 mb-10 max-w-xl mx-auto leading-relaxed">
              {t(locale, 'cta.subtitle')}
            </p>
            <Button
              size="lg"
              className="rounded-2xl bg-gradient-to-r from-violet-500 to-purple-600 text-white hover:from-violet-600 hover:to-purple-700 px-10 py-6 text-base shadow-lg shadow-violet-500/20 hover:shadow-xl hover:shadow-violet-500/25 transition-shadow duration-300"
              onClick={() => navigate('contact')}
            >
              {t(locale, 'cta.contact')}
              <ArrowRight className={`size-5 ${locale === 'ar' ? 'rotate-180 ms-2' : 'me-2'}`} />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
