import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { getLocaleFromPathname } from './i18n/locale';
import './styles.css';

function boot() {
  const url = new URL(window.location.href);
  const legacyLang = url.searchParams.get('lang')?.toLowerCase();

  if (legacyLang === 'ru' || legacyLang === 'en') {
    const targetPath = legacyLang === 'ru' ? '/ru/' : '/';
    url.searchParams.delete('lang');
    if (getLocaleFromPathname(url.pathname) !== legacyLang) {
      window.location.replace(`${targetPath}${url.search}${url.hash}`);
      return;
    }
    window.history.replaceState(
      window.history.state,
      '',
      `${url.pathname}${url.search}${url.hash}`,
    );
  }

  const rootElement = document.getElementById('root')!;
  const initialLocale = getLocaleFromPathname(window.location.pathname);
  const app = (
    <React.StrictMode>
      <App initialLocale={initialLocale} />
    </React.StrictMode>
  );

  if (rootElement.hasChildNodes()) {
    ReactDOM.hydrateRoot(rootElement, app);
  } else {
    ReactDOM.createRoot(rootElement).render(app);
  }
}

boot();
