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
} from "lucide-react";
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
      {/* Hero */}
      <section className="relative py-24 lg:py-36 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#1a0a2e] to-[#0a0a1a]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.2),transparent_60%)]" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Mail className="size-12 text-violet-400 mx-auto mb-6" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              {t(locale, "contact.title")}
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              {t(locale, "contact.subtitle")}
            </p>
          </motion.div>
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
                        {t(locale, "contact.name")}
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
                        {t(locale, "contact.email")}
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
                        {t(locale, "contact.message")}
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
                      {t(locale, "contact.send")}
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
                  {t(locale, "contact.info.title")}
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
                        {WORKING_HOURS.weekdays}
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
                  {t(locale, "contact.social")}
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
