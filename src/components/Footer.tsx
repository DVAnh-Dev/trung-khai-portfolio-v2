import React from 'react';
import { useLanguage } from '../hooks/useContexts';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="py-12 bg-white dark:bg-[#0A0A0A] border-t border-black/5 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start">
          <span className="text-xl font-bold text-[#111111] dark:text-[#DEDEDE] tracking-tighter mb-2 transition-colors">
            TK<span className="text-[#1736F5]">.</span>
          </span>
          <p className="text-[#666666] dark:text-[#808080] text-sm transition-colors">
            {t.footer.copyright}
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="text-[#666666] dark:text-[#808080] hover:text-[#111111] dark:hover:text-[#DEDEDE] transition-colors">LinkedIn</a>
          <a href="#" className="text-[#666666] dark:text-[#808080] hover:text-[#111111] dark:hover:text-[#DEDEDE] transition-colors">Twitter</a>
          <a href="#" className="text-[#666666] dark:text-[#808080] hover:text-[#111111] dark:hover:text-[#DEDEDE] transition-colors">Email</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
