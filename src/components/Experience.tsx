// src/components/Experience.tsx

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, BookOpen, Award, ChevronRight, ExternalLink } from 'lucide-react';
import { experiences, educations, certificates } from '../constants/data';
import React from 'react';

interface ExperienceProps {
  animationKey: number;
}

const Experience = ({ animationKey }: ExperienceProps) => {
  const [activeTab, setActiveTab] = useState<'experience' | 'education' | 'certificate'>('experience');

  const tabs = [
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: BookOpen },
    { id: 'certificate', label: 'Certificates', icon: Award },
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          key={animationKey}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand-primary font-bold tracking-widest uppercase text-sm mb-4"
          >
            Milestones
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-12"
          >
            Journey & Achievements
          </motion.h3>

          <div className="flex justify-center mb-16">
            <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-2 md:gap-4 p-1.5 md:p-2 rounded-2xl md:rounded-[2.5rem] bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 w-full max-w-2xl overflow-x-auto no-scrollbar">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center justify-center gap-2 px-4 md:px-8 py-3 md:py-4 rounded-xl md:rounded-3xl font-bold transition-all duration-300 flex-1 whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'bg-white dark:bg-brand-primary text-brand-primary dark:text-white shadow-lg'
                        : 'text-slate-500 hover:text-brand-primary'
                    }`}
                  >
                    <Icon className="w-4 h-4 md:w-5 md:h-5" />
                    <span className="text-xs md:text-base">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeTab === 'certificate' ? (
                <div className="grid sm:grid-cols-2 gap-5">
                  {certificates.map((cert, index) => (
                    <motion.a
                      key={index}
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -4 }}
                      className="group relative glass-card p-6 rounded-2xl border-white/10 hover:border-brand-primary/40 transition-all duration-300 flex flex-col gap-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="w-11 h-11 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                          <Award className="w-5 h-5" />
                        </div>
                        <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-brand-primary transition-colors" />
                      </div>
                      <div>
                        <h4 className="text-base md:text-lg font-bold leading-snug group-hover:text-brand-primary transition-colors">
                          {cert.name}
                        </h4>
                        <p className="text-brand-secondary font-bold text-xs mt-1">{cert.issuer}</p>
                      </div>
                      <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-200/40 dark:border-white/5">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500">{cert.date}</span>
                        <span className="text-[10px] font-mono text-slate-400 truncate max-w-[140px]">ID: {cert.credential}</span>
                      </div>
                    </motion.a>
                  ))}
                </div>
              ) : (
                // Timeline view for experience & education
                <div className="relative pl-8 md:pl-12">
                  {/* vertical line */}
                  <div className="absolute left-3 md:left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-brand-primary via-brand-secondary to-transparent rounded-full" />

                  {(activeTab === 'experience' ? experiences : educations).map((item: any, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className="relative mb-8 last:mb-0"
                    >
                      {/* dot */}
                      <span className="absolute -left-[1.85rem] md:-left-[2.2rem] top-6 w-3 h-3 rounded-full bg-brand-primary ring-4 ring-brand-primary/20" />

                      <TimelineCard
                        title={activeTab === 'experience' ? item.title : item.degree}
                        subtitle={activeTab === 'experience' ? item.company : `${item.institution} — ${item.field}`}
                        date={item.duration}
                        description={item.description}
                        skills={item.skills}
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const TimelineCard = ({ title, subtitle, date, description, skills }: any) => (
  <motion.div
    whileHover={{ x: 6 }}
    className="group relative glass-card p-6 md:p-7 rounded-[1.25rem] md:rounded-[1.75rem] border-white/10 hover:border-brand-primary/30 transition-all duration-500"
  >
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
      <div>
        <h4 className="text-lg md:text-2xl font-bold group-hover:text-brand-primary transition-colors">{title}</h4>
        <p className="text-brand-secondary font-bold text-sm md:text-base">{subtitle}</p>
      </div>
      <div className="px-3 md:px-4 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-[10px] md:text-xs font-bold whitespace-nowrap self-start md:self-center">
        {date}
      </div>
    </div>
    {description && (
      <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
        {description}
      </p>
    )}
    {skills && (
      <div className="flex flex-wrap gap-2">
        {skills.split('·').map((skill: string, i: number) => (
          <span key={i} className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-[10px] font-bold uppercase tracking-wider rounded-lg">
            {skill.trim()}
          </span>
        ))}
      </div>
    )}
  </motion.div>
);

export default Experience;
