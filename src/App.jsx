
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import useSectionNavigation from './hooks/useSectionNavigation';
import Header from './components/01-Header';
import Hero from './components/02-Hero';
import About from './components/03-About';
import Education from './components/05-Education';
import Skills from './components/06-Skills';
import Projects from './components/07-Projects';
import Contact from './components/08-Contact';

import './App.css';
import './components/header.css';
import './components/hero/hero.css';

function App() {
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('dark');
  const { activeSection, onAnchorClick } = useSectionNavigation();
  const alignedSection = useRef(null);

  function changeLanguage(next) {
    // Translation can change the height of preceding sections. Only realign
    // an exact anchor, leaving a reader partway through a section in place.
    const section = document.getElementById(activeSection);
    const top = document.querySelector('.header').getBoundingClientRect().bottom;
    if (Math.abs(section.getBoundingClientRect().top - top) <= 1) {
      alignedSection.current = section;
    }
    setLanguage(next);
  }

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    alignedSection.current?.scrollIntoView({ behavior: 'instant' });
    alignedSection.current = null;
  }, [language]);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#131615' : '#E3E5E6');
  }, [theme]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const sections = document.querySelectorAll('main .section, .footer');
    if (!('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '60px 0px' },
    );

    sections.forEach((section) => {
      section.classList.add('reveal-on-scroll');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app" onClick={onAnchorClick}>
      <Header
        language={language}
        onLanguageChange={changeLanguage}
        theme={theme}
        activeSection={activeSection}
        onThemeChange={() =>
          setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
        }
      />

      <main>
        <Hero language={language} />
        <Projects language={language} />
        <About language={language} />
        <Education language={language} />
        <Skills language={language} />
        <Contact language={language} />
      </main>

      <footer className="footer">
        <span>© 2026 Fernando Sánchez Moraga</span>

        <span>
          NANCORE · {language === 'es' ? 'Diseñado y creado con React' : 'Designed & built with React'}
        </span>

        <a href="#hero">
          {language === 'es' ? 'Volver arriba' : 'Back to top'} ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
