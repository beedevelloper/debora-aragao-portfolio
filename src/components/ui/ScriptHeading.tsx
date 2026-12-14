import type { ElementType } from 'react';
import './ScriptHeading.css';

interface ScriptHeadingProps {
  /** Palavra caligráfica de destaque (ex.: "Essência"). */
  script?: string;
  /** Título principal em serifada (ex.: "QUEM SOU EU"). */
  title: string;
  /** Nível do título no HTML. */
  as?: ElementType;
  align?: 'start' | 'center' | 'end';
  /** Tamanho do título. */
  size?: 'lg' | 'md';
  id?: string;
}

/**
 * Assinatura visual do site: palavra caligráfica sobreposta a um título serifado.
 * A caligrafia é decorativa e curta; o título é quem carrega o conteúdo.
 */
export function ScriptHeading({
  script,
  title,
  as: Tag = 'h2',
  align = 'start',
  size = 'lg',
  id,
}: ScriptHeadingProps) {
  return (
    <div className={`script-heading script-heading--${align} script-heading--${size}`}>
      {script && (
        <span className="script-heading__script" aria-hidden="true">
          {script}
        </span>
      )}
      <Tag id={id} className="script-heading__title">
        {title}
      </Tag>
    </div>
  );
}
