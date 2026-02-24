import React from 'react';
import { useLanguage } from '../hooks/useContexts';
import { motion } from 'motion/react';

const Skills = () => {
  const { t } = useLanguage();

  const skills = [
    "OpenAI API", "Make.com", "n8n", "Python", "Zapier",
    "Google Analytics 4", "Facebook Ads", "SEO", "Content Strategy",
    "React", "Tailwind CSS", "Node.js", "Airtable"
  ];

  return (
    <section id="skills" className="py-12 border-y border-black/5 dark:border-white/5 bg-white dark:bg-[#0A0A0A] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
          <h3 className="text-xl font-bold text-[#111111] dark:text-[#DEDEDE] whitespace-nowrap min-w-[200px] transition-colors">
            {t.skills.title}
          </h3>
          
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-4 py-2 rounded-full bg-black/[0.03] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 text-[#666666] dark:text-[#808080] text-sm hover:text-[#1736F5] dark:hover:text-[#1736F5] hover:border-[#1736F5]/50 dark:hover:border-[#1736F5]/50 transition-colors cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
