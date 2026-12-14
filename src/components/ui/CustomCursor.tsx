import { useEffect, useRef } from 'react';
import { useHasFinePointer, usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import './CustomCursor.css';

/**
 * Cursor delicado: um ponto amarelo-limão (segue o mouse na hora) e um anel que o
 * acompanha com leve atraso. O anel muda de forma sobre links e fotografias:
 *   - elementos com `data-cursor="plus"` mostram um "+" (fotos interativas);
 *   - links e botões ampliam o anel.
 * Só é ativado com mouse/trackpad. Em telas de toque não existe.
 */
export function CustomCursor() {
  const enabled = useHasFinePointer();
  const reduced = usePrefersReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add('has-custom-cursor');

    let targetX = 0;
    let targetY = 0;
    let ringX = 0;
    let ringY = 0;
    let frame = 0;
    const easing = reduced ? 1 : 0.2;

    // O loop só roda enquanto o anel ainda está "alcançando" o ponto.
    const tick = () => {
      ringX += (targetX - ringX) * easing;
      ringY += (targetY - ringY) * easing;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      const settled = Math.abs(targetX - ringX) < 0.1 && Math.abs(targetY - ringY) < 0.1;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      targetX = event.clientX;
      targetY = event.clientY;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      dot.dataset.visible = 'true';
      ring.dataset.visible = 'true';
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const hit = target?.closest<HTMLElement>('[data-cursor], a, button');
      const state = hit ? (hit.dataset.cursor ?? 'link') : 'default';
      dot.dataset.state = state;
      ring.dataset.state = state;
    };

    const onLeave = () => {
      dot.dataset.visible = 'false';
      ring.dataset.visible = 'false';
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove('has-custom-cursor');
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, reduced]);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" data-state="default">
        <span className="cursor-ring__icon" />
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" data-state="default" />
    </>
  );
}
