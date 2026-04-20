// src/components/SocialLinks.tsx

import { socialLinks } from '../constants/data';
import { 
  Linkedin, 
  Github, 
  Instagram, 
  Twitter,
} from 'lucide-react';
import React from 'react';
import { motion } from 'framer-motion';

const SocialLinks = () => {
  const getIcon = (icon: string) => {
    switch (icon) {
      case 'linkedin': return <Linkedin className="w-5 h-5" />;
      case 'github': return <Github className="w-5 h-5" />;
      case 'instagram': return <Instagram className="w-5 h-5" />;
      case 'twitter': return <Twitter className="w-5 h-5" />;
      default: return null;
    }
  };

  return (
    <div className="fixed left-6 bottom-0 z-50 hidden lg:flex flex-col items-center gap-6">
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="flex flex-col gap-4"
      >
        {socialLinks.map((link) => (
          <motion.a
            key={link.platform}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 5, color: '#6366f1' }}
            className="text-slate-500 hover:text-brand-primary transition-all duration-300 p-2"
          >
            {getIcon(link.icon)}
          </motion.a>
        ))}
      </motion.div>
      <motion.div 
        initial={{ height: 0 }}
        animate={{ height: 100 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="w-px bg-gradient-to-t from-brand-primary to-transparent"
      ></motion.div>
    </div>
  );
};

export default SocialLinks;
