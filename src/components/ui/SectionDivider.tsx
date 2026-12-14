import { Reveal } from './Reveal';
import './SectionDivider.css';

interface SectionDividerProps {
  /** Palavra caligráfica que faz a ponte entre duas seções. */
  word: string;
  align?: 'start' | 'end';
}

/** Transição decorativa entre seções: uma palavra caligráfica e um fio fino. */
export function SectionDivider({ word, align = 'start' }: SectionDividerProps) {
  return (
    <Reveal className={`divider divider--${align}`}>
      <div aria-hidden="true">
        <span className="divider__word">{word}</span>
        <span className="divider__line" />
      </div>
    </Reveal>
  );
}
