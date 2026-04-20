// src/components/ProjectCard.tsx

import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Project } from '../types';
import React from 'react';

interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
}

const ProjectCard = ({ project, onViewDetails }: ProjectCardProps) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group relative flex flex-col h-full overflow-hidden rounded-[2.5rem] glass-card border-white/10"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="absolute top-4 right-4 flex gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-2xl bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-2xl bg-brand-primary text-white hover:bg-brand-primary/90 transition-colors shadow-lg shadow-brand-primary/20"
            >
              <ArrowUpRight className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>

      <div className="p-6 md:p-8 flex flex-col flex-1">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.techStack.slice(0, 3).map((tech, index) => (
            <span
              key={index}
              className="text-[10px] uppercase tracking-[0.1em] font-bold px-3 py-1 bg-brand-primary/10 text-brand-primary rounded-full"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="text-[10px] uppercase tracking-[0.1em] font-bold px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-full">
              +{project.techStack.length - 3}
            </span>
          )}
        </div>
        
        <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-brand-primary transition-colors line-clamp-1">
          {project.title}
        </h3>
        
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
          {project.description}
        </p>

        <div className="mt-auto pt-6 border-t border-slate-200 dark:border-white/5 flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400">
            {project.category}
          </span>
            <motion.button 
              whileHover={{ x: 5 }}
              onClick={() => onViewDetails(project)}
              className="text-brand-primary font-bold text-sm flex items-center gap-1"
            >
              View Details <ArrowUpRight className="w-4 h-4" />
            </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
