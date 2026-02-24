import React from 'react';
import { useLanguage } from '../hooks/useContexts';
import { motion } from 'motion/react';
import { Search, Compass, Cog, TrendingUp, ArrowRight } from 'lucide-react';

const Workflow = () => {
  const { t } = useLanguage();

  const icons = [Search, Compass, Cog, TrendingUp];

  return (
    <section id="workflow" className="py-24 bg-white dark:bg-[#0A0A0A] border-t border-black/5 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
           <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#111111] dark:text-[#DEDEDE] mb-4 transition-colors">{t.workflow.title}</h2>
            <div className="h-1 w-20 bg-[#FFC709]"></div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.workflow.steps.map((step: any, index: number) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative p-8 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 hover:bg-black/[0.04] dark:hover:bg-white/[0.05] hover:border-[#FFC709]/50 dark:hover:border-[#FFC709]/50 transition-all duration-300 h-full flex flex-col"
              >
                <div className="absolute top-4 right-4 text-6xl font-bold text-black/5 dark:text-white/5 font-mono group-hover:text-[#FFC709]/10 transition-colors select-none">
                  0{index + 1}
                </div>

                <div className="w-12 h-12 rounded-lg bg-[#FFC709]/10 flex items-center justify-center text-[#FFC709] mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={24} />
                </div>
                
                <h3 className="text-xl font-bold text-[#111111] dark:text-[#DEDEDE] mb-3 transition-colors group-hover:text-[#FFC709]">{step.title}</h3>
                <p className="text-[#666666] dark:text-[#808080] text-sm leading-relaxed transition-colors mb-6 flex-grow relative z-10">
                  {step.desc}
                </p>

                <div className="flex items-center text-xs font-bold text-[#111111] dark:text-[#DEDEDE] uppercase tracking-wider opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  Step 0{index + 1} <ArrowRight size={14} className="ml-2" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
