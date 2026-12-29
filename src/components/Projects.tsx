import { ChevronRight, ExternalLink } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { compareReposByActivity, getRepoActivity } from '../api/github';
import { SITE_COPY, SITE_LINKS } from '../config/site';
import { SHOWCASE_ITEMS, type ShowcaseItem } from '../data/showcase';
import { TECH_STACK } from '../data/techStack';
import type { UseDadgReposState } from '../hooks/useDadgRepos';
import type { Locale } from '../i18n/locale';
import { formatUpdatedAt } from '../lib/date';
import { TASK_TAB_IDS, type TaskTabId } from '../lib/tabs';
import { RepoCard } from './RepoCard';
import { SectionTitle } from './SectionTitle';
import { TechStack } from './TechStack';

type ProjectsProps = UseDadgReposState & {
  locale: Locale;
  activeTab: TaskTabId;
  onChangeTab: (tab: TaskTabId) => void;
};

export function Projects({ locale, activeTab, onChangeTab, repos, loading, error }: ProjectsProps) {
  const copy = SITE_COPY[locale].projects;
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = TASK_TAB_IDS.length - 1;
    const isStacked =
      typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches;
    let targetIndex: number;
    switch (event.key) {
      case 'ArrowLeft':
        targetIndex = index === 0 ? last : index - 1;
        break;
      case 'ArrowRight':
        targetIndex = index === last ? 0 : index + 1;
        break;
      case 'ArrowUp':
        if (!isStacked) return;
        targetIndex = index === 0 ? last : index - 1;
        break;
      case 'ArrowDown':
        if (!isStacked) return;
        targetIndex = index === last ? 0 : index + 1;
        break;
      case 'Home':
        targetIndex = 0;
        break;
      case 'End':
        targetIndex = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    const target = TASK_TAB_IDS[targetIndex]!;
    onChangeTab(target);
    document.getElementById(`task-tab-${target}`)?.focus();
  }

  return (
    <section id="projects" className="scroll-mt-8">
      <SectionTitle>{copy.sectionTitle}</SectionTitle>
      <div role="tablist" aria-label={copy.sectionTitle} className="grid gap-3 sm:grid-cols-3">
        {TASK_TAB_IDS.map((tab, index) => (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`task-tab-${tab}`}
            aria-controls={`task-panel-${tab}`}
            aria-selected={tab === activeTab}
            aria-describedby={`task-description-${tab}`}
            tabIndex={tab === activeTab ? 0 : -1}
            className="task-tab"
            onClick={() => onChangeTab(tab)}
            onKeyDown={(event) => handleTabKey(event, index)}
          >
            <span className="font-display font-bold">{copy.tabs[tab].label}</span>
            <span id={`task-description-${tab}`} className="mt-1 block text-xs leading-relaxed text-ink/80" aria-hidden="true">
              {copy.tabs[tab].description}
            </span>
          </button>
        ))}
      </div>
      {TASK_TAB_IDS.map((tab) => (
        <div
          key={tab}
          role="tabpanel"
          id={`task-panel-${tab}`}
          aria-labelledby={`task-tab-${tab}`}
          tabIndex={0}
          hidden={tab !== activeTab}
          className="mt-6 space-y-8"
        >
          <div className="grid gap-4 md:grid-cols-2">
            {SHOWCASE_ITEMS.filter((item) => item.tab === tab).map((item) => (
              <ShowcaseCard key={item.id} item={item} locale={locale} />
            ))}
          </div>
          {tab === 'developers' && tab === activeTab && (
            <>
              <TechStack
                locale={locale}
                selectedTech={selectedTech}
                onToggleTech={(id) => setSelectedTech((selected) => selected === id ? null : id)}
              />
              <OpenSourceRepos
                locale={locale}
                repos={repos}
                loading={loading}
                error={error}
                selectedTech={selectedTech}
                onReset={() => {
                  setSelectedTech(null);
                  document.getElementById(`tech-filter-${selectedTech}`)?.focus({ preventScroll: true });
                }}
              />
            </>
          )}
        </div>
      ))}
    </section>
  );
}

function ShowcaseCard({ item, locale }: { item: ShowcaseItem; locale: Locale }) {
  const details = (
    <>
      <p className="text-sm leading-6 text-ink/80">{item.techSummary[locale]}</p>
      <ul className="mt-3 flex flex-wrap gap-2 text-xs text-ink/80">
        {item.stack.map((tech) => (
          <li key={tech} className="rounded border border-line/60 bg-void/60 px-2 py-0.5">{tech}</li>
        ))}
      </ul>
      {item.installCmd && <InstallSnippet command={item.installCmd} locale={locale} />}
    </>
  );

  return (
    <article className="project-card items-start">
      <div className="min-w-0">
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs uppercase tracking-wider text-ink/60">
          <span>{item.platform[locale]}</span>
          <span className="text-neon">{item.status[locale]}</span>
        </div>
        <h3 className="mt-2 font-display text-xl font-bold text-neon sm:text-2xl">{item.name[locale]}</h3>
        <p className="mt-2 text-sm leading-6 text-ink/80">{item.description[locale]}</p>
        {item.links && item.links.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {item.links.map((link) => (
              <a
                key={link.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-neon hover:underline"
                href={link.href}
              >
                {link.label[locale]}
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
        {item.tab === 'developers' ? (
          <div className="mt-4 border-t border-line pt-3">{details}</div>
        ) : (
          <details className="disclosure-box mt-4">
            <summary className="cursor-pointer text-sm font-semibold text-neon">{SITE_COPY[locale].projects.disclosure}</summary>
            <div className="mt-3">{details}</div>
          </details>
        )}
      </div>
    </article>
  );
}

function InstallSnippet({ command, locale }: { command: string; locale: Locale }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef(0);
  const ru = locale === 'ru';

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus('idle'), 1800);
  }

  return (
    <div className="install-snippet">
      <code>{command}</code>
      <button type="button" className="top-pill" onClick={copyCommand}>
        <span aria-live="polite">
          {status === 'copied' ? (ru ? 'Скопировано ✓' : 'Copied ✓')
            : status === 'failed' ? (ru ? 'Не удалось' : 'Copy failed')
            : (ru ? 'Копировать' : 'Copy')}
        </span>
      </button>
    </div>
  );
}

function OpenSourceRepos({ locale, selectedTech, onReset, repos, loading, error }: UseDadgReposState & {
  locale: Locale;
  selectedTech: string | null;
  onReset: () => void;
}) {
  const [sort, setSort] = useState<'recent' | 'stars'>('recent');
  const copy = SITE_COPY[locale].projects;
  const ru = locale === 'ru';
  const tech = TECH_STACK.find(({ id }) => id === selectedTech);
  const recentRepos = [...repos].sort(compareReposByActivity);
  const latestRepo = recentRepos[0];
  const totalStars = repos.reduce((total, repo) => total + repo.stargazers_count, 0);
  const matchingRepos = tech
    ? recentRepos.filter(({ language, name, description, topics }) =>
        tech.repoKeywords.test(`${language ?? ''} ${name.replace(/_/g, ' ')} ${description ?? ''} ${topics.join(' ')}`),
      )
    : recentRepos;
  if (sort === 'stars') {
    matchingRepos.sort((a, b) => b.stargazers_count - a.stargazers_count || compareReposByActivity(a, b));
  }
  const emptyMessage = tech ? (ru ? 'По этому фильтру репозиториев нет.' : 'No repos match this filter.') : copy.repoEmpty;

  return (
    <section>
      <h3 className="mb-4 font-display text-lg font-bold uppercase tracking-wider text-ink/80">
        {copy.openSourceTitle}
      </h3>
      {latestRepo && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-line/60 bg-void/60 px-3 py-2">
          <p className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-ink/80">
            <span>{repos.length} {ru ? 'реп.' : 'repos'}</span>
            <span>{totalStars} ★</span>
            <span className="min-w-0 break-words">
              {ru ? 'Последний пуш' : 'Latest push'} · <span className="text-neon">{latestRepo.name}</span> ·{' '}
              {formatUpdatedAt(getRepoActivity(latestRepo), locale)}
            </span>
          </p>
          <div role="group" aria-label={ru ? 'Сортировка' : 'Sort repositories'} className="flex gap-1">
            <button type="button" className={`top-pill ${sort === 'recent' ? 'is-active' : ''}`} aria-pressed={sort === 'recent'} onClick={() => setSort('recent')}>
              {ru ? 'Свежие' : 'Recent'}
            </button>
            <button type="button" className={`top-pill ${sort === 'stars' ? 'is-active' : ''}`} aria-pressed={sort === 'stars'} onClick={() => setSort('stars')}>
              {ru ? 'По ★' : 'Stars'}
            </button>
          </div>
        </div>
      )}
      {tech && (
        <div className="repo-filter">
          <span>{tech.name[locale]}</span>
          <button type="button" onClick={onReset}>{ru ? 'Сбросить' : 'Reset'}</button>
        </div>
      )}
      {matchingRepos.length > 0 ? (
        <div className="space-y-3">
          {matchingRepos.map((repo) => <RepoCard key={repo.id} repo={repo} locale={locale} />)}
        </div>
      ) : (
        <p role="status" className="status-panel">{loading ? copy.repoLoading : error ? copy.repoError : emptyMessage}</p>
      )}
      <div className="mt-8 text-center">
        <a className="inline-flex items-center gap-2 text-sm font-semibold text-neon hover:underline" href={SITE_LINKS.github}>
          {copy.viewAll}
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
