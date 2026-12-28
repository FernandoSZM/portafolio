import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { featuredProjects, projectStatusLabels } from '../data/projects';
import Preview from './projects/Preview';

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

function ProjectLinks({ project, language }) {
  if (!project.github && !project.demo) return null;
  const label = project.demoLabel?.[language] ?? (language === 'es' ? 'Ver sitio' : 'View site');
  return (
    <div className="work-links">
      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">{label} <span aria-hidden="true">↗</span></a>}
      {project.github && <a href={project.github} target="_blank" rel="noreferrer" aria-label={`GitHub · ${project.name}`}>GitHub <span aria-hidden="true">↗</span></a>}
    </div>
  );
}

function Details({ project, language, onClose }) {
  const dialog = useRef(null);
  const es = language === 'es';
  const status = projectStatusLabels[project.status]?.[language];
  const type = project.type?.[language];
  const description = project.description?.[language];
  const secondary = project.secondaryPreview;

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
        {project.details && <p>{project.details[language]}</p>}
        {project.stack.length > 0 && <p className="work-tools">{project.stack.join(' · ')}</p>}
        <ProjectLinks project={project} language={language} />
        {secondary && (
          <img className="work-secondary" src={secondary.src} srcSet={secondary.srcSet}
            sizes="auto, (max-width: 960px) 92vw, 880px" alt={secondary.alt[language]}
            width={secondary.width} height={secondary.height} loading="lazy" decoding="async" />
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
                {project.demoLabel && <ProjectLinks project={project} language={language} />}
              </div>
            </div>
          </article>
        ))}
      </div>
      <a className="work-explore" href="/projects">
        {es ? 'Explorar todos los proyectos' : 'Explore all projects'} <span aria-hidden="true">↗</span>
      </a>
      {selected && <Details project={selected} language={language} onClose={() => setSelected(null)} />}
    </section>
  );
}
