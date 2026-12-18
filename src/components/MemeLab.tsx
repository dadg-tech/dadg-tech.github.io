import { SITE_COPY } from '../config/site';
import { MEMES } from '../data/memes';
import type { Locale } from '../i18n/locale';
import { SectionTitle } from './SectionTitle';

type MemeLabProps = {
  locale: Locale;
};

export function MemeLab({ locale }: MemeLabProps) {
  return (
    <section id="ogre-mode">
      <SectionTitle>{SITE_COPY[locale].memeLab.sectionTitle}</SectionTitle>
      <div className="grid gap-4 md:grid-cols-3">
        {MEMES.map(({ id, title, copy, link, Icon }) => (
          <a className="meme-card" href={link} key={id}>
            <div className="meme-icon">
              <Icon className="h-7 w-7" strokeWidth={1.9} />
            </div>
            <div>
              <h3>{title[locale]}</h3>
              <p>{copy[locale]}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
