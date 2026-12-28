import { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { projects as archive, projectStatusLabels } from '../../data/projects';
import usePreferences from '../../hooks/usePreferences';
import Plate from './Plate';
import useReadingPosition from './useReadingPosition';

import './gallery.css';

const number = value => String(value).padStart(2, '0');
const wide = window.matchMedia('(min-width: 56.25rem) and (min-height: 32rem)');
const subscribe = callback => {
  wide.addEventListener('change', callback);
  return () => wide.removeEventListener('change', callback);
};
const isWide = () => wide.matches;

function Arrow({ direction = 'out' }) {
  return (
    <svg className={direction} aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 19 19 5M6 5h13v13" />
    </svg>
  );
}

function Bar({ active, language, theme, switchTheme, switchLanguage, openIndex }) {
  const es = language === 'es';
  const dark = theme === 'dark';
  const index = es ? 'Índice' : 'Index';
  return (
    <header className="archive-bar">
      <nav aria-label={es ? 'Navegación del archivo' : 'Archive navigation'}>
        <a href="/#projects" aria-label={es ? 'Volver al portafolio' : 'Back to portfolio'}>
          <Arrow direction="back" />
          <img src={`/nancore-wordmark-${theme}.png`} width="1680" height="208" alt="NANCORE" />
        </a>
        <button className="archive-index" aria-haspopup="dialog" onClick={openIndex}
          aria-label={`${index}, ${archive[active].name}, ${active + 1} ${es ? 'de' : 'of'} ${archive.length}`}>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12" />
          </svg>
          <span>{index}</span>
          <span className="archive-count"><b>{number(active + 1)}</b><span>/</span>{number(archive.length)}</span>
        </button>
        <div className="archive-tools">
          <a href="/#projects"><Arrow direction="back" />{es ? 'Portafolio' : 'Portfolio'}</a>
          <button aria-label={es ? 'Switch to English' : 'Cambiar a español'} onClick={switchLanguage}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9.5" /><ellipse cx="12" cy="12" rx="4" ry="9.5" /><path d="M3 12h18" />
            </svg>
            {es ? 'EN' : 'ES'}
          </button>
          <button onClick={switchTheme} aria-label={dark
            ? (es ? 'Cambiar a modo claro' : 'Switch to light mode')
            : (es ? 'Cambiar a modo oscuro' : 'Switch to dark mode')}>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              {dark ? <path d="M20.9 13A8.5 8.5 0 0 1 11 3.1 8.5 8.5 0 1 0 20.9 13Z" /> : (
                <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>
              )}
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}

function Enlarge({ project, es, onOpen }) {
  return (
    <button className="enlarge" aria-haspopup="dialog" onClick={() => onOpen(project)}
      aria-label={`${es ? 'Ampliar imagen de' : 'Enlarge image of'} ${project.name}`}>
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" />
      </svg>
    </button>
  );
}

function ProjectText({ project, index, language }) {
  const { name, type, description, stack, status, github, demo } = project;
  const es = language === 'es';
  const next = archive[index + 1];
  return (
    <div className="project-copy">
      <p className="folio">
        <span>{number(index + 1)}</span>
        {type?.[language] ?? (es ? 'Proyecto' : 'Project')}
      </p>
      <h2>{name}</h2>
      <p className="project-summary">
        {description?.[language] ?? (es ? 'Descripción y detalles técnicos por confirmar.' : 'Description and technical details to be confirmed.')}
      </p>
      {(stack.length > 0 || status || demo || github) && (
        <div className="project-glass">
          {status && <p className="project-state">{projectStatusLabels[status][language]}</p>}
          {stack.length > 0 && <ul aria-label={es ? 'Tecnologías' : 'Technologies'}>
            {stack.map(item => <li key={item}>{item}</li>)}
          </ul>}
          {(demo || github) && <div className="outgoing">
            {demo && <a href={demo} target="_blank" rel="noreferrer">{project.demoLabel?.[language] ?? (es ? 'Ver sitio' : 'View site')} <Arrow /></a>}
            {github && <a href={github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>}
          </div>}
        </div>
      )}
      <a className="next-entry" href={next ? '#' + next.slug : '#archive'}>
        <span><Arrow direction={next ? 'down' : 'up'} /></span>
        {next ? (es ? 'Siguiente proyecto' : 'Next project') : (es ? 'Volver al inicio' : 'Back to top')}
      </a>
    </div>
  );
}

function Viewer({ view, language, active, close }) {
  const dialog = useRef(null);
  const es = language === 'es';
  useLayoutEffect(() => { dialog.current.showModal(); }, []);

  return (
    <dialog ref={dialog} aria-labelledby="viewer-title" className={view === 'index' ? 'index-dialog' : 'image-dialog'}
      onClose={close} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
      <div>
        <div className="viewer-heading">
          <h2 id="viewer-title">{view.name ?? (es ? 'Índice de proyectos' : 'Project index')}</h2>
          <button aria-label={es ? 'Cerrar' : 'Close'} onClick={() => dialog.current.close()}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 5l14 14M5 19 19 5" /></svg>
          </button>
        </div>
        {view === 'index' ? (
          <ol>
            {archive.map((project, i) => (
              <li key={project.slug}>
                <a href={'#' + project.slug} onClick={() => dialog.current.close()}
                  aria-current={i === active ? 'location' : undefined}>
                  <span>{number(i + 1)}</span> {project.name} <Arrow direction="down" />
                </a>
              </li>
            ))}
          </ol>
        ) : (
          <>
            <Plate project={view} language={language} expanded />
            {view.preview?.credits && (
              <a href={view.preview.credits} target="_blank" rel="noreferrer">
                {es ? 'Créditos de las fotos' : 'Photo credits'} <Arrow />
              </a>
            )}
          </>
        )}
      </div>
    </dialog>
  );
}

export default function Gallery() {
  const { language, setLanguage, theme, setTheme } = usePreferences();
  const [view, setView] = useState(null);
  const rail = useRef(null);
  const active = useReadingPosition(rail);
  const desktop = useSyncExternalStore(subscribe, isWide);
  const es = language === 'es';
  const title = es ? 'Archivo de proyectos' : 'Project archive';

  useLayoutEffect(() => {
    document.title = title + ' · NANCORE';
  }, [title]);

  return (
    <div className="gallery">
      <Bar {...{ active, language, theme }} switchTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        switchLanguage={() => setLanguage(es ? 'en' : 'es')} openIndex={() => setView('index')} />
      <main id="archive" tabIndex={-1}>
        <h1>{title}<span>.</span></h1>
        <div className={desktop ? 'walk paired' : 'walk'}>
          {desktop && (
            <div className="screen">
              {archive.map((project, i) => (
                <div key={project.slug} className="layer" aria-hidden={i !== active}>
                  <Plate project={project} language={language} />
                </div>
              ))}
              <Enlarge project={archive[active]} es={es} onOpen={setView} />
            </div>
          )}
          <div ref={rail} className="chapters">
            {archive.map((project, i) => (
              <article key={project.slug} id={project.slug} tabIndex={-1} aria-label={project.name}>
                {!desktop && (
                  <div className="screen">
                    <Plate project={project} language={language} />
                    <Enlarge project={project} es={es} onOpen={setView} />
                  </div>
                )}
                <ProjectText project={project} index={i} language={language} />
              </article>
            ))}
          </div>
        </div>
      </main>
      <footer><span>© 2026 Fernando Sánchez Moraga</span><a href="/#projects"><Arrow direction="back" />{es ? 'Volver al portafolio' : 'Back to portfolio'}</a></footer>
      {view && <Viewer view={view} language={language} active={active} close={() => setView(null)} />}
    </div>
  );
}
