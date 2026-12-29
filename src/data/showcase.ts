import type { Locale } from '../i18n/locale';
import type { TaskTabId } from '../lib/tabs';

export type ShowcaseLink = {
  href: string;
  label: Record<Locale, string>;
};

export type ShowcaseItem = {
  id: string;
  tab: TaskTabId;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  platform: Record<Locale, string>;
  status: Record<Locale, string>;
  links?: ShowcaseLink[];
  installCmd?: string;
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
    links: [
      { href: 'https://drivein.dadg.ru/', label: { en: 'Open Check-in', ru: 'Открыть Чек-ин' } },
      { href: 'https://dev.dadg.ru/checkin-mcp/', label: { en: 'Connect via MCP', ru: 'Подключить к AI (MCP)' } },
    ],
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
    id: 'shotsnap',
    tab: 'mac',
    name: { en: 'ShotSnap', ru: 'ShotSnap' },
    description: {
      en: 'Pure Swift 6 + AppKit macOS screenshot and clip recorder.',
      ru: 'Скриншоты и запись клипов на macOS на чистом Swift 6 и AppKit.',
    },
    platform: { en: 'macOS', ru: 'macOS' },
    status: active,
    installCmd: 'brew install --cask dadg-tech/tap/shotsnap',
    techSummary: {
      en: 'Native AppKit capture tool installed via Homebrew cask.',
      ru: 'Нативный инструмент захвата на AppKit, устанавливается через Homebrew cask.',
    },
    stack: ['Swift', 'AppKit', 'macOS', 'Homebrew'],
    links: [
      { href: 'https://dev.dadg.ru/ShotSnap/', label: { en: 'Product page', ru: 'Страница приложения' } },
      { href: 'https://github.com/dadg-tech/ShotSnap', label: { en: 'GitHub', ru: 'GitHub' } },
    ],
  },
  {
    id: 'handy-ru-mlx',
    tab: 'mac',
    name: { en: 'handy-ru-mlx', ru: 'handy-ru-mlx' },
    description: {
      en: 'Offline Russian/English developer voice dictation on Apple Silicon with MLX.',
      ru: 'Офлайн-диктовка для разработчиков на русском и английском на Apple Silicon через MLX.',
    },
    platform: { en: 'Apple Silicon', ru: 'Apple Silicon' },
    status: active,
    installCmd: 'git clone https://github.com/dadg-tech/handy-ru-mlx.git',
    techSummary: {
      en: 'On-device Whisper transcription through MLX.',
      ru: 'Локальное распознавание речи Whisper через MLX.',
    },
    stack: ['Python', 'MLX', 'Apple Silicon', 'Whisper'],
    links: [
      { href: 'https://dev.dadg.ru/handy-ru-mlx/', label: { en: 'Setup guide', ru: 'Как установить' } },
    ],
  },
  {
    id: 'local-llm-bar',
    tab: 'mac',
    name: { en: 'LocalLLMBar', ru: 'LocalLLMBar' },
    description: {
      en: 'Native macOS Apple Silicon menubar monitor for local MLX, Ollama, llama.cpp & LM Studio models.',
      ru: 'Нативный монитор локальных моделей MLX, Ollama, llama.cpp и LM Studio в меню-баре macOS на Apple Silicon.',
    },
    platform: { en: 'macOS · Apple Silicon', ru: 'macOS · Apple Silicon' },
    status: active,
    techSummary: {
      en: 'Swift menu bar app polling local model runtimes.',
      ru: 'Приложение на Swift для строки меню, опрашивающее локальные рантаймы моделей.',
    },
    stack: ['Swift', 'macOS', 'MLX', 'Ollama'],
    links: [
      { href: 'https://github.com/dadg-tech/LocalLLMBar', label: { en: 'GitHub', ru: 'Открыть на GitHub' } },
    ],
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
    links: [
      { href: 'https://github.com/dadg-tech/local-kb', label: { en: 'GitHub', ru: 'Открыть на GitHub' } },
    ],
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
    links: [
      { href: 'https://dev.dadg.ru/vkusvill-codex-marketplace/', label: { en: 'Docs', ru: 'Страница плагина' } },
      { href: 'https://github.com/dadg-tech/vkusvill-codex-marketplace#установка-через-codex', label: { en: 'GitHub', ru: 'Установить плагин' } },
    ],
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
    links: [
      { href: 'https://github.com/dadg-tech/tg-support-bot#quick-start-with-docker-compose', label: { en: 'Deploy guide', ru: 'Как развернуть' } },
    ],
  },
];
