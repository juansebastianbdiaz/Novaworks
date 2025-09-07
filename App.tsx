// Fix: Provide full implementation for the main App component.
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { ProblemSolution } from './components/ProblemSolution.tsx';
import { Services } from './components/Services.tsx';
import { Industries } from './components/Industries.tsx';
import { Pricing } from './components/Pricing.tsx';
import { Process } from './components/Process.tsx';
import { CaseStudies } from './components/CaseStudies.tsx';
import { Testimonials } from './components/Testimonials.tsx';
import { Faq } from './components/Faq.tsx';
import { Contact } from './components/Contact.tsx';
import { Footer } from './components/Footer.tsx';
import { Chatbot } from './components/Chatbot.tsx';
import { JsonLd } from './components/JsonLd.tsx';
import { useTheme } from './hooks/useTheme.ts';
import { Language } from './types.ts';
import { COPY } from './constants/copy.ts';

function App() {
  const [lang, setLang] = useState<Language>('en');
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const savedLang = localStorage.getItem('novaworks-lang') as Language | null;
    if (savedLang) {
      setLang(savedLang);
    }
  }, []);
  
  const handleSetLang = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem('novaworks-lang', newLang);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = COPY[lang].meta.title;
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', COPY[lang].meta.description);
    }
  }, [lang]);

  const handleSmoothScroll = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (href && href.startsWith('#')) {
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const headerOffset = 64; // height of sticky header
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  }, []);

  return (
    <div className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans">
      <JsonLd lang={lang} />
      <Header lang={lang} setLang={handleSetLang} handleSmoothScroll={handleSmoothScroll} theme={theme} setTheme={setTheme} />
      <main>
        <Hero lang={lang} handleSmoothScroll={handleSmoothScroll} />
        <ProblemSolution lang={lang} />
        <Services lang={lang} />
        <Industries lang={lang} />
        <Pricing lang={lang} />
        <Process lang={lang} />
        <CaseStudies lang={lang} />
        <Testimonials lang={lang} />
        <Faq lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} handleSmoothScroll={handleSmoothScroll} />
      <Chatbot lang={lang} />
    </div>
  );
}

export default App;
