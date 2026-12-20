import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@/styles/globals.css';
import App from '@/App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Smoothly dismiss the instant inline boot preloader once React paints.
const dismissBootLoader = () => {
  const loader = document.getElementById('vx-boot-loader');
  if (!loader) return;
  loader.classList.add('vx-boot-done');
  const remove = () => loader.remove();
  loader.addEventListener('transitionend', remove, { once: true });
  // Fallback removal if transitionend does not fire (e.g. reduced motion or background tab)
  window.setTimeout(remove, 420);
};

window.requestAnimationFrame(() => {
  window.requestAnimationFrame(dismissBootLoader);
});
