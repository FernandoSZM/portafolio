import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { featuredProjects, projectStatusLabels } from '../../src/data/projects';
import Preview from './Preview';

function ViewSwitch({ language, list, onChange }) {
  const es = language === 'es';
  return (
    <div className="work-switch" role="group" aria-label={es ? 'Vista de proyectos' : 'Project layout'}>
      <button type="button" aria-pressed={!list} onClick={() => onChange(false)}
        aria-label={es ? 'Mosaico' : 'Grid'} title={es ? 'Mosaico' : 'Grid'}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" stroke="none">
          <rect x="3" y="3" width="8" height="18" rx="1.5" />
          <rect x="13" y="3" width="8" height="8" rx="1.5" />
          <rect x="13" y="13" width="8" height="8" rx="1.5" />
        </svg>
      </button>
      <button type="button" aria-pressed={list} onClick={() => onChange(true)}
        aria-label={es ? 'Lista' : 'List'} title={es ? 'Lista' : 'List'}>
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>
  );
}

function Details({ project, language, onClose }) {
  const dialog = useRef(null);
  const es = language === 'es';
  const status = projectStatusLabels[project.status]?.[language];
  // The catalog and the project README identify different draws. Use only their common scope.
  const lotto = project.slug === 'lottolab-cr';
  const type = lotto ? (es ? 'Análisis de datos' : 'Data analysis') : project.type?.[language];
  const description = lotto
    ? (es ? 'Herramienta para explorar resultados históricos de lotería y consultar la frecuencia de los números.'
      : 'A tool for exploring past lottery results and checking how often numbers occur.')
    : project.description?.[language];

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  return (
    <dialog className="work-detail" ref={dialog} aria-labelledby="work-title" onClose={onClose}
      onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div>
        <div className="work-detail-heading">
          <h3 id="work-title">{project.name}</h3>
          <button type="button" onClick={() => dialog.current.close()} aria-label={es ? 'Cerrar' : 'Close'}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 5l14 14M5 19 19 5" /></svg>
          </button>
        </div>
        <Preview project={project} language={language} expanded />
        {(type || status) && <p className="work-kind">{[type, status].filter(Boolean).join(' · ')}</p>}
        <p>{description ?? (es ? 'Información del proyecto pendiente de confirmación.' : 'Project information pending confirmation.')}</p>
        {project.stack.length > 0 && <p className="work-tools">{project.stack.join(' · ')}</p>}
        {(project.github || project.demo) && (
          <div className="work-links">
            {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>}
            {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">{es ? 'Ver sitio' : 'View site'} <span aria-hidden="true">↗</span></a>}
          </div>
        )}
      </div>
    </dialog>
  );
}

export default function FeaturedProjects({ language }) {
  const [list, setList] = useState(false);
  const [selected, setSelected] = useState(null);
  const section = useRef(null);
  const es = language === 'es';

  useLayoutEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.replace('work-wait', 'work-enter');
        observer.unobserve(entry.target);
      }
    });
    section.current.querySelectorAll('article').forEach(item => {
      item.classList.add('work-wait');
      observer.observe(item);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="featured" ref={section} aria-labelledby="featured-title">
      <div className="work-heading">
        <h2 id="featured-title">{es ? 'Proyectos destacados' : 'Selected work'}<span>.</span></h2>
        <ViewSwitch language={language} list={list} onChange={setList} />
      </div>
      <div className={list ? 'work-list' : 'work-grid'}>
        {featuredProjects.map((project, index) => (
          <article key={project.slug}>
            <Preview project={project} language={language} />
            <div className="work-caption">
              <span className="work-index">{String(index + 1).padStart(2, '0')}</span>
              <div className="work-name">
                <h3>
                  <button type="button" onClick={() => setSelected(project)} aria-haspopup="dialog">
                    <span className="sr-only">{es ? 'Ver detalles de ' : 'View details of '}</span>
                    {project.name}
                    <span className="work-plus" aria-hidden="true">
                      <svg viewBox="0 0 24 24"><path d="M4 12h16M12 4v16" /></svg>
                    </span>
                  </button>
                </h3>
                {list && project.stack.length > 0 && <span className="work-tools">{project.stack.join(' · ')}</span>}
              </div>
            </div>
          </article>
        ))}
      </div>
      {selected && <Details project={selected} language={language} onClose={() => setSelected(null)} />}
    </section>
  );
}
