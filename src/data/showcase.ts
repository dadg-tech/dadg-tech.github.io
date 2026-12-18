import type { Locale } from '../i18n/locale';

export type ShowcaseItem = {
  id: string;
  name: Record<Locale, string>;
  category: Record<Locale, string>;
  status: Record<Locale, string>;
  description: Record<Locale, string>;
  stack: string[];
  href?: string;
};

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'check-in',
    name: {
      en: 'Check-in',
      ru: 'Чек-ин',
    },
    category: {
      en: 'Product · Telegram Mini App',
      ru: 'Продукт · Telegram Mini App',
    },
    status: {
      en: 'Active',
      ru: 'В работе',
    },
    description: {
      en: 'Car garage & maintenance companion inside Telegram: track service history, fuel, expenses, and share vehicle access with family.',
      ru: 'Гараж и дневник обслуживания авто в Telegram: история ТО, заправки, аналитика расходов и совместный доступ к машине с семьёй.',
    },
    stack: ['Go', 'React', 'SQLite', 'MCP'],
  },
  {
    id: 'skazka-obo-mne',
    name: {
      en: 'Skazka obo mne',
      ru: 'Сказка обо мне',
    },
    category: {
      en: 'Product · Interactive Stories',
      ru: 'Продукт · Интерактивные книги',
    },
    status: {
      en: 'Active',
      ru: 'В работе',
    },
    description: {
      en: 'Personalized illustrated children’s stories with printable A4 companion games and interactive story customization.',
      ru: 'Персональные иллюстрированные сказки для детей с печатными играми на одном листе A4 и интерактивной настройкой сюжета.',
    },
    stack: ['TypeScript', 'Next.js', 'FastAPI', 'Cloudflare'],
  },
  {
    id: 'ai-mcp-tools',
    name: {
      en: 'AI & MCP Tooling',
      ru: 'AI и MCP-инструменты',
    },
    category: {
      en: 'Open Tools · Integrations',
      ru: 'Открытые утилиты · Интеграции',
    },
    status: {
      en: 'In Progress',
      ru: 'Развиваем',
    },
    description: {
      en: 'Local-first Model Context Protocol servers, agent workflows, and zero-friction developer utilities built for everyday use.',
      ru: 'Локальные MCP-серверы, агентные воркфлоу и удобные утилиты для разработчиков на каждый день без лишней обвязки.',
    },
    stack: ['Python', 'TypeScript', 'MCP', 'CLI'],
  },
  {
    id: 'self-hosted-infra',
    name: {
      en: 'Self-Hosted Infra',
      ru: 'Self-Hosted инфраструктура',
    },
    category: {
      en: 'Infrastructure · Automation',
      ru: 'Инфраструктура · Автоматизация',
    },
    status: {
      en: 'Lab',
      ru: 'Лаборатория',
    },
    description: {
      en: 'Pragmatic BYOC VPS deployment tooling, lightweight Telegram bots, and Docker-first automation without enterprise bloat.',
      ru: 'Прагматичный деплой на свои VPS (BYOC), лёгкие Telegram-боты и Docker-автоматизация без энтерпрайзного усложнения.',
    },
    stack: ['Python', 'Docker', 'Linux', 'GitHub Actions'],
  },
];
