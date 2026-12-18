import { SITE_COPY } from '../config/site';
import { TECH_STACK } from '../data/techStack';
import type { Locale } from '../i18n/locale';
import { SectionTitle } from './SectionTitle';

type TechStackProps = {
  locale: Locale;
  selectedTech: string | null;
  onToggleTech: (id: string) => void;
};

export function TechStack({ locale, selectedTech, onToggleTech }: TechStackProps) {
  return (
    <section>
      <SectionTitle>{SITE_COPY[locale].techStack.sectionTitle}</SectionTitle>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {TECH_STACK.map(({ id, name, Icon }) => (
          <button
            type="button"
            className="stack-card"
            key={id}
            id={`tech-filter-${id}`}
            aria-pressed={selectedTech === id}
            onClick={() => onToggleTech(id)}
          >
            <Icon className="h-10 w-10 text-neon" strokeWidth={1.8} aria-hidden="true" />
            <span>{name[locale]}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
