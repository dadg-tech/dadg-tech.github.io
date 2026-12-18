import { ExternalLink, Globe, Star } from 'lucide-react';
import { getRepoActivity, type GitHubRepo } from '../api/github';
import { SITE_COPY } from '../config/site';
import { LANGUAGE_COLORS } from '../data/languageColors';
import type { Locale } from '../i18n/locale';
import { formatUpdatedAt } from '../lib/date';

type RepoCardProps = {
  repo: GitHubRepo;
  locale: Locale;
};

function getDemoUrl({ homepage, html_url }: GitHubRepo): string | null {
  if (!homepage || !/^https?:\/\//i.test(homepage.trim())) return null;

  try {
    const url = new URL(homepage);
    return url.href === new URL(html_url).href ? null : url.href;
  } catch {
    return null;
  }
}

export function RepoCard({ repo, locale }: RepoCardProps) {
  const copy = SITE_COPY[locale].projects;
  const language = repo.language ?? copy.unknownLanguage;
  const color = LANGUAGE_COLORS[repo.language ?? ''] ?? '#22b8ff';
  const demoUrl = getDemoUrl(repo);

  return (
    <article className="project-card group">
      <div className="min-w-0">
        <h3 className="truncate font-display text-xl font-bold text-neon sm:text-2xl">
          {repo.name}
        </h3>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-ink/72 sm:text-base">
          {repo.description || copy.noDescription}
        </p>
        {repo.topics.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2 text-xs text-ink/80">
            {repo.topics.slice(0, 4).map((topic) => (
              <li key={topic} className="max-w-full break-words rounded border border-line/60 bg-void/60 px-2 py-0.5">
                {topic}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink/68">
          <span className="inline-flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: color }}
            />
            {language}
          </span>
          <span className="hidden text-line sm:inline">|</span>
          <span className="inline-flex items-center gap-2">
            <Star className="h-4 w-4" />
            {repo.stargazers_count}
          </span>
          <span className="hidden text-line sm:inline">|</span>
          <span>
            {copy.updatedPrefix} {formatUpdatedAt(getRepoActivity(repo), locale)}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-end gap-1 sm:flex-row sm:items-center">
        {demoUrl && (
          <a
            className="repo-link repo-link-demo"
            href={demoUrl}
            aria-label={locale === 'ru' ? `Открыть демо ${repo.name}` : `Open ${repo.name} demo`}
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            {locale === 'ru' ? 'Демо' : 'Demo'}
          </a>
        )}
        <a
          className="repo-link"
          href={repo.html_url}
          aria-label={copy.openOnGithub(repo.name)}
        >
          <ExternalLink className="h-6 w-6" />
        </a>
      </div>
    </article>
  );
}
