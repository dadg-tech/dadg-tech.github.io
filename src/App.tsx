import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MemeLab } from './components/MemeLab';
import { Projects } from './components/Projects';
import { TechStack } from './components/TechStack';
import { SITE_COPY } from './config/site';
import {
  getInitialLocale,
  persistLocale,
  type Locale,
} from './i18n/locale';

export function App() {
  const [ogreMode, setOgreMode] = useState(false);
  const [locale, setLocale] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    persistLocale(locale);
    document.documentElement.lang = locale;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', SITE_COPY[locale].metaDescription);
    }
  }, [locale]);

  return (
    <main className={`min-h-screen bg-void text-ink ${ogreMode ? 'ogre-mode' : ''}`}>
      <div className="scanline" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-4 sm:px-6 lg:px-8">
        <Hero
          locale={locale}
          onChangeLocale={setLocale}
          ogreMode={ogreMode}
          onToggleOgreMode={() => setOgreMode((value) => !value)}
        />
        <Projects locale={locale} />
        <TechStack locale={locale} />
        <MemeLab locale={locale} />
      </div>
      <Footer locale={locale} />
    </main>
  );
}
