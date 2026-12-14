import { Photo } from '../components/ui/Photo';
import { Reveal } from '../components/ui/Reveal';
import { ScriptHeading } from '../components/ui/ScriptHeading';
import { educationEntries, educationIntro } from '../data/education';
import './Education.css';

/**
 * "Formação e caminhos": composição editorial assimétrica.
 * Cada entrada alterna o lado das fotografias e do bloco de texto.
 */
export function Education() {
  return (
    <section id="qualificacao" className="education" aria-labelledby="education-title">
      <div className="container">
        <Reveal className="education__intro">
          <ScriptHeading title={educationIntro.title} id="education-title" />
          <p className="education__subtitle">{educationIntro.subtitle}</p>
        </Reveal>

        <ol className="education__list">
          {educationEntries.map((entry, index) => (
            <li
              key={entry.id}
              className={`education__entry ${index % 2 === 1 ? 'education__entry--flip' : ''}`}
            >
              <Reveal
                className={`education__photos education__photos--${entry.photos.length > 1 ? 'cluster' : 'single'} framed ${index % 2 === 0 ? 'framed--left' : ''}`}
              >
                {entry.photos.map((photo) => (
                  <div key={photo.image} className="photo-frame education__frame">
                    <Photo
                      image={photo.image}
                      alt={photo.alt}
                      focus={photo.focus}
                      sizes={
                        entry.photos.length > 1
                          ? '(min-width: 860px) 30vw, 46vw'
                          : '(min-width: 860px) 56vw, 92vw'
                      }
                    />
                  </div>
                ))}
              </Reveal>

              <Reveal className="education__card" delay={150}>
                <p className="education__label">{entry.label}</p>
                <h3 className="education__title">{entry.title}</h3>
                <p className="education__description">{entry.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
