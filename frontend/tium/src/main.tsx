import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

// MSW 사용 시 주석 해제
// if (import.meta.env.DEV) {
//   const { worker } = await import('./mocks/browser.js');
//   worker.start();
// }

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
