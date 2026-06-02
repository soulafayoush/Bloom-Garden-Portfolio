'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguageStore } from '@/store/useLanguageStore';

const SPLASH_DURATION = 3000;
const SESSION_KEY = 'bloom-splash-seen';

function SplashContent({ onDone }: { onDone: () => void }) {
  const { locale } = useLanguageStore();
  const [phase, setPhase] = useState<'flower' | 'text' | 'exit'>('flower');

  useEffect(() => {
    // Phase transitions via timeouts
    const flowerTimer = setTimeout(() => setPhase('text'), 1500);
    const exitTimer = setTimeout(() => setPhase('exit'), SPLASH_DURATION);
    const completeTimer = setTimeout(() => {
      onDone();
      sessionStorage.setItem(SESSION_KEY, 'true');
    }, SPLASH_DURATION + 600);

    return () => {
      clearTimeout(flowerTimer);
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ background: 'linear-gradient(180deg, #0a0a0f 0%, #1a0a2e 50%, #0d0618 100%)' }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {/* Ambient glow particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(109,40,217,0.12) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4],
          }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Animated SVG Flower */}
      <motion.svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        fill="none"
        className="mb-8"
        initial={{ opacity: 0 }}
        animate={phase !== 'exit' ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Outer petal outlines */}
        {[
          { rotate: 0, cx: 60, cy: 22, rx: 14, ry: 28 },
          { rotate: 60, cx: 91, cy: 41, rx: 14, ry: 28 },
          { rotate: 120, cx: 91, cy: 79, rx: 14, ry: 28 },
          { rotate: 180, cx: 60, cy: 98, rx: 14, ry: 28 },
          { rotate: 240, cx: 29, cy: 79, rx: 14, ry: 28 },
          { rotate: 300, cx: 29, cy: 41, rx: 14, ry: 28 },
        ].map((petal, i) => (
          <motion.ellipse
            key={i}
            cx={petal.cx}
            cy={petal.cy}
            rx={petal.rx}
            ry={petal.ry}
            transform={`rotate(${petal.rotate} ${petal.cx} ${petal.cy})`}
            stroke="url(#flowerGradient)"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="200"
            initial={{ strokeDashoffset: 200, opacity: 0 }}
            animate={{ strokeDashoffset: 0, opacity: 1 }}
            transition={{
              strokeDashoffset: {
                duration: 1.5,
                delay: i * 0.12,
                ease: 'easeInOut',
              },
              opacity: { duration: 0.3, delay: i * 0.12 },
            }}
          />
        ))}

        {/* Inner petals */}
        {[
          { rotate: 30, cx: 77, cy: 28, rx: 8, ry: 18 },
          { rotate: 90, cx: 94, cy: 60, rx: 8, ry: 18 },
          { rotate: 150, cx: 77, cy: 92, rx: 8, ry: 18 },
          { rotate: 210, cx: 43, cy: 92, rx: 8, ry: 18 },
          { rotate: 270, cx: 26, cy: 60, rx: 8, ry: 18 },
          { rotate: 330, cx: 43, cy: 28, rx: 8, ry: 18 },
        ].map((petal, i) => (
          <motion.ellipse
            key={`inner-${i}`}
            cx={petal.cx}
            cy={petal.cy}
            rx={petal.rx}
            ry={petal.ry}
            transform={`rotate(${petal.rotate} ${petal.cx} ${petal.cy})`}
            stroke="url(#flowerGradient)"
            strokeWidth="1"
            fill="none"
            strokeDasharray="120"
            initial={{ strokeDashoffset: 120, opacity: 0 }}
            animate={{ strokeDashoffset: 0, opacity: 0.6 }}
            transition={{
              strokeDashoffset: {
                duration: 1.2,
                delay: 0.3 + i * 0.1,
                ease: 'easeInOut',
              },
              opacity: { duration: 0.3, delay: 0.3 + i * 0.1 },
            }}
          />
        ))}

        {/* Center circle */}
        <motion.circle
          cx="60"
          cy="60"
          r="8"
          stroke="url(#flowerGradient)"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="50"
          initial={{ strokeDashoffset: 50, opacity: 0 }}
          animate={{ strokeDashoffset: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: 'easeInOut' }}
        />

        {/* Gradient definition */}
        <defs>
          <linearGradient id="flowerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#6d28d9" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Brand Text */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        animate={phase !== 'exit' ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: -10 }}
        transition={{ duration: 0.8, delay: 1.2, ease: 'easeOut' }}
      >
        <h1
          className="text-4xl sm:text-5xl font-bold tracking-tight"
          style={{
            background: 'linear-gradient(135deg, #c4b5fd 0%, #8b5cf6 30%, #7c3aed 70%, #5b21b6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {locale === 'ar' ? 'حديقة بلوم' : 'Bloom Garden'}
        </h1>
        <motion.p
          className="mt-3 text-sm sm:text-base tracking-[0.3em] uppercase"
          style={{ color: '#c4b5fd' }}
          initial={{ opacity: 0 }}
          animate={phase !== 'exit' ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 1.8 }}
        >
          {locale === 'ar' ? 'فن تنسيق الزهور' : 'Floral Artistry'}
        </motion.p>
      </motion.div>

      {/* Decorative line */}
      <motion.div
        className="mt-8 h-[1px]"
        style={{
          background: 'linear-gradient(90deg, transparent, #8b5cf6, #6d28d9, transparent)',
        }}
        initial={{ width: 0 }}
        animate={phase !== 'exit' ? { width: 120 } : { width: 0, opacity: 0 }}
        transition={{ duration: 0.8, delay: 1.5, ease: 'easeInOut' }}
      />
    </motion.div>
  );
}

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  // Use lazy initializer to check sessionStorage synchronously
  const [hasSeen] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem(SESSION_KEY) !== null;
    }
    return false;
  });
  const [showSplash, setShowSplash] = useState(true);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // If already seen, skip entirely and call onComplete
  if (hasSeen) return null;

  const handleDone = () => {
    setShowSplash(false);
    setTimeout(() => onCompleteRef.current(), 500);
  };

  return (
    <AnimatePresence>
      {showSplash && <SplashContent onDone={handleDone} />}
    </AnimatePresence>
  );
}
