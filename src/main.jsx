import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

try {
  const savedTheme = localStorage.getItem('nexvora_theme');
  const initialTheme = (savedTheme === 'light' || savedTheme === 'dark') ? savedTheme : 'dark';
  if (!savedTheme) {
    localStorage.setItem('nexvora_theme', initialTheme);
  }
  document.documentElement.setAttribute('data-theme', initialTheme);
} catch {
  document.documentElement.setAttribute('data-theme', 'dark');
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
