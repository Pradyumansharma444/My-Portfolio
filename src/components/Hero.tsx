// src/components/Hero.tsx

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Code, Download, Github, Linkedin, Mail, Phone, Eye } from 'lucide-react';
import React, { useEffect, useState, lazy, Suspense } from 'react';

// Lazy-load Hero3D — heavy three.js scene shouldn't block first paint.
const Hero3D = lazy(() => import('./Hero3D'));

interface HeroProps {
  animationKey: number;
  onAboutClick: () => void;
}

// Shared global visitor counter via abacus.jasoncameron.dev (free, CORS-enabled, replaces dead countapi.xyz).
const COUNTER_NAMESPACE = 'pradyuman-portfolio';
const COUNTER_KEY = 'visits';
const VISITOR_BASELINE = 600;
const VISITOR_LS_KEY = 'pf_visitor_count_cache';
const VISITOR_HIT_KEY = 'pf_visitor_hit_session';

const Hero = ({ onAboutClick, animationKey }: HeroProps) => {
  const [showContactOptions, setShowContactOptions] = useState(false);
  const [visitorCount, setVisitorCount] = useState<number>(VISITOR_BASELINE);

  // Increment a real shared global counter, with localStorage as offline fallback.
  useEffect(() => {
    let cancelled = false;

    // Show cached number immediately so the UI never feels empty.
    try {
      const cached = localStorage.getItem(VISITOR_LS_KEY);
      if (cached) setVisitorCount(parseInt(cached, 10));
    } catch { /* ignore */ }

    // Only hit the counter once per browser session to avoid inflating the count on every reload.
    const alreadyHit = sessionStorage.getItem(VISITOR_HIT_KEY) === '1';
    const endpoint = alreadyHit
      ? `https://abacus.jasoncameron.dev/get/${COUNTER_NAMESPACE}/${COUNTER_KEY}`
      : `https://abacus.jasoncameron.dev/hit/${COUNTER_NAMESPACE}/${COUNTER_KEY}`;

    fetch(endpoint)
      .then((r) => r.json())
      .then((data: { value?: number }) => {
        if (cancelled || typeof data?.value !== 'number') return;
        const value = Math.max(data.value + VISITOR_BASELINE, VISITOR_BASELINE);
        setVisitorCount(value);
        try { localStorage.setItem(VISITOR_LS_KEY, String(value)); } catch { /* ignore */ }
        try { sessionStorage.setItem(VISITOR_HIT_KEY, '1'); } catch { /* ignore */ }
      })
      .catch(() => {
        // Offline / blocked — keep cached value or baseline.
        try {
          const raw = localStorage.getItem(VISITOR_LS_KEY);
          const current = raw ? parseInt(raw, 10) : VISITOR_BASELINE;
          if (!cancelled) setVisitorCount(Number.isFinite(current) ? current : VISITOR_BASELINE);
        } catch {
          if (!cancelled) setVisitorCount(VISITOR_BASELINE);
        }
      });

    return () => { cancelled = true; };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    },
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-start justify-center overflow-x-hidden pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10">
        <motion.div 
          key={animationKey}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-left order-1 lg:order-1 will-change-[opacity,transform]"
        >
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-3 mb-6 mt-6 sm:mt-0"
          >
            {/* "Available for hire" badge intentionally removed per user request. */}
            <div
              title="Total visitors to this portfolio"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
            >
              <Eye className="w-3.5 h-3.5 text-brand-primary" />
              <span className="tabular-nums">{visitorCount.toLocaleString()}</span>
              <span className="text-slate-400 normal-case font-semibold">visitors</span>
            </div>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-8xl font-bold leading-[1.1] mb-6 tracking-tighter"
          >
            Crafting <span className="text-gradient">Digital</span> <br className="sm:hidden" /> Experiences
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-base md:text-2xl text-slate-600 dark:text-slate-400 mb-8 max-w-xl leading-relaxed font-medium"
          >
            Hi, I'm <span className="text-slate-900 dark:text-white font-bold">Pradyuman</span>. 
            A Full Stack Developer specializing in building exceptional digital products that are fast, accessible, and visually stunning.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mb-12 relative"
          >
            <div className="relative w-full sm:w-auto">
              <button 
                onClick={() => setShowContactOptions(!showContactOptions)}
                className="w-full sm:w-auto px-8 py-4 bg-brand-primary hover:bg-brand-primary/90 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-brand-primary/25"
              >
                Get Started <ArrowRight className={`w-5 h-5 transition-transform ${showContactOptions ? 'rotate-90' : ''}`} />
              </button>

              <AnimatePresence>
                {showContactOptions && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full mt-3 w-full sm:w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden"
                  >
                    <div className="p-2 flex flex-col gap-1">
                      <a 
                        href="mailto:pradyumansharma104@gmail.com"
                        className="flex items-center gap-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-bold">Email Me</div>
                          <div className="text-[10px] text-slate-500 truncate">pradyumansharma104@gmail.com</div>
                        </div>
                      </a>
                      <a 
                        href="tel:8976468506"
                        className="flex items-center gap-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-white transition-all">
                          <Phone className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-bold">Call Me</div>
                          <div className="text-[10px] text-slate-500">8976468506</div>
                        </div>
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a 
              href="/Docs/MyResume.pdf"
              className="w-full sm:w-auto px-8 py-4 glass-card hover:bg-white/10 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95"
            >
              Resume <Download className="w-5 h-5" />
            </a>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 sm:gap-6 text-slate-500 dark:text-slate-400"
          >
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-brand-primary transition-colors transform hover:-translate-y-1"><Github className="w-6 h-6" /></a>
              <a href="#" className="hover:text-brand-primary transition-colors transform hover:-translate-y-1"><Linkedin className="w-6 h-6" /></a>
              <a href="#" className="hover:text-brand-primary transition-colors transform hover:-translate-y-1"><Mail className="w-6 h-6" /></a>
            </div>
            <div className="h-px w-8 sm:w-12 bg-slate-300 dark:bg-slate-700"></div>
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest">Connect with me</span>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[300px] sm:h-[450px] lg:h-[600px] flex items-center justify-center order-2 lg:order-2"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/20 via-brand-secondary/20 to-transparent blur-3xl rounded-full"></div>
          <div className="w-full h-full relative z-10">
            <Suspense fallback={<div className="w-full h-full" />}>
              <Hero3D />
            </Suspense>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-4 right-4 md:bottom-10 md:right-10 glass-card p-4 md:p-6 rounded-2xl md:rounded-3xl animate-float z-20"
          >
            <div className="flex items-center gap-3 md:gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-brand-primary/20 flex items-center justify-center">
                <Code className="w-5 h-5 md:w-6 md:h-6 text-brand-primary" />
              </div>
              <div>
                <div className="text-[10px] md:text-sm text-slate-500 font-bold uppercase tracking-wider">Experience</div>
                <div className="text-xl md:text-2xl font-bold whitespace-nowrap">3+ Years</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <div className="w-px h-12 bg-gradient-to-b from-brand-primary to-transparent"></div>
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500">Scroll</span>
      </motion.div>
    </section>
  );
};

export default Hero;
