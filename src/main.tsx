import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';
import { useUIStore } from '@/store/uiStore';

const DARK_THEME_COLOR = '#170d09';
const LIGHT_THEME_COLOR = '#ffffff';


function applyTheme(theme: 'light' | 'dark') {
  const dark = theme === 'dark';
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = dark ? DARK_THEME_COLOR : LIGHT_THEME_COLOR;
}

applyTheme(useUIStore.getState().theme);
useUIStore.subscribe((state, previous) => {
  if (state.theme !== previous.theme) applyTheme(state.theme);
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
