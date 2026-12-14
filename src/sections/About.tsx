import { about } from '../data/about';
import { Photo } from '../components/ui/Photo';
import { Reveal } from '../components/ui/Reveal';
import { ScriptHeading } from '../components/ui/ScriptHeading';
import './About.css';

/** "Quem sou eu": texto à esquerda, retrato à direita (empilhados no celular). */
export function About() {
  return (
    <section id="quem-sou-eu" className="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__text">
          <Reveal>
            <ScriptHeading script={about.script} title={about.title} id="about-title" />
          </Reveal>

          <Reveal className="prose about__prose" delay={120}>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <p className="about__quote">{about.quote}</p>
          </Reveal>
        </div>

        <Reveal className="about__photo framed" delay={200}>
          <div className="photo-frame about__frame">
            <Photo
              image={about.photo.image}
              alt={about.photo.alt}
              focus={about.photo.focus}
              sizes="(min-width: 860px) 32vw, 90vw"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}