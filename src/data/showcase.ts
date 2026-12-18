import type { Locale } from '../i18n/locale';
import type { TaskTabId } from '../lib/tabs';

export type ShowcaseItem = {
  id: string;
  tab: TaskTabId;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  platform: Record<Locale, string>;
  status: Record<Locale, string>;
  href?: string;
  installCmd?: string;
  ctaLabel?: Record<Locale, string>;
  techSummary: Record<Locale, string>;
  stack: string[];
};

const active = { en: 'Active', ru: 'В работе' };

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'check-in',
    tab: 'everyday',
    name: { en: 'Check-in', ru: 'Чек-ин' },
    description: {
      en: 'Car garage in Telegram: fuel, service history, expenses, and family access.',
      ru: 'Дневник авто в Telegram: заправки, ТО, расходы и общий доступ для семьи.',
    },
    platform: { en: 'Telegram', ru: 'Telegram' },
    status: active,
    techSummary: {
      en: 'Telegram Mini App on Go + SQLite with MCP support.',
      ru: 'Telegram Mini App на Go и SQLite с поддержкой MCP.',
    },
    stack: ['Go', 'React', 'SQLite', 'MCP'],
    href: 'https://dadg-tech.github.io/checkin-mcp/',
    ctaLabel: { en: 'Connect via MCP', ru: 'Подключить к AI (MCP)' },
  },
  {
    id: 'skazka-obo-mne',
    tab: 'everyday',
    name: { en: 'Skazka obo mne', ru: 'Сказка обо мне' },
    description: {
      en: 'Personalized illustrated stories for kids with printable A4 games.',
      ru: 'Персональные иллюстрированные сказки для детей и игры на одном листе A4.',
    },
    platform: { en: 'Web & A4', ru: 'Веб и A4' },
    status: active,
    techSummary: {
      en: 'Next.js frontend, FastAPI backend, Cloudflare.',
      ru: 'Фронтенд на Next.js, бэкенд на FastAPI, Cloudflare.',
    },
    stack: ['TypeScript', 'Next.js', 'FastAPI', 'Cloudflare'],
  },
  {
    id: 'local-ai-macos',
    installCmd: 'git clone https://github.com/dadg-tech/handy-ru-mlx.git',
    tab: 'mac',
    name: { en: 'Local AI & macOS', ru: 'Локальный ИИ и macOS' },
    description: {
      en: 'Offline voice dictation (handy-ru-mlx) and local model monitor (LocalLLMBar).',
      ru: 'Офлайн-диктовка handy-ru-mlx и монитор локальных моделей LocalLLMBar.',
    },
    platform: { en: 'Apple Silicon', ru: 'Apple Silicon' },
    status: active,
    techSummary: {
      en: 'On-device MLX transcription and native Swift menu bar app.',
      ru: 'Распознавание речи локально через MLX и нативная утилита на Swift.',
    },
    stack: ['Swift', 'Python', 'MLX', 'Apple Silicon'],
    href: 'https://dadg-tech.github.io/handy-ru-mlx/',
    ctaLabel: { en: 'Setup guide', ru: 'Как установить' },
  },
  {
    id: 'local-kb-suite',
    installCmd: 'git clone https://github.com/dadg-tech/local-kb.git',
    tab: 'developers',
    name: { en: 'local-kb & Agent Suite', ru: 'local-kb и агентные CLI' },
    description: {
      en: 'Cross-repo knowledge search and zero-dependency CLI tools for AI agents.',
      ru: 'Поиск по заметкам разных репозиториев и набор CLI-утилит для AI-агентов.',
    },
    platform: { en: 'CLI & MCP', ru: 'CLI и MCP' },
    status: active,
    techSummary: {
      en: 'SQLite FTS + vector search over CLI and MCP stdio.',
      ru: 'Полнотекстовый и векторный поиск в SQLite через CLI и MCP.',
    },
    stack: ['Node.js', 'SQLite', 'Python', 'MCP'],
    href: 'https://github.com/dadg-tech/local-kb',
    ctaLabel: { en: 'GitHub', ru: 'Открыть на GitHub' },
  },
  {
    id: 'ai-mcp-tools',
    installCmd: 'git clone https://github.com/dadg-tech/vkusvill-codex-marketplace.git',
    tab: 'developers',
    name: { en: 'MCP & Codex Plugins', ru: 'MCP и плагины Codex' },
    description: {
      en: 'MCP integrations for Check-in garage records and VkusVill grocery carts.',
      ru: 'MCP-интеграции для записей Чек-ина и сравнения корзины во ВкусВилле.',
    },
    platform: { en: 'MCP & Codex', ru: 'MCP и Codex' },
    status: active,
    techSummary: {
      en: 'Codex plugin backed by an MCP server for catalog search and cart links.',
      ru: 'Плагин Codex с MCP-сервером для поиска по каталогу и ссылок на корзину.',
    },
    stack: ['Go', 'TypeScript', 'Codex', 'MCP'],
    href: 'https://github.com/dadg-tech/vkusvill-codex-marketplace#установка-через-codex',
    ctaLabel: { en: 'Install plugin (RU guide)', ru: 'Установить плагин' },
  },
  {
    id: 'self-hosted-infra',
    installCmd: 'git clone https://github.com/dadg-tech/tg-support-bot.git && cd tg-support-bot && docker compose up -d',
    tab: 'developers',
    name: { en: 'Self-Hosted Infra', ru: 'Self-Hosted инфра' },
    description: {
      en: 'Lightweight Telegram support bot (tg-support-bot) running on your own VPS.',
      ru: 'Лёгкий Telegram-бот поддержки tg-support-bot в Docker на своём VPS.',
    },
    platform: { en: 'VPS & Docker', ru: 'VPS и Docker' },
    status: { en: 'Lab', ru: 'Лаба' },
    techSummary: {
      en: 'Go bot in Docker Compose with a persistent SQLite volume.',
      ru: 'Бот на Go в Docker Compose с постоянным томом SQLite.',
    },
    stack: ['Go', 'SQLite', 'Docker', 'GitHub Actions'],
    href: 'https://github.com/dadg-tech/tg-support-bot#quick-start-with-docker-compose',
    ctaLabel: { en: 'Deploy guide', ru: 'Как развернуть' },
  },
];
