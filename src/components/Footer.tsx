// src/components/Footer.tsx

import { socialLinks } from '../constants/data';
import { 
  Linkedin, 
  Github, 
  Instagram, 
  Twitter,
  ArrowUp,
  Heart,
  Code
} from 'lucide-react';
import { motion } from 'framer-motion';
import React from 'react';

const Footer = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'linkedin': return <Linkedin className="w-5 h-5" />;
      case 'github': return <Github className="w-5 h-5" />;
      case 'instagram': return <Instagram className="w-5 h-5" />;
      case 'twitter': return <Twitter className="w-5 h-5" />;
      default: return null;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950 text-white pt-24 pb-12 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 text-2xl font-bold mb-6">
              <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center text-white">
                <Code className="w-6 h-6" />
              </div>
              <span className="font-display">Pradyuman</span>
            </div>
            <p className="text-slate-400 max-w-sm text-lg leading-relaxed mb-8">
              Transforming complex problems into elegant digital solutions. Let's create something extraordinary together.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.1 }}
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-primary hover:border-brand-primary transition-all duration-300"
                >
                  {getIcon(link.icon)}
                </motion.a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Projects', 'Experience', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-slate-400 hover:text-brand-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center gap-2">
                <span className="text-brand-primary">Email:</span>
                pradyumansharma104@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <span className="text-brand-primary">Phone:</span>
                +91 9137021319
              </li>
              <li className="flex items-center gap-2">
                <span className="text-brand-primary">Location:</span>
                Mumbai, India
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Pradyuman Sharma. All rights reserved.
          </p>
          
          <div className="flex items-center gap-2 text-sm text-slate-500">
            Made with <Heart className="w-4 h-4 text-brand-accent fill-brand-accent" /> by <span className="text-white font-bold">Pradyuman</span>
          </div>

          <button
            onClick={scrollToTop}
            className="group p-4 rounded-2xl bg-brand-primary hover:bg-brand-primary/90 transition-all shadow-lg shadow-brand-primary/20"
          >
            <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
