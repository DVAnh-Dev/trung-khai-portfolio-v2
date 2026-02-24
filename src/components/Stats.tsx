import React from 'react';
import { useLanguage } from '../hooks/useContexts';
import { motion } from 'motion/react';

const Stats = () => {
  const { t } = useLanguage();

  return (
    <section className="py-12 bg-[#F3F4F6] dark:bg-[#111111] border-y border-black/5 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0">
          {t.stats.map((stat: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`flex flex-col items-center justify-center text-center ${
                index !== t.stats.length - 1 ? 'md:border-r border-black/10 dark:border-white/10' : ''
              }`}
            >
              <span className="text-4xl md:text-5xl font-bold text-[#111111] dark:text-[#DEDEDE] mb-2 font-mono">
                {stat.value}
              </span>
              <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-[#666666] dark:text-[#808080]">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
