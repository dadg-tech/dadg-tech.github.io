import { useEffect, useRef, useState } from 'react';
import { ChevronRight, ToggleLeft, ToggleRight, Volume2, VolumeX } from 'lucide-react';
import { SITE_COPY } from '../config/site';
import type { Locale } from '../i18n/locale';

const PIG_LINES = {
  en: ['> oink to prod', '> works on my machine', '> 0 bugs (untested)', '> ship it and see', '> open code, clear conscience'],
  ru: ['> хрюк в прод', '> локально работает', '> 0 багов (не проверяли)', '> выкатим и посмотрим', '> код открыт, совесть чиста'],
};

type HeroProps = {
  locale: Locale;
  onOpenPalette: () => void;
  onChangeLocale: (locale: Locale) => void;
  onSelectDevelopers: () => void;
  ogreMode: boolean;
  onToggleOgreMode: () => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
};

export function Hero({
  locale,
  onOpenPalette,
  onChangeLocale,
  onSelectDevelopers,
  ogreMode,
  onToggleOgreMode,
  musicPlaying,
  onToggleMusic,
}: HeroProps) {
  const copy = SITE_COPY[locale];
  const [pigLine, setPigLine] = useState<number | null>(null);
  const nextPigLine = useRef(0);
  const pigTimer = useRef(0);
  const pigAnimation = useRef<Animation | null>(null);

  useEffect(() => () => {
    window.clearTimeout(pigTimer.current);
    pigAnimation.current?.cancel();
  }, []);

  function handlePigClick(button: HTMLButtonElement) {
    window.clearTimeout(pigTimer.current);
    setPigLine(nextPigLine.current);
    nextPigLine.current = (nextPigLine.current + 1) % PIG_LINES[locale].length;
    pigTimer.current = window.setTimeout(() => setPigLine(null), 2600);

    pigAnimation.current?.cancel();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pigAnimation.current = button.animate(
        [
          { transform: 'translateY(0) scale(0.97)' },
          { transform: 'translateY(-6px) scale(1.06)', offset: 0.45 },
          { transform: 'translateY(0) scale(1)' },
        ],
        { duration: 300, easing: 'ease-out' },
      );
    }
  }

  return (
    <section className="hero-grid relative overflow-hidden border border-line/80 px-5 py-20 text-center shadow-neon sm:px-8 md:py-24">
      <div className="pixel-corners" aria-hidden="true" />

      <div className="hero-controls-left">
        <button
          type="button"
          className={`top-pill top-pill-ogre ${ogreMode ? 'is-active' : ''}`}
          aria-pressed={ogreMode}
          onClick={onToggleOgreMode}
        >
          {ogreMode ? (
            <ToggleRight className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ToggleLeft className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{copy.hero.ogreMode}</span>
        </button>
        <button
          type="button"
          className={`top-pill ${musicPlaying ? 'is-active' : ''}`}
          aria-pressed={musicPlaying}
          aria-label={
            musicPlaying
              ? locale === 'ru'
                ? 'Выключить звук'
                : 'Mute music'
              : locale === 'ru'
                ? 'Включить Шрекофон'
                : 'Play Shrekophone'
          }
          title={musicPlaying ? 'Mute' : 'Shrekophone'}
          onClick={onToggleMusic}
        >
          {musicPlaying ? (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="hero-controls-right">
        <button
          type="button"
          className="top-pill command-trigger"
          aria-label={locale === 'ru' ? 'Открыть команды' : 'Open command palette'}
          aria-haspopup="dialog"
          aria-keyshortcuts="Meta+K Control+K"
          onClick={onOpenPalette}
        >
          ⌘K
        </button>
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
      </div>

      <div className="relative z-10 mx-auto max-w-3xl pt-6 sm:pt-0">
        <div className="hero-logo">
          <button
            type="button"
            className="hero-logo-button"
            aria-label={locale === 'ru' ? 'Хрюкнуть' : 'Oink'}
            onClick={(event) => handlePigClick(event.currentTarget)}
          >
            <img
              className="h-28 w-28 rounded-md border border-neon/60 object-cover shadow-neon sm:h-36 sm:w-36"
              src="/assets/hero-logo.png"
              alt={copy.hero.logoAlt}
              width="144"
              height="144"
              fetchPriority="high"
              decoding="async"
            />
          </button>
          <p className="pig-status" role="status">
            {pigLine === null ? '' : PIG_LINES[locale][pigLine]}
          </p>
        </div>
        <h1 className="font-display text-5xl font-bold leading-none text-neon sm:text-7xl md:text-8xl">
          {copy.title}
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-balance font-mono text-lg font-semibold leading-relaxed text-ink/90 sm:text-2xl">
          {copy.subtitle}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a className="btn btn-primary" href="#projects">
            {copy.hero.explore}
          </a>
          <a
            className="btn btn-secondary"
            href={`?lang=${locale}&tab=developers#projects`}
            onClick={(event) => {
              event.preventDefault();
              onSelectDevelopers();
              document.getElementById('projects')?.scrollIntoView();
            }}
          >
            {copy.hero.developers}
            <ChevronRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
