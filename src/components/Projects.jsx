import { projects } from '../data/content.js';
import { Github, ArrowUpRight } from './Icons.jsx';
import Photo from './Photo.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';

function ProjectCard({ project, index }) {
  const num = String(index + 1).padStart(2, '0');
  return (
    <Reveal
      as="article"
      delay={(index % 3) * 90}
      className={`project project--${index + 1} ${project.image ? 'project--shot' : 'project--text'}`}
    >
      {project.image ? (
        <Photo src={project.image} alt={`${project.name} screenshot`} className="project__image" />
      ) : (
        <span className="project__bignum" aria-hidden="true">
          {num}
        </span>
      )}
      <div className="project__body">
        <div className="project__meta">
          <span className="project__num">{num}</span>
          <span className="project__label">{project.label}</span>
        </div>
        <h3 className="project__name">{project.name}</h3>
        <p className="project__desc">{project.description}</p>

        {project.tags.length > 0 && (
          <ul className="tags" aria-label={`${project.name} technologies`}>
            {project.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}

        <div className="project__links" hidden={!project.github && !project.live}>
          {project.github && (
            <a className="link-chip" href={project.github} target="_blank" rel="noopener noreferrer">
              <Github size={16} /> GitHub
            </a>
          )}
          {project.live && (
            <a className="link-chip" href={project.live} target="_blank" rel="noopener noreferrer">
              Live demo <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section theme-tamarind" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          number="03"
          eyebrow="Projects"
          title="IDEAS I'VE BROUGHT TO LIFE"
          accent="BROUGHT TO LIFE"
          id="projects-title"
        />
        <div className="projects__grid">
          {projects.map((p, i) => (
            <ProjectCard project={p} index={i} key={p.name} />
          ))}
        </div>
      </div>
    </section>
  );
}
