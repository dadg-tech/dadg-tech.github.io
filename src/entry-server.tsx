import { renderToString } from 'react-dom/server';
import { App } from './App';
import type { GitHubRepo } from './api/github';
import type { Locale } from './i18n/locale';

export function render(locale: Locale, initialRepos: GitHubRepo[] = []): string {
  return renderToString(<App initialLocale={locale} initialRepos={initialRepos} />);
}
