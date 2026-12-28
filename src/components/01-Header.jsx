import { useEffect, useLayoutEffect, useRef, useState } from 'react';

function Header({ language, onLanguageChange, theme, activeSection, onThemeChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef(null);
  const previous = useRef(activeSection);
  const navLinksRef = useRef(null);
  const navIndicatorRef = useRef(null);
  const isSpanish = language === 'es';
  const isDark = theme === 'dark';
  const navItems = [
    { section: 'hero', label: isSpanish ? 'Inicio' : 'Home' },
    { section: 'projects', label: isSpanish ? 'Proyectos' : 'Projects' },
    { section: 'about', label: isSpanish ? 'Sobre mí' : 'About' },
    { section: 'education', label: isSpanish ? 'Educación' : 'Education' },
    { section: 'skills', label: isSpanish ? 'Habilidades' : 'Skills' },
    { section: 'contact', label: isSpanish ? 'Hablemos' : "Let's talk" },
  ];

  const closeMenu = () => setMenuOpen(false);

  useLayoutEffect(() => {
    const nav = navLinksRef.current;
    const glass = navIndicatorRef.current;
    const link = nav.querySelector('[aria-current]');
    const position = () => {
      if (!nav.getClientRects().length) return;
      glass.style.transform = `translate3d(${link.offsetLeft}px, ${link.offsetTop}px, 0)`;
      glass.style.width = `${link.offsetWidth}px`;
      glass.style.height = `${link.offsetHeight}px`;
    };

    const changed = activeSection !== previous.current;
    glass.style.transition = changed ? '' : 'none';
    position();
    if (changed && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && nav.getClientRects().length) {
      glass.firstElementChild.animate?.([
        { transform: 'translateX(-100%)' },
        { transform: 'translateX(100%)' },
      ], { duration: 480, easing: 'ease-out' });
    }
    previous.current = activeSection;

    // Font loading or translation can move a link without resizing the nav.
    const observer = window.ResizeObserver && new ResizeObserver(position);
    observer?.observe(nav);
    nav.querySelectorAll('a').forEach((item) => observer?.observe(item));
    window.addEventListener('resize', position);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', position);
    };
  }, [activeSection, isSpanish, menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu();
        toggle.current.focus();
      }
    };

    const handleOutsidePress = (event) => {
      if (!toggle.current.closest('header').contains(event.target)) closeMenu();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handleOutsidePress);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handleOutsidePress);
    };
  }, [menuOpen]);

  return (
    <header
      className="header"
      onBlur={({ currentTarget, relatedTarget }) => {
        if (!currentTarget.contains(relatedTarget)) closeMenu();
      }}
    >
      <nav className="nav">
        <div className="nav-brand">
          <a
            href="#hero"
            className={`nav-logo ${activeSection === 'hero' ? 'is-active' : ''}`}
            onClick={closeMenu}
          >
            <img
              src={isDark ? '/nancore-wordmark-dark.png' : '/nancore-wordmark-light.png'}
              width="1680" height="208" alt="NANCORE"
            />
          </a>
        </div>

        <button
          ref={toggle}
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={isSpanish ? 'Menú de navegación' : 'Navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span />
          <span />
          <span />
        </button>

        <div
          id="primary-navigation"
          ref={navLinksRef}
          className={`nav-links ${menuOpen ? 'open' : ''}`}
        >
          <span className="nav-indicator" ref={navIndicatorRef} aria-hidden="true"><span /></span>
          {navItems.map(({ section, label }) => {
            const isActive = activeSection === section;
            return (
              <a
                key={section}
                href={`#${section}`}
                data-section={section}
                className={`${section === 'contact' ? 'nav-contact' : ''} ${isActive ? 'is-active' : ''}`.trim()}
                aria-current={isActive ? 'location' : undefined}
                onClick={closeMenu}
              >
                {label}
                {section === 'contact' && (
                  <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13" /></svg>
                )}
              </a>
            );
          })}
        </div>

        <div className="nav-utilities">
          <LanguageToggle
            isSpanish={isSpanish}
            onLanguageChange={onLanguageChange}
          />
          <ThemeToggle
            isSpanish={isSpanish}
            isDark={isDark}
            onThemeChange={onThemeChange}
          />
        </div>
      </nav>
    </header>
  );
}

function LanguageToggle({ isSpanish, onLanguageChange }) {
  return (
    <button
      className="language-toggle"
      type="button"
      onClick={() => onLanguageChange(isSpanish ? 'en' : 'es')}
      aria-label={isSpanish ? 'Switch language to English' : 'Cambiar idioma a español'}
      title={isSpanish ? 'Switch language to English' : 'Cambiar idioma a español'}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" />
        <ellipse cx="12" cy="12" rx="4" ry="9.5" />
        <path d="M3 12h18" />
      </svg>
      {isSpanish ? 'EN' : 'ES'}
    </button>
  );
}

function ThemeToggle({ isSpanish, isDark, onThemeChange }) {
  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={onThemeChange}
      aria-label={
        isDark
          ? (isSpanish ? 'Cambiar a modo claro' : 'Switch to light mode')
          : (isSpanish ? 'Cambiar a modo oscuro' : 'Switch to dark mode')
      }
      title={
        isDark
          ? (isSpanish ? 'Cambiar a modo claro' : 'Switch to light mode')
          : (isSpanish ? 'Cambiar a modo oscuro' : 'Switch to dark mode')
      }
      aria-pressed={isDark}
    >
      {isDark ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.9 13A8.5 8.5 0 0 1 11 3.1 8.5 8.5 0 1 0 20.9 13Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      )}
    </button>
  );
}

export default Header;
