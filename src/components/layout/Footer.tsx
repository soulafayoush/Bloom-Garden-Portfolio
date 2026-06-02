'use client';

import { motion } from 'framer-motion';
import {
  Flower2,
  Instagram,
  Facebook,
  MapPin,
  Phone,
  Mail,
  Heart,
  ArrowUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useLanguageStore } from '@/store/useLanguageStore';
import { usePageStore } from '@/store/usePageStore';
import { t } from '@/lib/i18n';

export default function Footer() {
  const { locale } = useLanguageStore();
  const { setCurrentPage } = usePageStore();

  const navLinks = [
    { key: 'nav.home', id: 'home' as const },
    { key: 'nav.museum', id: 'museum' as const },
    { key: 'nav.moodBoard', id: 'mood-board' as const },
    { key: 'nav.caseStudies', id: 'case-studies' as const },
    { key: 'nav.artisans', id: 'artisans' as const },
    { key: 'nav.journal', id: 'journal' as const },
    { key: 'nav.contact', id: 'contact' as const },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentPage('home');
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page as 'home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5 mt-auto">
      {/* Top gradient line */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, #8b5cf6 30%, #6d28d9 70%, transparent 100%)',
        }}
      />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <Flower2 className="size-8 text-violet-400" />
              <span className="text-xl font-bold">
                <span className="text-gradient-brand">Bloom</span>{' '}
                <span className="text-foreground">Garden</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              {t(locale, 'footer.tagline')}
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: <Instagram className="size-4" />, href: '#', label: t(locale, 'contact.social.instagram') },
                { icon: <Facebook className="size-4" />, href: '#', label: t(locale, 'contact.social.facebook') },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="size-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-violet-500/20 hover:text-violet-400 transition-all duration-300 hover:scale-110 border border-white/5 hover:border-violet-500/30"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">
              {t(locale, 'footer.quickLinks')}
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavigate(link.id)}
                    className="text-sm text-muted-foreground hover:text-violet-400 transition-colors duration-200"
                  >
                    {t(locale, link.key)}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">
              {t(locale, 'contact.title')}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="size-4 text-violet-400 mt-0.5 shrink-0" />
                <span>
                  {t(locale, 'contact.info.address')}
                  <br />
                  <span className="text-xs opacity-70">
                    {t(locale, 'contact.info.addressDetail')}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="size-4 text-violet-400 shrink-0" />
                <a
                  href={`tel:${t(locale, 'contact.info.phone')}`}
                  className="hover:text-violet-400 transition-colors"
                  dir="ltr"
                >
                  {t(locale, 'contact.info.phone')}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="size-4 text-violet-400 shrink-0" />
                <a
                  href={`mailto:${t(locale, 'contact.info.email')}`}
                  className="hover:text-violet-400 transition-colors"
                >
                  {t(locale, 'contact.info.email')}
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">
              {t(locale, 'footer.newsletter')}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {locale === 'ar'
                ? 'احصل على آخر الأخبار والإلهام مباشرة إلى بريدك.'
                : 'Get the latest news and inspiration delivered to your inbox.'}
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder={t(locale, 'footer.newsletterPlaceholder')}
                className="flex-1 h-9 text-sm bg-white/5 border border-white/10 rounded-lg px-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/40 transition-colors"
                dir={locale === 'ar' ? 'rtl' : 'ltr'}
              />
              <Button
                size="sm"
                className="bg-gradient-brand hover:opacity-90 shrink-0 rounded-lg text-white border-0"
              >
                {t(locale, 'footer.newsletterButton')}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <Separator className="bg-white/5" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground flex items-center gap-1.5">
            {t(locale, 'footer.rights')}{' '}
            <span className="inline-flex items-center gap-0.5">
              {t(locale, 'footer.madeWith')}{' '}
              <Heart className="size-3.5 text-violet-400 fill-violet-400" />
            </span>
          </p>
          <Button
            variant="ghost"
            size="icon"
            onClick={scrollToTop}
            className="rounded-full text-muted-foreground hover:text-violet-400 hover:bg-violet-500/10"
            aria-label={t(locale, 'footer.scrollToTop')}
          >
            <ArrowUp className="size-4" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
