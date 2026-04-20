import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Code2, Rocket, Layout } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal = ({ project, isOpen, onClose }: ProjectModalProps) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-2xl custom-scrollbar"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-brand-primary transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex flex-col lg:flex-row h-full">
              {/* Image Section */}
              <div className="lg:w-1/2 p-6 lg:p-8">
                <div className="relative aspect-video rounded-3xl overflow-hidden group">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-brand-primary text-white font-bold hover:bg-brand-primary/90 transition-all shadow-lg shadow-brand-primary/20"
                  >
                    <ExternalLink className="w-5 h-5" /> Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                  >
                    <Github className="w-5 h-5" /> Source Code
                  </a>
                </div>

                <div className="mt-8">
                  <h4 className="text-sm uppercase tracking-[0.2em] font-bold text-slate-400 mb-4 flex items-center gap-2">
                    <Code2 className="w-4 h-4" /> Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="lg:w-1/2 p-6 lg:p-8 lg:border-l border-slate-200 dark:border-white/5">
                <div className="mb-8">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-primary px-3 py-1 bg-brand-primary/10 rounded-full">
                    {project.category}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold mt-4 text-slate-900 dark:text-white">
                    {project.title}
                  </h2>
                </div>

                <div className="space-y-8">
                  <section>
                    <h4 className="text-sm uppercase tracking-[0.2em] font-bold text-slate-400 mb-3 flex items-center gap-2">
                      <Rocket className="w-4 h-4" /> Overview
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
                      {project.longDescription || project.description}
                    </p>
                  </section>

                  {project.features && (
                    <section>
                      <h4 className="text-sm uppercase tracking-[0.2em] font-bold text-slate-400 mb-4 flex items-center gap-2">
                        <Layout className="w-4 h-4" /> Key Features
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {project.features.map((feature, index) => (
                          <div key={index} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                            <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {project.keyDeliverables && (
                    <section>
                      <h4 className="text-sm uppercase tracking-[0.2em] font-bold text-slate-400 mb-4 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" /> Key Deliverables
                      </h4>
                      <ul className="space-y-3">
                        {project.keyDeliverables.map((deliverable, index) => (
                          <li key={index} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                            <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 shrink-0" />
                            <span>{deliverable}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
