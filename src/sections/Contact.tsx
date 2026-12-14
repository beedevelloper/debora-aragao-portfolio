import { Reveal } from '../components/ui/Reveal';
import { ScriptHeading } from '../components/ui/ScriptHeading';
import { contactChannels, contactIntro } from '../data/contact';
import './Contact.css';

/** "Contato": um convite, não um formulário. Três canais diretos e clicáveis. */
export function Contact() {
  return (
    <section id="contato" className="contact" aria-labelledby="contact-title">
      <Reveal className="contact__body">
        <ScriptHeading
          script={contactIntro.script}
          title={contactIntro.title}
          id="contact-title"
          align="center"
        />
        <p className="contact__invitation">{contactIntro.invitation}</p>

        <ul className="contact__list">
          {contactChannels.map((channel) => (
            <li key={channel.id}>
              <span className="contact__label">{channel.label}</span>
              <a
                className="contact__link"
                href={channel.href}
                aria-label={channel.ariaLabel}
                {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {channel.value}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}