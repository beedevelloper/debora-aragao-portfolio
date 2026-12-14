import { useEffect, useState } from 'react';

/**
 * Descobre qual seção está cruzando o centro da tela durante a rolagem.
 * Usado para destacar o item correspondente no menu.
 */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0] ?? '');
  const key = ids.join('|');

  useEffect(() => {
    const elements = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // Faixa fina no meio da tela: só a seção "no centro" é considerada ativa.
      { rootMargin: '-45% 0px -54% 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);

  return active;
}
