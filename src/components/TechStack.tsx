// src/components/TechStack.tsx
// Modern timeline-style Tech Stack with animated proficiency bars

import { motion, AnimatePresence } from 'framer-motion';
import { techStack } from '../constants/data';
import React, { useState } from 'react';

interface TechStackProps {
  animationKey?: number;
}

const categories = [
  { id: 'Skills', label: 'Core & Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
];

const levelLabel = (p: number) => {
  if (p >= 90) return 'Expert';
  if (p >= 75) return 'Advanced';
  if (p >= 60) return 'Proficient';
  if (p >= 45) return 'Intermediate';
  return 'Learning';
};

const TechStack = ({ animationKey = 0 }: TechStackProps) => {
  const [filter, setFilter] = useState<'Skills' | 'frontend' | 'backend'>('Skills');
  const items = techStack.filter((t) => t.category === filter);

  return (
    <section id="tech" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Heading */}
        <motion.div
          key={animationKey}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-brand-primary font-bold tracking-widest uppercase text-sm mb-4">
            Capabilities
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-8">My Tech Stack</h3>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id as typeof filter)}
                className={`px-5 sm:px-6 md:px-8 py-2.5 md:py-3 rounded-full font-bold text-xs sm:text-sm transition-all duration-200 active:scale-95 ${
                  filter === cat.id
                    ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/25 -translate-y-0.5'
                    : 'glass-card hover:bg-brand-primary/10 text-slate-500'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Proficiency legend removed per user request. */}
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical gradient spine */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-brand-primary/0 via-brand-primary/60 to-brand-secondary/0 md:-translate-x-1/2" />

          <AnimatePresence mode="wait">
            <motion.ul
              key={filter}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
                exit: { opacity: 0, transition: { duration: 0.15 } },
              }}
              className="space-y-8 md:space-y-10"
            >
              {items.map((tech, idx) => {
                const left = idx % 2 === 0;
                const proficiency = tech.proficiency ?? 0;
                return (
                  <motion.li
                    key={tech.name}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { type: 'spring', stiffness: 220, damping: 24 },
                      },
                    }}
                    className="relative md:grid md:grid-cols-2 md:gap-12 items-center"
                  >
                    {/* Dot on the spine */}
                    <span className="absolute left-6 md:left-1/2 top-6 w-4 h-4 -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary ring-4 ring-white dark:ring-slate-900 shadow-lg shadow-brand-primary/40 z-10" />

                    {/* Card */}
                    <div
                      className={`pl-14 md:pl-0 ${
                        left ? 'md:col-start-1 md:pr-10 md:text-right' : 'md:col-start-2 md:pl-10'
                      }`}
                    >
                      <div className="group relative">
                        <div className="absolute -inset-0.5 bg-gradient-to-tr from-brand-primary to-brand-secondary rounded-2xl opacity-0 group-hover:opacity-50 transition duration-300 blur-md" />
                        <div className="relative glass-card p-5 md:p-6 rounded-2xl">
                          <div
                            className={`flex items-center gap-4 mb-4 ${
                              left ? 'md:flex-row-reverse md:text-right' : ''
                            }`}
                          >
                            <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-white/60 dark:bg-white/5 p-2 shadow-sm">
                              <img
                                src={tech.icon}
                                alt={tech.name}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-base md:text-lg font-bold text-slate-800 dark:text-slate-100">
                                {tech.name}
                              </h4>
                              <p className="text-xs font-semibold text-brand-primary uppercase tracking-wider">
                                {levelLabel(proficiency)}
                              </p>
                            </div>
                            <span className="text-xl md:text-2xl font-extrabold text-brand-primary tabular-nums">
                              {proficiency}%
                            </span>
                          </div>

                          {/* Bar */}
                          <div className="h-2.5 w-full rounded-full bg-slate-200/60 dark:bg-white/5 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${proficiency}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                              className="h-full rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary relative"
                            >
                              <span className="absolute inset-0 bg-white/30 [mask-image:linear-gradient(90deg,transparent,white,transparent)] animate-pulse" />
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
