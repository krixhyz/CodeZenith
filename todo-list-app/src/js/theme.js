import { loadTheme, saveTheme } from './storage.js';

export function initTheme() {
  const toggle = document.getElementById('theme-toggle');
  const root = document.documentElement;

  const preferred = loadTheme();
  root.dataset.theme = preferred;
  if (toggle) toggle.checked = preferred === 'dark';

  if (!toggle) return; // Safeguard if the toggle isn’t present

  toggle.addEventListener('change', () => {
    const next = toggle.checked ? 'dark' : 'light';
    root.dataset.theme = next;
    saveTheme(next);
  });
}