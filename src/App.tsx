import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider, ThemeProvider, useLanguage } from './hooks/useContexts';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Workflow from './components/Workflow';
import Footer from './components/Footer';
import ProjectDetail from './components/ProjectDetail';

const Home = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white dark:bg-[#0A0A0A] text-[#111111] dark:text-[#DEDEDE] min-h-screen selection:bg-[#1736F5] selection:text-white transition-colors duration-300">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Skills />
        <Projects />
        <Experience />
        <Workflow />
      </main>
      <section id="contact" className="py-24 bg-white dark:bg-[#0A0A0A] border-t border-black/5 dark:border-white/5 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[#111111] dark:text-[#DEDEDE] mb-6">
            {t.contact_cta.title}
          </h2>
          <p className="text-[#666666] dark:text-[#808080] text-lg mb-10 max-w-2xl mx-auto">
            {t.contact_cta.desc}
          </p>
          <a
            href="mailto:hello@trungkhai.com"
            className="inline-block px-10 py-5 bg-[#FFC709] text-black font-bold text-lg rounded-lg hover:bg-yellow-400 transition-colors"
          >
            {t.contact_cta.button}
          </a>
        </div>
      </section>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
          </Routes>
        </Router>
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;
