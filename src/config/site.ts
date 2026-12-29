import type { Locale } from '../i18n/locale';
import type { TaskTabId } from '../lib/tabs';

export const SITE_ORIGIN = 'https://dev.dadg.ru';

export const SITE_LINKS = {
  github: 'https://github.com/dadg-tech',
} as const;

export const SITE_COPY: Record<
  Locale,
  {
    title: string;
    pageTitle: string;
    metaDescription: string;
    subtitle: string;
    hero: {
      explore: string;
      developers: string;
      ogreMode: string;
      logoAlt: string;
      langSwitchLabel: string;
    };
    projects: {
      sectionTitle: string;
      openSourceTitle: string;
      viewAll: string;
      noDescription: string;
      updatedPrefix: string;
      unknownLanguage: string;
      openOnGithub: (name: string) => string;
      tabs: Record<TaskTabId, { label: string; description: string }>;
      disclosure: string;
      repoLoading: string;
      repoError: string;
      repoEmpty: string;
    };
    techStack: {
      sectionTitle: string;
    };
    footer: string;
  }
> = {
  en: {
    title: 'DADG Labs',
    pageTitle: 'DADG Labs — Open-Source macOS, Local AI & Developer Tools',
    metaDescription: 'DADG Labs builds open-source macOS apps (ShotSnap, LocalLLMBar), offline Apple Silicon voice dictation (handy-ru-mlx), Check-in car log, and MCP developer tools.',
    subtitle: 'We just build what we enjoy — and keep it open.',
    hero: {
      explore: 'Apps',
      developers: 'Developers',
      ogreMode: 'Ogre Mode',
      logoAlt: 'DADG pixel pig logo',
      langSwitchLabel: 'Switch language',
    },
    projects: {
      sectionTitle: 'What We Build',
      openSourceTitle: 'Open Source',
      viewAll: 'All repos on GitHub',
      noDescription: 'No description yet.',
      updatedPrefix: 'Updated',
      unknownLanguage: 'Unknown',
      openOnGithub: (name) => `Open ${name} on GitHub`,
      tabs: {
        everyday: { label: 'Everyday', description: 'Car log & stories' },
        mac: { label: 'On Mac', description: 'Screenshots, voice & local AI' },
        developers: { label: 'Developers', description: 'CLI, MCP & bots' },
      },
      disclosure: 'Under the hood',
      repoLoading: 'Loading repositories…',
      repoError: 'Repositories are temporarily unavailable.',
      repoEmpty: 'No repositories to display.',
    },
    techStack: {
      sectionTitle: 'Tech Stack',
    },
    footer: 'DADG Labs — building what we like, shipping anyway.',
  },
  ru: {
    title: 'DADG Labs',
    pageTitle: 'DADG Labs — Open-source приложения для macOS, локальный ИИ и инструменты разработчика',
    metaDescription: 'DADG Labs делает open-source приложения для macOS (ShotSnap, LocalLLMBar), офлайн-диктовку на Apple Silicon (handy-ru-mlx), автодневник Чек-ин и MCP-инструменты.',
    subtitle: 'Просто делаем в кайф то, что нравится — и делимся кодом.',
    hero: {
      explore: 'Сервисы',
      developers: 'Разработчикам',
      ogreMode: 'Огр-режим',
      logoAlt: 'Пиксельный логотип DADG',
      langSwitchLabel: 'Переключить язык',
    },
    projects: {
      sectionTitle: 'Что мы делаем',
      openSourceTitle: 'Открытый код',
      viewAll: 'Все репозитории на GitHub',
      noDescription: 'Описание пока не добавлено.',
      updatedPrefix: 'Обновлено',
      unknownLanguage: 'Не указан',
      openOnGithub: (name) => `Открыть ${name} на GitHub`,
      tabs: {
        everyday: { label: 'На каждый день', description: 'Авто и сказки' },
        mac: { label: 'На Mac', description: 'Скриншоты, голос и локальный ИИ' },
        developers: { label: 'Разработчикам', description: 'CLI, MCP и боты' },
      },
      disclosure: 'Под капотом',
      repoLoading: 'Загружаем репозитории…',
      repoError: 'Репозитории временно недоступны.',
      repoEmpty: 'Нет репозиториев для отображения.',
    },
    techStack: {
      sectionTitle: 'Технологии',
    },
    footer: 'DADG Labs — делаем то, что нравится, и всё равно выкатываем в прод.',
  },
};
