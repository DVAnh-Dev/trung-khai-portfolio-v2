import React from 'react';
import { useLanguage } from '../hooks/useContexts';
import { motion } from 'motion/react';

const Experience = () => {
  const { t } = useLanguage();

  const experiences = [
    {
      year: "2023 - Present",
      role: "Freelance AI Automation Consultant",
      company: "Self-employed",
      desc: "Helping agencies and SMEs integrate AI into their workflows to reduce costs and improve efficiency."
    },
    {
      year: "2021 - 2023",
      role: "Senior Marketing Manager",
      company: "TechCorp Vietnam",
      desc: "Led a team of 10 marketers, managing a $50k/month ad budget and implementing HubSpot automation."
    },
    {
      year: "2019 - 2021",
      role: "Content Strategist",
      company: "Creative Agency",
      desc: "Developed content strategies for major FMCG brands, focusing on social media growth and engagement."
    }
  ];

  return (
    <section id="experience" className="py-24 bg-white dark:bg-[#0A0A0A] transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#111111] dark:text-[#DEDEDE] mb-4 transition-colors">{t.experience.title}</h2>
          <div className="h-1 w-20 bg-[#1736F5] mx-auto"></div>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-black/10 dark:bg-white/10 transform md:-translate-x-1/2 ml-4 md:ml-0 transition-colors"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 w-3 h-3 bg-[#1736F5] rounded-full mt-6 transform md:-translate-x-1/2 ml-[13px] md:ml-0 border-2 border-white dark:border-[#0A0A0A] z-10 transition-colors"></div>

                {/* Content */}
                <div className="ml-12 md:ml-0 md:w-1/2 p-6 bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 rounded-xl hover:border-[#1736F5]/30 dark:hover:border-[#1736F5]/30 transition-colors">
                  <span className="text-[#1736F5] text-sm font-mono font-bold mb-2 block">
                    {exp.year}
                  </span>
                  <h3 className="text-xl font-bold text-[#111111] dark:text-[#DEDEDE] mb-1 transition-colors">{exp.role}</h3>
                  <h4 className="text-[#666666] dark:text-[#808080] text-sm mb-4 transition-colors">{exp.company}</h4>
                  <p className="text-[#111111]/70 dark:text-[#DEDEDE]/70 text-sm leading-relaxed transition-colors">
                    {exp.desc}
                  </p>
                </div>

                {/* Empty space for the other side */}
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
