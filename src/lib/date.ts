import type { Locale } from '../i18n/locale';

export function formatUpdatedAt(value: string, locale: Locale = 'en') {
  return new Intl.DateTimeFormat(locale === 'ru' ? 'ru-RU' : 'en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
}
