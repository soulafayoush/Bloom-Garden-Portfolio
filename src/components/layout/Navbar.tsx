"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flower2, Menu, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { usePageStore } from "@/store/usePageStore";
import { useLanguageStore } from "@/store/useLanguageStore";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const navLinks = [
  { page: "home", labelKey: "nav.home" },
  { page: "museum", labelKey: "nav.museum" },
  { page: "mood-board", labelKey: "nav.moodboard" },
  { page: "case-studies", labelKey: "nav.caseStudies" },
  { page: "artisans", labelKey: "nav.artisans" },
  { page: "journal", labelKey: "nav.journal" },
  { page: "customizer", labelKey: "nav.customizer" },
  { page: "contact", labelKey: "nav.contact" },
];

export default function Navbar() {
  const { currentPage, setCurrentPage } = usePageStore();
  const { locale, setLocale } = useLanguageStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (page: string) => {
    setCurrentPage(page as "home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleLanguage = () => {
    setLocale(locale === "ar" ? "en" : "ar");
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-sm"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Flower2 className="size-8 text-primary group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-xl lg:text-2xl font-bold tracking-tight">
              <span className="text-primary">Bloom</span>{" "}
              <span className="text-foreground">Garden</span>
            </span>
          </motion.button>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <motion.button
                key={link.page}
                onClick={() => handleNavClick(link.page)}
                className="relative px-3 py-2 text-sm font-medium transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span
                  className={cn(
                    "relative z-10 transition-colors",
                    currentPage === link.page
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {t(locale, link.labelKey)}
                </span>
                {currentPage === link.page && (
                  <motion.div
                    layoutId="navbar-active"
                    className="absolute inset-0 bg-primary/10 rounded-lg"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <motion.div whileTap={{ scale: 0.9 }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleLanguage}
                className="rounded-full"
                aria-label={locale === 'ar' ? 'تبديل اللغة' : 'Toggle language'}
              >
                <Globe className="size-5" />
              </Button>
            </motion.div>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="xl:hidden rounded-full"
                  aria-label={locale === 'ar' ? 'فتح القائمة' : 'Open menu'}
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 p-0">
                <SheetHeader className="p-6 pb-4">
                  <SheetTitle className="flex items-center gap-2">
                    <Flower2 className="size-6 text-primary" />
                    <span>
                      <span className="text-primary font-bold">Bloom</span>{" "}
                      <span className="font-bold">Garden</span>
                    </span>
                  </SheetTitle>
                </SheetHeader>
                <Separator />
                <div className="flex flex-col gap-1 p-4">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.page}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <SheetClose asChild>
                        <button
                          onClick={() => handleNavClick(link.page)}
                          className={cn(
                            "w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                            currentPage === link.page
                              ? "bg-primary/10 text-primary"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          {t(locale, link.labelKey)}
                          {currentPage === link.page && (
                            <div className="size-2 rounded-full bg-primary" />
                          )}
                        </button>
                      </SheetClose>
                    </motion.div>
                  ))}
                </div>
                <Separator className="mt-2" />
                <div className="p-4">
                  <Button
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg"
                    onClick={() => {
                      handleNavClick("museum");
                    }}
                  >
                    <Flower2 className="size-4 me-2" />
                    {t(locale, "nav.museum")}
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </motion.header>
  );
}
