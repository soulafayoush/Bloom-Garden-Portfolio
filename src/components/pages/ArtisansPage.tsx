"use client";

import { motion } from "framer-motion";
import { Users, Flower2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLanguageStore } from "@/store/useLanguageStore";
import { t } from "@/lib/i18n";
import { teamMembers } from "@/data/team";

const skillsMap: Record<string, { ar: string; en: string }[]> = {
  "team-1": {
    ar: ["تصميم زهري", "إدارة الأعمال", "فن الديكور", "رؤية إبداعية", "تخطيط الأحداث"],
    en: ["Floral Design", "Business Management", "Decor Art", "Creative Vision", "Event Planning"],
  },
  "team-2": {
    ar: ["تنسيق الورد", "تصميم ياباني", "باقات الزفاف", "المنحوتات الزهرية", "فن الإيكيبانا"],
    en: ["Rose Arrangement", "Japanese Design", "Wedding Bouquets", "Floral Sculptures", "Ikebana Art"],
  },
  "team-3": {
    ar: ["تصميم الأحداث", "نظرية الألوان", "زخرفة المساحات", "التنسيق المكاني", "التصميم الحسي"],
    en: ["Event Design", "Color Theory", "Space Decoration", "Spatial Design", "Sensory Design"],
  },
  "team-4": {
    ar: ["لوجستيات التوصيل", "العناية بالزهور", "إدارة المخزون", "تقنية التبريد", "ضمان الجودة"],
    en: ["Delivery Logistics", "Flower Care", "Inventory Management", "Cooling Technology", "Quality Assurance"],
  },
};

const poeticBios: Record<string, { ar: string; en: string }> = {
  "team-1": {
    ar: "في كل بتلة ترتي زهرة، أرى قصيدة لم تُكتب بعد. زرعت بذور هذا الحلم في تربة من الشغف والصبر، ورعيتها حتى أصبحت حقيقة تنبض بالحياة. فن الزهور ليس مهنة بالنسبة لي — بل هو نداء الروح وترنيمة القلب.",
    en: "In every petal I arrange, I see a poem yet unwritten. I planted the seeds of this dream in soil of passion and patience, nurturing it until it became a reality pulsing with life. The art of flowers is not a profession for me — it is the soul's calling and the heart's hymn.",
  },
  "team-2": {
    ar: "يداي تتراقص بين الأزهار كعازف على آلة لم تُ invent بعد. كل باقة أرتبها هي سيمفونية من الألوان والعطور تُعزف بلغة لا يفهمها إلا القلب. بين الورد والزنابق، أجد سكيني.",
    en: "My hands dance among flowers like a musician on an instrument yet to be invented. Every bouquet I arrange is a symphony of colors and fragrances played in a language only the heart understands. Between roses and tulips, I find my peace.",
  },
  "team-3": {
    ar: "أحوّل الفراغات إلى عوالم من العبق والجمال. كل حدث بالنسبة لي هو لوحة فارغة أنتظر أن أملأها بألوان من الزهور الطازجة. التصميم الفضائي هو فن تخيل ما يمكن أن يكون.",
    en: "I transform spaces into worlds of fragrance and beauty. Every event for me is a blank canvas waiting to be filled with colors from fresh flowers. Spatial design is the art of imagining what could be.",
  },
  "team-4": {
    ar: "أنا الحارس الأمين لكل زهرة تخرج من مشغلنا. مهمتي هي أن تصل كل باقة بأبهى حالاتها النضرة، كأنما قُطفت لتوها. كل زهرة في يديّ هي أمانة أحملها بفخر وعناية.",
    en: "I am the faithful guardian of every flower that leaves our workshop. My mission is for every bouquet to arrive in its brightest, freshest state, as if just picked. Every flower in my hands is a trust I carry with pride and care.",
  },
};

const fadeInUp = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true } as const,
  transition: { duration: 0.7 },
};

export default function ArtisansPage() {
  const { locale } = useLanguageStore();

  return (
    <div className="space-y-0">
      {/* Hero */}
      <section className="relative py-24 lg:py-36 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#1a0a2e] to-[#0a0a1a]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.15),transparent_50%)]" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Users className="size-12 text-violet-400 mx-auto mb-6" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              {t(locale, "artisans.title")}
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              {t(locale, "artisans.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Artisans Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12 lg:space-y-20">
            {teamMembers.map((member, i) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className={`group relative overflow-hidden rounded-3xl ${
                  i % 2 === 0 ? "lg:grid lg:grid-cols-2" : "lg:grid lg:grid-cols-2"
                }`}
              >
                {/* Photo */}
                <div
                  className={`relative min-h-[400px] lg:min-h-[600px] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105 ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                  style={{ backgroundImage: `url(${member.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:hidden" />
                </div>

                {/* Bio */}
                <div
                  className={`relative p-8 lg:p-12 flex flex-col justify-center ${
                    i % 2 === 1 ? "lg:order-1" : ""
                  } ${i % 2 === 0 ? "bg-gradient-to-r from-[#0a0a1a] to-[#1a0a2e]" : "bg-gradient-to-l from-[#0a0a1a] to-[#1a0a2e]"}`}
                >
                  <div className="absolute top-6 right-6 lg:top-10 lg:right-10">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                      <Flower2 className="size-8 text-white" />
                    </div>
                  </div>

                  <div className="max-w-lg">
                    <motion.div
                      initial={{ opacity: 0, x: locale === "ar" ? 20 : -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      <h2 className="text-3xl lg:text-5xl font-bold text-white mb-3 leading-tight">
                        {member.name}
                      </h2>
                      <p className="text-violet-300 text-lg mb-6 font-medium">
                        {locale === "ar"
                          ? member.role === "Founder & Owner"
                            ? "المؤسسة والمديرة"
                            : member.role === "Head Florist"
                            ? "أخصائية الأزهار الرئيسية"
                            : member.role === "Event & Wedding Designer"
                            ? "مصممة الأحداث والأعراس"
                            : "مديرة التوصيل واللوجستيات"
                          : member.role}
                      </p>

                      {/* Poetic bio */}
                      {poeticBios[member.id] && (
                        <p className="text-white/60 leading-loose text-sm lg:text-base mb-8">
                          {locale === "ar"
                            ? poeticBios[member.id].ar
                            : poeticBios[member.id].en}
                        </p>
                      )}

                      {/* Skills tags */}
                      {skillsMap[member.id] && (
                        <div className="flex flex-wrap gap-2">
                          {(locale === "ar"
                            ? skillsMap[member.id].ar
                            : skillsMap[member.id].en
                          ).map((skill, si) => (
                            <Badge
                              key={si}
                              className="rounded-full text-xs bg-white/10 text-white/80 border border-white/20 py-1 px-3"
                            >
                              <Sparkles className={`size-3 ${locale === "ar" ? "ms-1" : "me-1"}`} />
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#1a0a2e] to-[#2d0a3e]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.15),transparent_60%)]" />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeInUp}>
            <Flower2 className="size-10 text-violet-400 mx-auto mb-6" />
            <p className="text-lg text-white/70 leading-relaxed italic">
              {locale === "ar"
                ? "نحن لا نرتب الزهور فحسب — بل نصنع لحظات تُحفظ في الذاكرة إلى الأبد"
                : "We don't just arrange flowers — we craft moments etched in memory forever"}
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
