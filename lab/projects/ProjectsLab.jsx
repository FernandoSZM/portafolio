import { useLayoutEffect, useState } from 'react';
import Header from '../../src/components/01-Header';
import Hero from '../../src/components/02-Hero';
import About from '../../src/components/03-About';
import Education from '../../src/components/05-Education';
import Skills from '../../src/components/06-Skills';
import Contact from '../../src/components/08-Contact';
import useSectionNavigation from '../../src/hooks/useSectionNavigation';
import FeaturedProjects from '../../src/components/07-Projects';

export default function ProjectsLab() {
  const [language, setLanguage] = useState('es');
  const [theme, setTheme] = useState('dark');
  const { activeSection, onAnchorClick } = useSectionNavigation();

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dataset.theme = root.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--bg').trim();
  }, [language, theme]);

  return (
    <div className="app" onClick={onAnchorClick}>
      <Header language={language} onLanguageChange={setLanguage} activeSection={activeSection}
        theme={theme} onThemeChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main>
        <Hero language={language} />
        <FeaturedProjects language={language} />
        <About language={language} />
        <Education language={language} />
        <Skills language={language} />
        <Contact language={language} />
      </main>
      <footer className="footer">
        <span>© 2026 Fernando Sánchez Moraga</span>
        <a href="#hero">{language === 'es' ? 'Volver arriba' : 'Back to top'} ↑</a>
      </footer>
    </div>
  );
}
