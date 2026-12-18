export type Locale = 'en' | 'ru';

const STORAGE_KEY = 'dadg-locale';

export function getInitialLocale(): Locale {
  if (typeof window === 'undefined') {
    return 'en';
  }

  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang')?.toLowerCase();
  if (queryLang === 'ru' || queryLang === 'en') {
    return queryLang;
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ru' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsers.
  }

  return navigator.language.toLowerCase().startsWith('ru') ? 'ru' : 'en';
}

export function persistLocale(locale: Locale) {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Ignore storage access errors in restricted browsers.
  }
}
