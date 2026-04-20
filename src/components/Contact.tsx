// src/components/Contact.tsx

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

interface ContactProps {
  animationKey: number;
}

  const Contact = ({ animationKey }: ContactProps) => {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          key={animationKey}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-3 md:mb-4"
          >
            Connection
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mb-4 md:mb-6"
          >
            Let's Build Something Great
          </motion.h3>
          <p className="text-slate-500 max-w-2xl mx-auto text-base md:text-lg">
            Have a project in mind or just want to say hi? Feel free to reach out. I'm always open to new opportunities and collaborations.
          </p>
        </motion.div>

          <div className="flex justify-center max-w-2xl mx-auto">
            {/* Contact Info */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4 md:space-y-6 w-full"
            >
              <ContactInfoCard 
                icon={<Mail className="w-5 h-5 md:w-6 md:h-6" />} 
                label="Email" 
                value="pradyumansharma104@gmail.com" 
                link="mailto:pradyumansharma104@gmail.com"
              />
              <ContactInfoCard 
                icon={<Phone className="w-5 h-5 md:w-6 md:h-6" />} 
                label="Phone" 
                value="+91 9137021319" 
                link="tel:+919137021319"
              />
              <ContactInfoCard 
                icon={<MapPin className="w-5 h-5 md:w-6 md:h-6" />} 
                label="Location" 
                value="Mumbai, India" 
              />
            </motion.div>
          </div>
      </div>
    </section>
  );
};

const ContactInfoCard = ({ icon, label, value, link }: any) => (
  <motion.div 
    whileHover={{ x: 10 }}
    className="flex items-center gap-4 md:gap-6 group"
  >
    <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-300 shadow-inner shrink-0">
      {icon}
    </div>
    <div className="min-w-0">
      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-0.5 md:mb-1">{label}</p>
      {link ? (
        <a href={link} className="text-sm md:text-lg font-bold hover:text-brand-primary transition-colors flex items-center gap-2 truncate">
          {value} <ExternalLink className="w-3 h-3 md:w-4 md:h-4 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
        </a>
      ) : (
        <p className="text-sm md:text-lg font-bold truncate">{value}</p>
      )}
    </div>
  </motion.div>
);

export default Contact;
