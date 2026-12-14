import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` permite publicar em qualquer hospedagem estática
// (raiz de domínio, subpasta, GitHub Pages) sem alterar nada.
export default defineConfig({
  base: './',
  plugins: [react()],
});
