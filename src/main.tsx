import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Native app behavior: disable pinch-to-zoom, double-tap zoom, ctrl+wheel zoom, and pull-to-refresh
document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
document.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false });
document.addEventListener('gestureend', (e) => e.preventDefault(), { passive: false });

document.addEventListener(
  'touchstart',
  (e) => {
    if (e.touches.length > 1) {
      e.preventDefault();
    }
  },
  { passive: false }
);

let lastTouchEnd = 0;
document.addEventListener(
  'touchend',
  (e) => {
    const now = Date.now();
    const isInteractive =
      e.target instanceof Element &&
      Boolean(e.target.closest('button, a, input, select, textarea, label, [role="button"]'));
    if (now - lastTouchEnd <= 300 && !isInteractive) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  },
  { passive: false }
);

document.addEventListener(
  'wheel',
  (e) => {
    if (e.ctrlKey) {
      e.preventDefault();
    }
  },
  { passive: false }
);

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '=' || e.key === '0')) {
    e.preventDefault();
  }
});

createRoot(document.getElementById('root')!).render(<App />);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
