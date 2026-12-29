export type Locale = 'en' | 'ru';

const STORAGE_KEY = 'dadg-locale';

export function getLocaleFromPathname(pathname: string): Locale {
  return /^\/ru(?:\/|$)/.test(pathname) ? 'ru' : 'en';
}

export function getLocaleHref(locale: Locale): string {
  return locale === 'ru' ? '/ru/' : '/';
}

export function getInitialLocale(initialLocale?: Locale): Locale {
  if (initialLocale) {
    return initialLocale;
  }
  if (typeof window === 'undefined') {
    return 'en';
  }
  return getLocaleFromPathname(window.location.pathname);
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
