import { ChevronRight, ExternalLink } from 'lucide-react';
import { SITE_COPY, SITE_LINKS } from '../config/site';
import { SHOWCASE_ITEMS } from '../data/showcase';
import { useDadgRepos } from '../hooks/useDadgRepos';
import type { Locale } from '../i18n/locale';
import { RepoCard } from './RepoCard';
import { SectionTitle } from './SectionTitle';

type ProjectsProps = {
  locale: Locale;
};

export function Projects({ locale }: ProjectsProps) {
  const { repos, loading, error } = useDadgRepos();
  const copy = SITE_COPY[locale].projects;

  return (
    <section id="projects" className="scroll-mt-8">
      <SectionTitle>{copy.sectionTitle}</SectionTitle>
      <div className="grid gap-4 md:grid-cols-2">
        {SHOWCASE_ITEMS.map((item) => (
          <article key={item.id} className="project-card group items-start">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-wider text-ink/60">
                <span>{item.category[locale]}</span>
                <span className="text-line">|</span>
                <span className="text-neon">{item.status[locale]}</span>
              </div>
              <h3 className="mt-2 truncate font-display text-xl font-bold text-neon sm:text-2xl">
                {item.name[locale]}
              </h3>
              <p className="mt-3 text-sm leading-6 text-ink/72 sm:text-base">
                {item.description[locale]}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-ink/68">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-line/60 bg-void/60 px-2 py-0.5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            {item.href && (
              <a
                className="repo-link"
                href={item.href}
                aria-label={copy.openProject(item.name[locale])}
              >
                <ExternalLink className="h-5 w-5" />
              </a>
            )}
          </article>
        ))}
      </div>

      {!loading && !error && repos.length > 0 && (
        <div className="mt-10">
          <h3 className="mb-4 font-display text-lg font-bold uppercase tracking-wider text-ink/80">
            {copy.openSourceTitle}
          </h3>
          <div className="space-y-3">
            {repos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} locale={locale} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 text-center">
        <a
          className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-neon transition hover:text-ink"
          href={SITE_LINKS.github}
        >
          {copy.viewAll}
          <ChevronRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
