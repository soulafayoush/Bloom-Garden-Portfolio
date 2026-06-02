"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SplashScreen from "@/components/layout/SplashScreen";
import AIAssistant from "@/components/layout/AIAssistant";
import { usePageStore } from "@/store/usePageStore";
import { useLanguageStore } from "@/store/useLanguageStore";

import HomePage from "@/components/pages/HomePage";
import MuseumPage from "@/components/pages/MuseumPage";
import MoodBoardPage from "@/components/pages/MoodBoardPage";
import CaseStudiesPage from "@/components/pages/CaseStudiesPage";
import ArtisansPage from "@/components/pages/ArtisansPage";
import JournalPage from "@/components/pages/JournalPage";
import ContactPage from "@/components/pages/ContactPage";
import CustomizerPage from "@/components/pages/CustomizerPage";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const pageTransition = {
  type: "tween",
  ease: "easeInOut",
  duration: 0.3,
};

function PageRenderer() {
  const { currentPage } = usePageStore();

  const pages: Record<string, React.ReactNode> = {
    home: <HomePage />,
    museum: <MuseumPage />,
    "mood-board": <MoodBoardPage />,
    "case-studies": <CaseStudiesPage />,
    artisans: <ArtisansPage />,
    journal: <JournalPage />,
    contact: <ContactPage />,
    customizer: <CustomizerPage />,
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentPage}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={pageTransition}
        className="flex-1"
      >
        {pages[currentPage] || <HomePage />}
      </motion.div>
    </AnimatePresence>
  );
}

export default function BloomGardenApp() {
  const [splashDone, setSplashDone] = useState(false);
  const { locale, direction } = useLanguageStore();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = direction;
  }, [locale, direction]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <AnimatePresence>
        {!splashDone && <SplashScreen onComplete={() => setSplashDone(true)} />}
      </AnimatePresence>
      <Navbar />
      <div className="flex-1 pt-16 lg:pt-20">
        <PageRenderer />
      </div>
      <Footer />
      <AIAssistant />
    </div>
  );
}
