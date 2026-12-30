import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { applyThemeToDocument } from '@/stores/usePreferencesStore';
import './index.css';

// Apply saved theme immediately on startup to avoid theme flash (defaults to crisp light mode)
try {
  const raw = localStorage.getItem('sbc-emerald-preferences-v1');
  if (raw) {
    const parsed = JSON.parse(raw);
    if (parsed?.state?.theme === 'light' || parsed?.state?.theme === 'dark') {
      applyThemeToDocument(parsed.state.theme);
    } else {
      applyThemeToDocument('light');
    }
  } else {
    applyThemeToDocument('light');
  }
} catch {
  applyThemeToDocument('light');
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
