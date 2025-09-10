import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

// dev 모드일 때만 동작하도록 설정
if (import.meta.env.DEV) {
  const { worker } = await import('./mocks/browser.js');
  worker.start();
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
