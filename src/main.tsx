import React from 'react';
import ReactDOM from 'react-dom/client';
import { TolgeeProvider } from '@tolgee/react';
import { App } from '@/app/App';
import { tolgee } from '@/features/i18n';
import '@/styles/globals.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element #root não encontrado');

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <TolgeeProvider tolgee={tolgee} fallback="Loading…">
      <App />
    </TolgeeProvider>
  </React.StrictMode>,
);
