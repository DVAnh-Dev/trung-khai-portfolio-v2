import React from 'react';
import { useLanguage } from '../hooks/useContexts';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-white dark:bg-[#0A0A0A] transition-colors duration-300">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#1736F5] opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start max-w-3xl order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-[#1736F5]/10 border border-[#1736F5]/20 text-[#1736F5] text-xs font-semibold tracking-wider mb-6">
                AVAILABLE FOR HIRE
              </span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#111111] dark:text-[#DEDEDE] tracking-tight leading-[1.1] mb-6 transition-colors"
            >
              {t.hero.name}
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-[#666666] dark:text-[#808080] font-light mb-10 max-w-2xl transition-colors"
            >
              {t.hero.role}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#contact"
                className="px-8 py-4 bg-[#FFC709] text-black font-bold rounded-lg hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 group"
              >
                {t.hero.cta_primary}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#projects"
                className="px-8 py-4 bg-transparent border border-black/10 dark:border-white/10 text-[#111111] dark:text-[#DEDEDE] font-medium rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-center"
              >
                {t.hero.cta_secondary}
              </a>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-white dark:border-[#111111] shadow-2xl">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0Z0cYWv38EvpgT_uPuC4RVeyKBCEaFN-6KMV9Imf_IWifYTTXMGAJBfNzcSmcbo0zsOnFRPfeA499eOISjhWilUiOjWqLOFG4zjaSUi0Pz7qSIU6RzVEoYOcPV2kmaYoN-xXSKB1eQ6-EclRLhTs0wuWPnguAIAXzk6ifZzGTGEFHnMUlLADS82Xd2p3nlodbOQKUaPJfU2Xgj2KNhwweEOpLEEDAPLICeKgMX0V27URUeYp7_Swewjz3hYHlB3ksIGkXQllsZwQ" 
                alt="Trung Khải" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1736F5]/20 to-transparent mix-blend-overlay"></div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-[#808080] to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
