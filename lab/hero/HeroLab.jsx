import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Orbit from './Orbit';
import TypingLine from './TypingLine';
import Projects from '../../src/components/07-Projects';
import About from '../../src/components/03-About';
import Education from '../../src/components/05-Education';
import Skills from '../../src/components/06-Skills';
import Contact from '../../src/components/08-Contact';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Keep anchor previews inside the lab, in the language picked for the hero.
const sections = {
  '#projects': Projects,
  '#about': About,
  '#education': Education,
  '#skills': Skills,
  '#contact': Contact,
};

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 19 19 5M6 5h13v13" />
    </svg>
  );
}

function Header({ es, changeLanguage, active }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const navigation = useRef(null);
  const indicator = useRef(null);
  const previous = useRef(active);
  const links = [
    ['#hero', es ? 'Inicio' : 'Home'],
    ['#projects', es ? 'Proyectos' : 'Projects'],
    ['#about', es ? 'Sobre mí' : 'About'],
    ['#education', es ? 'Educación' : 'Education'],
    ['#skills', es ? 'Habilidades' : 'Skills'],
    ['#contact', es ? 'Hablemos' : "Let's talk"],
  ];

  useLayoutEffect(() => {
    const nav = navigation.current;
    const glass = indicator.current;
    const link = nav.querySelector('[aria-current]');
    const position = () => {
      if (!nav.getClientRects().length) return;
      glass.style.transform = `translate3d(${link.offsetLeft}px, ${link.offsetTop}px, 0)`;
      glass.style.width = `${link.offsetWidth}px`;
      glass.style.height = `${link.offsetHeight}px`;
    };

    const changed = active !== previous.current;
    glass.style.transition = changed ? '' : 'none';
    position();
    if (changed && !reducedMotion.matches && nav.getClientRects().length) {
      glass.firstElementChild.animate?.([
        { transform: 'translateX(-100%)' },
        { transform: 'translateX(100%)' },
      ], { duration: 480, easing: 'ease-out' });
    }
    previous.current = active;

    // Font loading or translation can move a link without resizing the nav.
    const observer = window.ResizeObserver && new ResizeObserver(position);
    observer?.observe(nav);
    nav.querySelectorAll('a').forEach((item) => observer?.observe(item));
    window.addEventListener('resize', position);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', position);
    };
  }, [active, es, open]);

  return (
    <header
      onBlur={({ currentTarget, relatedTarget }) => {
        if (!currentTarget.contains(relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          toggle.current.focus();
        }
      }}
    >
      <a href="#hero" className="brand" onClick={() => setOpen(false)}>
        <img src="/nancore-wordmark-dark.png" width="1680" height="208" alt="NANCORE" />
      </a>
      <button className="language" onClick={changeLanguage}
        aria-label={es ? 'Switch to English' : 'Cambiar a español'}>
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9.5" />
          <ellipse cx="12" cy="12" rx="4" ry="9.5" />
          <path d="M3 12h18" />
        </svg>
        {es ? 'EN' : 'ES'}
      </button>
      <button className="menu" ref={toggle} aria-controls="navigation" aria-expanded={open}
        aria-label={es ? 'Menú de navegación' : 'Navigation menu'} onClick={() => setOpen(!open)}>
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d={open ? 'M5 5l14 14M5 19 19 5' : 'M2 8h20M2 16h20'} />
        </svg>
      </button>
      <nav id="navigation" ref={navigation} className={open ? 'open' : ''}>
        <span ref={indicator} className="glass" aria-hidden="true"><span /></span>
        {links.map(([url, text]) => (
          <a key={url} href={url} onClick={() => setOpen(false)}
            className={url === '#contact' ? 'talk' : undefined}
            aria-current={url === active ? 'page' : undefined}>
            {text}{url === '#contact' && <Arrow />}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default function HeroLab() {
  const [es, setEs] = useState(true);
  const [hash, setHash] = useState(window.location.hash);
  const Section = sections[hash];
  const content = useRef(null);

  useEffect(() => {
    document.documentElement.lang = es ? 'es' : 'en';
  }, [es]);

  useEffect(() => {
    function navigate() {
      setHash(window.location.hash);
      content.current.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  return (
    <>
      <Header es={es} changeLanguage={() => setEs(!es)} active={Section ? hash : '#hero'} />
      <main ref={content} tabIndex={-1}>
        {Section ? <Section language={es ? 'es' : 'en'} /> : <Hero es={es} />}
      </main>
      <footer>
        <span>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          Alajuela, Costa Rica
        </span>
        <a href="https://github.com/FernandoSZM" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
        <a href="https://www.linkedin.com/in/fernandofsm/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
      </footer>
    </>
  );
}

function Hero({ es }) {
  const [reduce, setReduce] = useState(reducedMotion.matches);
  const [paused, setPaused] = useState(reducedMotion.matches);

  useEffect(() => {
    function onChange({ matches }) {
      setReduce(matches);
      if (matches) setPaused(true);
    }
    reducedMotion.addEventListener('change', onChange);
    return () => reducedMotion.removeEventListener('change', onChange);
  }, []);

  return (
    <div id="hero">
      <div className="identity">
        <p className="areas">
          {es ? 'Software, datos y soluciones digitales.' : 'Software, data and digital solutions.'}
        </p>
        <h1>Fernando <span>Sánchez Moraga</span></h1>
        <TypingLine key={es ? 'es' : 'en'} es={es} paused={paused} reduce={reduce} />
        <p className="statement">
          {es ? 'Transformar la complejidad en claridad.' : 'Turning complexity into clarity.'}
        </p>
      </div>
      <div className="actions">
        <a className="primary" href="#projects">
          {es ? 'Explorar proyectos' : 'Explore projects'}
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12h18m-8-8 8 8-8 8" /></svg>
        </a>
        <a href="#contact">{es ? 'Contactar' : 'Contact'} <Arrow /></a>
      </div>
      <div className="stage">
        <Orbit es={es} paused={paused} onToggle={() => setPaused(!paused)} />
      </div>
    </div>
  );
}
