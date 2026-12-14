import { ExperienceCard } from '../components/gallery/ExperienceCard';
import { Reveal } from '../components/ui/Reveal';
import { ScriptHeading } from '../components/ui/ScriptHeading';
import {
  choirExperiences,
  experienceIntro,
  featuredExperience,
  stageExperiences,
} from '../data/experiences';
import './Experience.css';

/**
 * "Onde minha voz floresceu": galeria em três níveis de hierarquia —
 * experiência principal (largura total), palcos (2 colunas) e coros (4 colunas).
 */
export function Experience() {
  return (
    <section id="experiencia" className="experience" aria-labelledby="experience-title">
      <div className="container">
        <Reveal className="experience__intro">
          <ScriptHeading title={experienceIntro.title} id="experience-title" align="center" size="md" />
          <p className="experience__subtitle">{experienceIntro.subtitle}</p>
        </Reveal>
      </div>

      {/* Experiência principal: foto em largura total */}
      <Reveal className="experience__featured">
        <p className="experience__kicker container">Experiência principal</p>
        <ExperienceCard
          experience={featuredExperience}
          className="xcard--featured"
          sizes="100vw"
        />
      </Reveal>

      <div className="container">
        <div className="experience__group">
          <Reveal as="h3" className="experience__group-title">
            PALCOS
          </Reveal>
          <ul className="experience__grid experience__grid--stage">
            {stageExperiences.map((experience, index) => (
              <Reveal as="li" key={experience.id} delay={index * 120}>
                <ExperienceCard
                  experience={experience}
                  className="xcard--stage"
                  sizes="(min-width: 700px) 46vw, 92vw"
                />
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="experience__group experience__group--end">
          <Reveal as="h3" className="experience__group-title">
            COROS
          </Reveal>
          <ul className="experience__grid experience__grid--choir">
            {choirExperiences.map((experience, index) => (
              <Reveal as="li" key={experience.id} delay={index * 100}>
                <ExperienceCard
                  experience={experience}
                  className="xcard--choir"
                  sizes="(min-width: 1100px) 22vw, (min-width: 600px) 45vw, 92vw"
                />
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
