import { useEffect, useRef, useState } from 'react';
import Orbit from './hero/Orbit';
import TypingLine from './hero/TypingLine';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 19 19 5M6 5h13v13" />
    </svg>
  );
}

export default function Hero({ language }) {
  const es = language === 'es';
  const stage = useRef(null);
  const [visible, setVisible] = useState(true);
  const [reduce, setReduce] = useState(reducedMotion.matches);
  const [paused, setPaused] = useState(false);
  const stopped = paused || reduce;

  useEffect(() => {
    let inView = true;
    const sync = () => setVisible(inView && !document.hidden);
    const onChange = ({ matches }) => setReduce(matches);
    const observer = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer?.observe(stage.current);
    sync();
    document.addEventListener('visibilitychange', sync);
    reducedMotion.addEventListener('change', onChange);
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reducedMotion.removeEventListener('change', onChange);
    };
  }, []);

  return (
    <section id="hero" className="hero">
      <div className="hero-inner">
        <div className="identity">
          <p className="areas">
            {es ? 'Software, datos y soluciones digitales.' : 'Software, data and digital solutions.'}
          </p>
          <h1>Fernando <span>Sánchez Moraga</span></h1>
          <TypingLine key={language} es={es} paused={stopped} visible={visible} />
          <p className="statement">
            {es ? 'Transformar la complejidad en claridad.' : 'Turning complexity into clarity.'}
          </p>
        </div>
        <div className="actions">
          <a className="primary hero-project-link" href="#projects">
            {es ? 'Explorar proyectos' : 'Explore projects'}
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12h18m-8-8 8 8-8 8" /></svg>
          </a>
          <a className="hero-contact-link" href="#contact">{es ? 'Contactar' : 'Contact'} <Arrow /></a>
        </div>
        <div className="stage" ref={stage}>
          <Orbit es={es} paused={stopped} visible={visible} onToggle={reduce ? null : () => setPaused(!paused)} />
        </div>
      </div>
      <div className="hero-meta">
        <span>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          Alajuela, Costa Rica
        </span>
        <a href="https://github.com/FernandoSZM" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
        <a href="https://www.linkedin.com/in/fernandofsm/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
      </div>
    </section>
  );
}
