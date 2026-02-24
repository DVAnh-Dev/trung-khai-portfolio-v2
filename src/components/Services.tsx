import React from 'react';
import { useLanguage } from '../hooks/useContexts';
import { motion } from 'motion/react';
import { Megaphone, Bot, ArrowUpRight } from 'lucide-react';

const Services = () => {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 bg-white dark:bg-[#0A0A0A] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#111111] dark:text-[#DEDEDE] mb-4 transition-colors">{t.services.title}</h2>
          <div className="h-1 w-20 bg-[#1736F5]"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Marketing Pillar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group relative p-8 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 hover:border-[#1736F5]/50 dark:hover:border-[#1736F5]/50 transition-colors overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Megaphone size={120} className="text-[#111111] dark:text-[#DEDEDE]" />
            </div>
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-lg bg-[#1736F5]/10 flex items-center justify-center text-[#1736F5] mb-6">
                <Megaphone size={24} />
              </div>
              <h3 className="text-2xl font-bold text-[#111111] dark:text-[#DEDEDE] mb-3 transition-colors">{t.services.marketing_title}</h3>
              <p className="text-[#666666] dark:text-[#808080] mb-8 h-12 transition-colors">{t.services.marketing_desc}</p>
              
              <ul className="space-y-3">
                {t.services.marketing_items.map((item: string, index: number) => (
                  <li key={index} className="flex items-center gap-3 text-[#111111]/80 dark:text-[#DEDEDE]/80 transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1736F5]"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* AI Pillar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group relative p-8 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 hover:border-[#FFC709]/50 dark:hover:border-[#FFC709]/50 transition-colors overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Bot size={120} className="text-[#111111] dark:text-[#DEDEDE]" />
            </div>
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-lg bg-[#FFC709]/10 flex items-center justify-center text-[#FFC709] mb-6">
                <Bot size={24} />
              </div>
              <h3 className="text-2xl font-bold text-[#111111] dark:text-[#DEDEDE] mb-3 transition-colors">{t.services.ai_title}</h3>
              <p className="text-[#666666] dark:text-[#808080] mb-8 h-12 transition-colors">{t.services.ai_desc}</p>
              
              <ul className="space-y-3">
                {t.services.ai_items.map((item: string, index: number) => (
                  <li key={index} className="flex items-center gap-3 text-[#111111]/80 dark:text-[#DEDEDE]/80 transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFC709]"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;
