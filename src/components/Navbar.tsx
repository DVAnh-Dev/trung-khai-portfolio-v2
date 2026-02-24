import React, { useState, useEffect } from 'react';
import { useLanguage, useTheme } from '../hooks/useContexts';
import { Menu, X, Globe, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const { t, language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.services, href: '#services' },
    { name: t.nav.skills, href: '#skills' },
    { name: t.nav.projects, href: '#projects' },
    { name: t.nav.experience, href: '#experience' },
    { name: t.nav.workflow, href: '#workflow' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/90 dark:bg-[#0A0A0A]/90 backdrop-blur-md border-b border-black/5 dark:border-white/5' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="text-2xl font-bold text-[#111111] dark:text-[#DEDEDE] tracking-tighter transition-colors">
          TK<span className="text-[#1736F5]">.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#666666] dark:text-[#808080] hover:text-[#1736F5] dark:hover:text-[#1736F5] transition-colors"
            >
              {link.name}
            </a>
          ))}
          
          <div className="flex items-center gap-3 pl-4 border-l border-black/10 dark:border-white/10">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-sm font-medium text-[#111111] dark:text-[#DEDEDE] border border-[#1736F5]/30 px-3 py-1.5 rounded-full hover:bg-[#1736F5]/10 transition-colors"
            >
              <Globe size={16} />
              {language.toUpperCase()}
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-[#111111] dark:text-[#DEDEDE] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="text-[#111111] dark:text-[#DEDEDE]"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button
            onClick={toggleLanguage}
            className="text-[#111111] dark:text-[#DEDEDE] font-medium text-sm"
          >
            {language.toUpperCase()}
          </button>
          
          <button onClick={() => setIsOpen(!isOpen)} className="text-[#111111] dark:text-[#DEDEDE]">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-[#0A0A0A] border-b border-black/10 dark:border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-[#111111] dark:text-[#DEDEDE] hover:text-[#1736F5]"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
