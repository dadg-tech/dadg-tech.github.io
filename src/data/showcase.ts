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
    href: 'https://dadg-tech.github.io/checkin-mcp/',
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
    id: 'local-ai-macos',
    name: {
      en: 'Local AI & macOS',
      ru: 'Локальный AI и macOS',
    },
    category: {
      en: 'Open Source · Apple Silicon',
      ru: 'Open Source · Apple Silicon',
    },
    status: {
      en: 'Active',
      ru: 'В работе',
    },
    description: {
      en: 'Native Apple Silicon tools for local models: LocalLLMBar menu bar monitor, handy-ru-mlx offline voice dictation, and modern macOS dotfiles.',
      ru: 'Нативные утилиты под Apple Silicon для локальных моделей: монитор LocalLLMBar, офлайн-диктовка handy-ru-mlx и современные dotfiles.',
    },
    stack: ['Swift', 'Python', 'MLX', 'Apple Silicon'],
    href: 'https://dadg-tech.github.io/handy-ru-mlx/',
  },
  {
    id: 'local-kb-suite',
    name: {
      en: 'local-kb & Agent Suite',
      ru: 'local-kb и агентные CLI',
    },
    category: {
      en: 'Open Tools · Knowledge & CLI',
      ru: 'Открытые утилиты · Знания и CLI',
    },
    status: {
      en: 'Active',
      ru: 'В работе',
    },
    description: {
      en: 'Multi-repo knowledge base (local-kb, kb-studio, kb-voice, kb-drift-check, kb-digest) plus zero-dependency agent CLIs: sync-harnesses, ai-usage-report, stack-run.',
      ru: 'Локальная база знаний по репам (local-kb, kb-studio, kb-voice, kb-drift-check, kb-digest) и zero-dependency CLI для AI-агентов: sync-harnesses, ai-usage-report, stack-run.',
    },
    stack: ['Node.js', 'SQLite', 'Python', 'MCP'],
    href: 'https://github.com/dadg-tech/local-kb',
  },
  {
    id: 'ai-mcp-tools',
    name: {
      en: 'MCP & Codex Plugins',
      ru: 'MCP и плагины Codex',
    },
    category: {
      en: 'Open Tools · Integrations',
      ru: 'Открытые утилиты · Интеграции',
    },
    status: {
      en: 'Active',
      ru: 'В работе',
    },
    description: {
      en: 'Local-first Model Context Protocol servers and Codex plugins built for real daily workflows — from Check-in garage records to VkusVill cart comparison.',
      ru: 'Локальные MCP-серверы и плагины для Codex под реальные бытовые задачи — от гаража Check-in до сравнения цен и корзины во ВкусВилле.',
    },
    stack: ['Go', 'TypeScript', 'Codex', 'MCP'],
    href: 'https://dadg-tech.github.io/vkusvill-codex-marketplace/',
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
      en: 'Pragmatic BYOC VPS deployment tooling, lightweight Telegram bots (tg-support-bot), and Docker-first automation without enterprise bloat.',
      ru: 'Прагматичный деплой на свои VPS (BYOC), лёгкие Telegram-боты (tg-support-bot) и Docker-автоматизация без энтерпрайзного усложнения.',
    },
    stack: ['Go', 'Python', 'Docker', 'GitHub Actions'],
    href: 'https://github.com/dadg-tech/tg-support-bot',
  },
];
