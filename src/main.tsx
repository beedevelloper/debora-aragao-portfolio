import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Fontes (empacotadas no projeto: sem dependência de servidores externos)
import '@fontsource-variable/inter';
import '@fontsource-variable/bodoni-moda/opsz.css';
import '@fontsource/pinyon-script/latin-400.css';

import './styles/index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
