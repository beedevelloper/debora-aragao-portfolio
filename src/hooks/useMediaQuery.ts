import { useSyncExternalStore } from 'react';

/** Acompanha uma media query CSS (ex.: "(hover: none)") e reage a mudanças. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (notify) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', notify);
      return () => mql.removeEventListener('change', notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

/** Mouse/trackpad com precisão fina: habilita o cursor personalizado. */
export const useHasFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)');
