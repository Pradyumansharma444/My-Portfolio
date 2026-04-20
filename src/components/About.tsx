// src/components/About.tsx

import { motion } from 'framer-motion';
import { aboutMe } from '../constants/data';
import { FileText, ExternalLink, Sparkles } from 'lucide-react';
import React from 'react';

interface AboutProps {
  animationKey: number;
}

const About = ({ animationKey }: AboutProps) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          key={animationKey}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
            viewport={{ once: true, margin: "-20px" }}
          className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
        >
            {/* Left: Image/Visual */}
            <motion.div variants={itemVariants} className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-tr from-brand-primary to-brand-secondary opacity-20 blur-2xl rounded-[3rem] transition-all group-hover:opacity-30"></div>
              <div className="relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-white/10 glass-card">
                <img
                  src="/image/hero.png"
                  alt="About Pradyuman"
                  className="w-full aspect-[4/5] sm:aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 md:p-8">
                  <div className="text-white">
                    <p className="font-bold text-base md:text-lg">Pradyuman Sharma</p>
                    <p className="text-xs md:text-sm opacity-80">Full Stack Software Developer</p>
                  </div>
                </div>
              </div>
            
            {/* Floating stats */}
            <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 glass-card p-3 md:p-4 rounded-xl md:rounded-2xl border border-white/20 animate-float shadow-xl">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="p-1.5 md:p-2 rounded-lg md:rounded-xl bg-brand-secondary/20 text-brand-secondary">
                  <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Passion</p>
                  <p className="text-xs md:text-sm font-bold">Problem Solving</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <div className="space-y-6 md:space-y-8">
            <motion.div variants={itemVariants}>
              <h2 className="text-brand-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-3 md:mb-4">Discovery</h2>
              <h3 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">About Me</h3>
              <div className="h-1.5 w-20 bg-gradient-to-r from-brand-primary to-transparent rounded-full"></div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4 md:space-y-6 text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              <p className="font-medium text-slate-900 dark:text-slate-200">
                {aboutMe.description.split('.')[0]}.
              </p>
              <p>
                {aboutMe.description.split('.').slice(1).join('.')}
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 md:gap-6 py-4 md:py-6 border-y border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-brand-primary font-bold text-xl md:text-2xl">15+</p>
                <p className="text-xs md:text-sm text-slate-500 font-medium">Projects Completed</p>
              </div>
              <div>
                <p className="text-brand-secondary font-bold text-xl md:text-2xl">10+</p>
                <p className="text-xs md:text-sm text-slate-500 font-medium">Happy Clients</p>
              </div>
            </motion.div>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href={aboutMe.resumeUrl}
                  className="inline-flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3.5 px-6 sm:py-4 sm:px-8 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-slate-900/10 dark:shadow-white/5"
                >
                  <FileText className="w-5 h-5" /> Download CV
                </a>
                <a
                  href="https://topmate.io/pradyuman_sharma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 glass-card py-3.5 px-6 sm:py-4 sm:px-8 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 border-brand-primary/20 hover:border-brand-primary/50"
                >
                  Book a 1:1 Call <ExternalLink className="w-4 h-4" />
                </a>
              </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
