import type { CSSProperties } from 'react';
import { Photo } from '../components/ui/Photo';
import { Reveal } from '../components/ui/Reveal';
import { ScriptHeading } from '../components/ui/ScriptHeading';
import { getImageMeta } from '../data/images';
import { projects, projectsIntro } from '../data/projects';
import './Projects.css';

/** Proporção real da foto (largura / altura), para exibi-la inteira, sem cortes. */
const photoRatio = (image: Parameters<typeof getImageMeta>[0]) => {
  const { width, height } = getImageMeta(image);
  return `${width} / ${height}`;
};

/** "Projetos": blocos amplos que alternam imagem e texto. */
export function Projects() {
  return (
    <section id="projetos" className="projects" aria-labelledby="projects-title">
      <div className="container projects__intro">
        <Reveal>
          <ScriptHeading title={projectsIntro.title} id="projects-title" />
        </Reveal>
      </div>

      {projects.map((project, index) => (
        <article
          key={project.id}
          className={`project ${index % 2 === 1 ? 'project--flip' : ''}`}
        >
          <div
            className={`project__photo framed ${index % 2 === 0 ? 'framed--left' : ''}`}
            style={{ '--ar': photoRatio(project.photo.image) } as CSSProperties}
          >
            <div className="photo-frame project__frame">
              <Photo
                image={project.photo.image}
                alt={project.photo.alt}
                focus={project.photo.focus}
                sizes="(min-width: 860px) 50vw, 100vw"
              />
            </div>
          </div>

          <Reveal className="project__body">
            <ScriptHeading
              as="h3"
              script={project.script}
              title={project.title}
              align="center"
              size="md"
            />
            <p className="project__description">{project.description}</p>
            {project.link && (
              <a
                className="project__link"
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.link.label}
                <span aria-hidden="true"> ↗</span>
                <span className="visually-hidden"> (abre o Instagram em nova aba)</span>
              </a>
            )}
          </Reveal>
        </article>
      ))}
    </section>
  );
}