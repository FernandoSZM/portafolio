import { currentHomeProjects, projectStatusLabels } from '../data/projects';

function Projects({ language }) {
  const isSpanish = language === 'es';
  const locale = isSpanish ? 'es' : 'en';

  return (
    <section id="projects" className="section projects">
      <div className="section-label">
        <p>{isSpanish ? 'Proyectos destacados' : 'Selected work'}</p>
      </div>

      <div className="projects-content">
        <div className="section-heading projects-heading">
          <h2>
            {isSpanish ? 'Lo que he' : "Things I've"}
            <em>{isSpanish ? ' construido.' : ' built.'}</em>
          </h2>

          <p>
            {isSpanish
              ? 'Una selección de proyectos que representa mi enfoque del software, la arquitectura y la resolución de problemas.'
              : 'A selection of projects that represent how I approach software, architecture and problem solving.'}
          </p>
        </div>

        <div className="projects-list">
          {currentHomeProjects.map((project, index) => (
            <article className="project" key={project.slug}>
              <div className="project-info">
                <div className="project-meta">
                  <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
                  {project.type && <span className="project-type">{project.type[locale]}</span>}
                  {project.status && (
                    <span className={`project-status ${project.status}`}>
                      {projectStatusLabels[project.status][locale]}
                    </span>
                  )}
                </div>

                <h3>{project.name}</h3>

                {project.description && <p>{project.description[locale]}</p>}

                {(project.stack.length > 0 || project.github || project.demo) && (
                  <div className="project-footer">
                    <div className="project-stack">
                      {project.stack.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>

                    <div className="project-links">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer">
                          GitHub ↗
                        </a>
                      )}
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noreferrer">
                          {isSpanish ? 'Ver sitio ↗' : 'Live demo ↗'}
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
