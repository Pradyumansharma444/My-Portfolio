// src/components/Navigation.tsx

import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';
import { navItems } from '../constants/data';
import { Menu, X } from 'lucide-react';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavigationProps {
  onHomeClick: () => void;
  onAboutClick: () => void;
  onTechClick?: () => void;
  onExperienceClick: () => void;
  onProjectsClick: () => void;
  onContactClick: () => void;
}

const Navigation = ({
  onHomeClick,
  onAboutClick,
  onTechClick,
  onExperienceClick,
  onProjectsClick,
  onContactClick,
}: NavigationProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'tech', 'projects', 'experience', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveLink(`#${section}`);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveLink(href);

    if (href === '#home') onHomeClick();
    else if (href === '#about') onAboutClick();
    else if (href === '#tech') onTechClick?.();
    else if (href === '#projects') onProjectsClick();
    else if (href === '#experience') onExperienceClick();
    else if (href === '#contact') onContactClick();

    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const section = document.querySelector(href);
      if (section) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = section.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }

    if (isMobileMenuOpen) setIsMobileMenuOpen(false);
  };

  return (
    <>
      <div className="fixed top-4 md:top-6 left-0 right-0 z-[60] flex justify-center px-4 md:px-6 pointer-events-none">
        <motion.header 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`w-full max-w-4xl transition-all duration-500 rounded-full border border-white/10 pointer-events-auto ${
            isScrolled 
              ? 'glass-nav py-2 px-4 md:py-3 md:px-6 shadow-lg shadow-black/5' 
              : 'bg-transparent py-3 px-4 md:py-5 md:px-8 border-transparent'
          }`}
        >
          <div className="flex items-center justify-between">
            <motion.a 
              href="#home" 
              onClick={(e) => handleLinkClick(e, '#home')} 
              className="flex items-center gap-2 sm:gap-3 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden ring-2 ring-brand-primary/40 shadow-lg shadow-brand-primary/30 transition-transform group-hover:scale-105">
                <img
                  src="/image/hero.png"
                  alt="Pradyuman"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-base sm:text-lg font-bold tracking-tight">Pradyuman</span>
                <span className="text-[9px] sm:text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-[0.18em]">
                  Full-Stack Dev
                </span>
              </div>
            </motion.a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center bg-slate-900/5 dark:bg-white/5 rounded-full p-1 border border-white/5">
              {navItems.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`relative px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                    activeLink === item.href 
                      ? 'text-white' 
                      : 'text-slate-600 dark:text-slate-400 hover:text-brand-primary'
                  }`}
                >
                  {activeLink === item.href && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-brand-primary rounded-full"
                      style={{ zIndex: -1 }}
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  {item.name}
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-xl glass-card text-slate-700 dark:text-slate-300"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </motion.header>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] md:hidden bg-slate-950/70 backdrop-blur-xl flex flex-col items-center justify-center p-6"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 p-2.5 rounded-full bg-white/10 border border-white/15 text-white hover:bg-white/20 transition-all"
              whileTap={{ scale: 0.9 }}
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="flex items-center gap-3 mb-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-brand-primary/50">
                <img src="/image/hero.png" alt="Pradyuman" className="w-full h-full object-cover" />
              </div>
              <div className="text-white">
                <div className="font-bold text-base leading-tight">Pradyuman</div>
                <div className="text-[10px] uppercase tracking-widest text-brand-primary font-semibold">Menu</div>
              </div>
            </motion.div>

            <motion.nav
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
              className="w-full max-w-xs flex flex-col gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              {navItems.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  whileTap={{ scale: 0.97 }}
                  className={`group flex items-center justify-between px-5 py-3.5 rounded-2xl text-base font-semibold transition-all border ${
                    activeLink === item.href
                      ? 'bg-brand-primary text-white border-brand-primary shadow-lg shadow-brand-primary/40'
                      : 'bg-white/5 text-slate-200 border-white/10 hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  <span>{item.name}</span>
                  <span
                    className={`text-xs font-bold transition-transform ${
                      activeLink === item.href ? 'translate-x-0.5' : 'opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5'
                    }`}
                  >
                    →
                  </span>
                </motion.a>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
