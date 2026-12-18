import { ChevronRight, Github, ToggleLeft, ToggleRight } from 'lucide-react';
import { SITE_COPY, SITE_LINKS } from '../config/site';
import type { Locale } from '../i18n/locale';

type HeroProps = {
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  ogreMode: boolean;
  onToggleOgreMode: () => void;
};

export function Hero({
  locale,
  onChangeLocale,
  ogreMode,
  onToggleOgreMode,
}: HeroProps) {
  const copy = SITE_COPY[locale];

  return (
    <section className="hero-grid relative overflow-hidden border border-line/80 px-5 py-20 text-center shadow-neon sm:px-8 md:py-28">
      <div className="pixel-corners" aria-hidden="true" />
      <div
        className="lang-switch"
        role="group"
        aria-label={copy.hero.langSwitchLabel}
      >
        <button
          type="button"
          className={`lang-switch-btn ${locale === 'en' ? 'is-active' : ''}`}
          aria-pressed={locale === 'en'}
          onClick={() => onChangeLocale('en')}
        >
          EN
        </button>
        <button
          type="button"
          className={`lang-switch-btn ${locale === 'ru' ? 'is-active' : ''}`}
          aria-pressed={locale === 'ru'}
          onClick={() => onChangeLocale('ru')}
        >
          RU
        </button>
      </div>
      <div className="relative z-10 mx-auto max-w-4xl">
        <img
          className="mx-auto mb-8 h-32 w-32 rounded-md border border-neon/60 object-cover shadow-neon sm:h-40 sm:w-40"
          src="/assets/hero-logo.png"
          alt={copy.hero.logoAlt}
          width="160"
          height="160"
          fetchPriority="high"
          decoding="async"
        />
        <h1 className="font-display text-5xl font-bold leading-none text-neon sm:text-7xl md:text-8xl">
          {copy.title}
        </h1>
        <p className="mx-auto mt-8 max-w-3xl text-balance font-mono text-xl font-semibold leading-relaxed text-ink/90 sm:text-2xl">
          {copy.subtitle}
        </p>
        <p className="mt-5 font-mono text-base text-ink/70 sm:text-lg">
          {copy.supporting}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a className="btn btn-primary" href={SITE_LINKS.github}>
            <Github className="h-5 w-5" />
            {copy.hero.github}
          </a>
          <a className="btn btn-secondary" href="#projects">
            {copy.hero.projects}
            <ChevronRight className="h-5 w-5" />
          </a>
          <button
            className="btn btn-meme"
            type="button"
            onClick={onToggleOgreMode}
            aria-pressed={ogreMode}
          >
            {ogreMode ? (
              <ToggleRight className="h-5 w-5" />
            ) : (
              <ToggleLeft className="h-5 w-5" />
            )}
            {copy.hero.ogreMode}
          </button>
        </div>
      </div>
    </section>
  );
}
