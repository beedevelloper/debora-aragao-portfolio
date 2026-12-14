import { site } from '../data/site';
import { Photo } from '../components/ui/Photo';
import './Hero.css';

/**
 * Abertura. A foto da apresentação coral é a protagonista (não um fundo decorativo):
 * ocupa a maior parte da tela e o nome se sobrepõe a ela, como em uma capa de revista.
 */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__photo">
        <Photo
          image="hero-coral"
          alt="Débora Aragão cantando em uma apresentação coral, com o regente de braços erguidos à frente."
          sizes="(min-width: 860px) 62vw, 100vw"
          focus="70% 30%"
          priority
        />
      </div>

      <div className="hero__text">
        <p className="hero__script">{site.roleScript}</p>
        <h1 id="hero-title" className="hero__title">
          <span>DÉBORA</span> <span>ARAGÃO</span>
        </h1>
        <p className="hero__tagline">{site.tagline}</p>
        <a className="hero__cta" href="#quem-sou-eu">
          {site.heroCta}
          <span className="hero__cta-arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </section>
  );
}
