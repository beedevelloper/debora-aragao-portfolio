import { useEffect, useRef, useState } from 'react';
import { site } from '../../data/site';
import './ShareButton.css';

type Feedback = 'copied' | 'error' | null;

const MESSAGES = {
  copied: 'Link copiado!',
  error: 'Não foi possível copiar o link.',
} as const;

/** Copia o texto para a área de transferência (com plano B para navegadores antigos). */
async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;opacity:0;';
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand('copy');
    field.remove();
    return ok;
  }
}

/**
 * Botão de compartilhar o site.
 * - Celular (e navegadores com suporte): abre o menu nativo de compartilhamento
 *   (WhatsApp, Instagram, Mensagens, e-mail...).
 * - Computador: copia o link e avisa com uma mensagem rápida.
 */
export function ShareButton() {
  const [feedback, setFeedback] = useState<Feedback>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const flash = (value: Exclude<Feedback, null>) => {
    setFeedback(value);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setFeedback(null), 2400);
  };

  const handleShare = async () => {
    const data = { title: site.shareTitle, text: site.shareText, url: site.url };

    if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
      try {
        await navigator.share(data);
        return;
      } catch (error) {
        // Se a pessoa apenas fechou o menu de compartilhar, não fazemos nada.
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    flash((await copyToClipboard(site.url)) ? 'copied' : 'error');
  };

  return (
    <>
      <button
        type="button"
        className="share-btn"
        aria-label="Compartilhar este site"
        onClick={handleShare}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="18" cy="5" r="2.5" />
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="19" r="2.5" />
          <path d="M8.2 10.8l7.6-4.5M8.2 13.2l7.6 4.5" />
        </svg>
      </button>

      <div className={`share-toast ${feedback ? 'is-visible' : ''}`} role="status" aria-live="polite">
        {feedback ? MESSAGES[feedback] : ''}
      </div>
    </>
  );
}