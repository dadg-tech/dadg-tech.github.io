import { useEffect, useRef, useState } from 'react';
import type { GitHubRepo } from './api/github';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { OgreDancer } from './components/OgreDancer';
import { Projects } from './components/Projects';
import { useAudioBeat } from './hooks/useAudioBeat';
import { useDadgRepos } from './hooks/useDadgRepos';
import { SITE_COPY } from './config/site';
import {
  getInitialLocale,
  getLocaleHref,
  persistLocale,
  type Locale,
} from './i18n/locale';
import { getInitialTaskTab, syncTaskTabToUrl, type TaskTabId } from './lib/tabs';

const AUDIO_VOLUME = 0.32;

type AppProps = {
  initialLocale?: Locale;
  initialRepos?: GitHubRepo[];
};

export function App({ initialLocale, initialRepos }: AppProps = {}) {
  const [ogreMode, setOgreMode] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicMuted, setMusicMuted] = useState(false);
  const [locale, setLocale] = useState<Locale>(() => getInitialLocale(initialLocale));
  const [activeTab, setActiveTab] = useState<TaskTabId>('everyday');

  const [paletteOpen, setPaletteOpen] = useState(false);
  const { repos, loading, error } = useDadgRepos(initialRepos);
  const { heroRef, prepareAudio } = useAudioBeat(ogreMode && musicPlaying);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    function handlePaletteShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && (event.code === 'KeyK' || event.key.toLowerCase() === 'k')) {
        event.preventDefault();
        if (!event.repeat) setPaletteOpen((open) => !open);
      }
    }

    window.addEventListener('keydown', handlePaletteShortcut);
    return () => window.removeEventListener('keydown', handlePaletteShortcut);
  }, []);

  useEffect(() => {
    setActiveTab(getInitialTaskTab());
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setActiveTab(getInitialTaskTab());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    persistLocale(locale);
    document.documentElement.lang = locale;
    document.title = SITE_COPY[locale].pageTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', SITE_COPY[locale].metaDescription);
    }
  }, [locale]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  function selectTab(tab: TaskTabId) {
    setActiveTab(tab);
    syncTaskTabToUrl(tab);
  }

  function ensureAudio() {
    if (!audioRef.current) {
      const audio = new Audio('/assets/shrekophone.mp3');
      audio.loop = true;
      audio.volume = AUDIO_VOLUME;
      audio.preload = 'none';
      audio.addEventListener('playing', () => setMusicPlaying(true));
      audio.addEventListener('pause', () => setMusicPlaying(false));
      audio.addEventListener('error', () => setMusicPlaying(false));
      audioRef.current = audio;
    }
    return audioRef.current;
  }

  function startMusic() {
    const audio = ensureAudio();
    prepareAudio(audio);
    setMusicMuted(false);
    void audio.play().catch(() => {});
  }

  function stopMusic(userMuted = false) {
    audioRef.current?.pause();
    setMusicPlaying(false);
    if (userMuted) setMusicMuted(true);
  }

  function handleToggleMusic() {
    if (audioRef.current && !audioRef.current.paused) {
      stopMusic(true);
    } else {
      startMusic();
    }
  }

  function handleToggleOgreMode() {
    setOgreMode(!ogreMode);
    if (ogreMode) {
      stopMusic();
    } else if (!musicMuted && (!audioRef.current || audioRef.current.paused)) {
      startMusic();
    }
  }

  function handleChangeLocale(nextLocale: Locale) {
    if (nextLocale === locale) return;
    persistLocale(nextLocale);
    window.location.assign(getLocaleHref(nextLocale));
  }

  return (
    <main
      ref={heroRef}
      className={`relative min-h-screen text-ink ${ogreMode ? 'ogre-mode' : 'bg-void'}`}
    >
      {ogreMode && <OgreDancer audioRef={audioRef} />}
      <div className="scanline" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-12 px-4 py-4 sm:px-6 lg:px-8">
        <Hero
          locale={locale}
          onOpenPalette={() => setPaletteOpen(true)}
          onSelectDevelopers={() => selectTab('developers')}
          ogreMode={ogreMode}
          onToggleOgreMode={handleToggleOgreMode}
          musicPlaying={musicPlaying}
          onToggleMusic={handleToggleMusic}
        />
        <Projects
          locale={locale}
          activeTab={activeTab}
          onChangeTab={selectTab}
          repos={repos}
          loading={loading}
          error={error}
        />
      </div>
      <Footer locale={locale} />
      <CommandPalette
        open={paletteOpen}
        locale={locale}
        repos={repos}
        musicPlaying={musicPlaying}
        onClose={() => setPaletteOpen(false)}
        onToggleOgreMode={handleToggleOgreMode}
        onToggleMusic={handleToggleMusic}
        onChangeLocale={handleChangeLocale}
        onSelectProject={(tab) => {
          selectTab(tab);
          document.getElementById('projects')?.scrollIntoView();
        }}
      />
    </main>
  );
}
