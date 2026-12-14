import { useState } from 'react';
import type { Experience } from '../../types';
import { Photo } from '../ui/Photo';
import './ExperienceCard.css';

interface ExperienceCardProps {
  experience: Experience;
  /** Atributo `sizes` das fotos (largura que o cartão ocupa em cada tela). */
  sizes: string;
  /** Classe opcional para definir a proporção (aspect-ratio) em cada grupo da galeria. */
  className?: string;
}

/**
 * Cartão de foto da galeria.
 *
 * - Título: sempre visível sobre a foto.
 * - Desktop: ao passar o mouse (ou focar com o teclado) surgem a camada escura e a
 *   descrição, com leve deslocamento vertical e zoom discreto na foto.
 *   Clicar "fixa" a descrição aberta; clicar de novo a recolhe.
 * - Celular: um toque revela a descrição; novo toque (ou o botão ×) a recolhe.
 *
 * O texto está sempre no HTML (leitores de tela o encontram); o CSS só controla a exibição.
 */
export function ExperienceCard({ experience, sizes, className }: ExperienceCardProps) {
  const { id, title, description, photos, arrangement = 'row' } = experience;
  const [open, setOpen] = useState(false);
  const descriptionId = `exp-desc-${id}`;

  return (
    <article className={['xcard', open && 'is-open', className].filter(Boolean).join(' ')}>
      <div className={`xcard__media xcard__media--${photos.length > 1 ? arrangement : 'single'}`}>
        {photos.map((photo) => (
          <Photo
            key={photo.image}
            image={photo.image}
            alt={photo.alt}
            focus={photo.focus}
            sizes={sizes}
          />
        ))}
      </div>

      <div className="xcard__veil" aria-hidden="true" />

      <div className="xcard__content">
        <h4 className="xcard__title">{title}</h4>
        <div className="xcard__reveal">
          <p id={descriptionId} className="xcard__description">
            {description}
          </p>
        </div>
      </div>

      <button
        type="button"
        className="xcard__toggle"
        data-cursor="plus"
        aria-expanded={open}
        aria-controls={descriptionId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="visually-hidden">
          {open ? 'Recolher' : 'Ver'} descrição: {title}
        </span>
      </button>

      <button
        type="button"
        className="xcard__close"
        aria-label={`Fechar descrição: ${title}`}
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
      >
        <span aria-hidden="true">×</span>
      </button>

      <span className="xcard__hint" aria-hidden="true">
        +
      </span>
    </article>
  );
}
