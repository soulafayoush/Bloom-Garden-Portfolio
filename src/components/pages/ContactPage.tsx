"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Clock,
  Send,
  Instagram,
  Facebook,
  Heart,
  ChevronLeft,
  Phone,
} from "lucide-react";
import { usePageStore } from "@/store/usePageStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguageStore } from "@/store/useLanguageStore";
import { t } from "@/lib/i18n";
import { PHONE, EMAIL, ADDRESS, WORKING_HOURS, SOCIAL_LINKS } from "@/lib/constants";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true } as const,
  transition: { duration: 0.7 },
};

function SocialIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "instagram":
      return <Instagram className="size-5" />;
    case "facebook":
      return <Facebook className="size-5" />;
    default:
      return <Heart className="size-5" />;
  }
}

export default function ContactPage() {
  const { locale } = useLanguageStore();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", message: "" });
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
        <div className="absolute top-8 right-[18%] w-2 h-2 rounded-full bg-purple-400/50" style={{ animation: 'floatingDot 4s ease-in-out infinite' }} />
        <div className="absolute top-20 left-[12%] w-1.5 h-1.5 rounded-full bg-purple-300/40" style={{ animation: 'floatingDotAlt 5s ease-in-out infinite 1s' }} />
        <div className="absolute bottom-6 right-[40%] w-2.5 h-2.5 rounded-full bg-violet-400/30" style={{ animation: 'floatingDot 6s ease-in-out infinite 0.5s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-6">
            <button onClick={() => { usePageStore.getState().setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-primary transition-colors">
              {locale === 'ar' ? 'الرئيسية' : 'Home'}
            </button>
            <ChevronLeft className="size-3" />
            <span className="text-white/70">{t(locale, 'contact.title')}</span>
          </nav>

          {/* Title row with icon */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
              <Mail className="size-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                {t(locale, 'contact.title')}
              </h1>
              <p className="text-sm text-white/50 mt-1">{t(locale, 'contact.subtitle')}</p>
            </div>
          </div>

          {/* Contact info cards strip */}
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {[
              { icon: Phone, label: locale === 'ar' ? 'الهاتف' : 'Phone', value: PHONE },
              { icon: Mail, label: locale === 'ar' ? 'البريد الإلكتروني' : 'Email', value: EMAIL },
              { icon: MapPin, label: locale === 'ar' ? 'الموقع' : 'Location', value: ADDRESS },
              { icon: Clock, label: locale === 'ar' ? 'ساعات العمل' : 'Hours', value: locale === 'ar' ? '٨:٠٠ ص - ١٠:٠٠ م' : WORKING_HOURS.weekdays },
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex-shrink-0 flex items-center gap-3 px-5 py-3 rounded-xl"
                  style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.12)' }}
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
                    <IconComp className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-white/50 text-[10px]">{item.label}</p>
                    <p className="text-white text-sm font-medium">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Contact Form */}
            <motion.div
              {...fadeInUp}
              className="lg:col-span-3"
            >
              <div className="bg-card rounded-3xl border border-border p-6 lg:p-10">
                <h2 className="text-2xl font-bold text-foreground mb-8">
                  {locale === "ar" ? "أرسل لنا رسالة" : "Send Us a Message"}
                </h2>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mx-auto mb-6">
                      <Send className="size-8 text-white" />
                    </div>
                    <p className="text-lg font-semibold text-foreground">
                      {locale === "ar" ? "شكراً لرسالتك!" : "Thank you for your message!"}
                    </p>
                    <p className="text-muted-foreground text-sm mt-2">
                      {locale === "ar"
                        ? "سنرد عليك في أقرب وقت ممكن"
                        : "We'll get back to you as soon as possible"}
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t(locale, "contact.formName")}
                      </label>
                      <Input
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                        className="h-12 rounded-xl bg-background border-border"
                        placeholder={
                          locale === "ar" ? "أدخل اسمك الكامل" : "Enter your full name"
                        }
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t(locale, "contact.formEmail")}
                      </label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                        className="h-12 rounded-xl bg-background border-border"
                        placeholder={
                          locale === "ar"
                            ? "أدخل بريدك الإلكتروني"
                            : "Enter your email address"
                        }
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t(locale, "contact.formMessage")}
                      </label>
                      <Textarea
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        required
                        rows={6}
                        className="rounded-xl bg-background border-border resize-none"
                        placeholder={
                          locale === "ar"
                            ? "اكتب رسالتك هنا..."
                            : "Write your message here..."
                        }
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white hover:from-violet-600 hover:to-purple-700 py-6 text-base shadow-lg shadow-violet-500/20"
                    >
                      <Send className={`size-5 ${locale === "ar" ? "ms-2" : "me-2"}`} />
                      {t(locale, "contact.formSend")}
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Info Sidebar */}
            <motion.div
              {...fadeInUp}
              className="lg:col-span-2 space-y-6"
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              {/* Info Cards */}
              <div className="bg-card rounded-3xl border border-border p-6">
                <h3 className="text-lg font-bold text-foreground mb-6">
                  {locale === "ar" ? "معلومات التواصل" : "Contact Information"}
                </h3>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="size-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {t(locale, "contact.info.address")}
                      </p>
                      <p className="text-sm text-muted-foreground">{ADDRESS}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="size-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {t(locale, "contact.info.email")}
                      </p>
                      <p className="text-sm text-muted-foreground">{EMAIL}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="size-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {t(locale, "contact.info.hours")}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {locale === "ar" ? "٨:٠٠ ص - ١٠:٠٠ م" : WORKING_HOURS.weekdays}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-card rounded-3xl border border-border overflow-hidden">
                <div
                  className="relative w-full aspect-[4/3] bg-cover bg-center"
                  style={{ backgroundImage: `url(/images/shop-exterior.jpg)` }}
                >
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="size-10 text-violet-400 mx-auto mb-2" />
                      <p className="text-white font-semibold text-sm">{ADDRESS}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-card rounded-3xl border border-border p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">
                  {locale === "ar" ? "تابعونا" : "Follow Us"}
                </h3>
                <div className="flex gap-3">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
                    >
                      <SocialIcon icon={social.icon} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
