import type { Locale } from '../i18n/locale';

export const SITE_LINKS = {
  github: 'https://github.com/dadg-tech',
} as const;

export const SITE_COPY: Record<
  Locale,
  {
    title: string;
    metaDescription: string;
    subtitle: string;
    supporting: string;
    hero: {
      github: string;
      projects: string;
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
      openProject: (name: string) => string;
    };
    techStack: {
      sectionTitle: string;
    };
    memeLab: {
      sectionTitle: string;
    };
    footer: string;
  }
> = {
  en: {
    title: 'DADG Labs',
    metaDescription:
      'DADG Labs: Small indie lab building AI tools, web apps, and self-hosted infra — open and accessible by default.',
    subtitle:
      'AI tools, web apps, and infra we actually want to use — open and accessible by default.',
    supporting: 'Small indie lab. We build what we like, ship fast, and keep it open.',
    hero: {
      github: 'GitHub',
      projects: 'Projects',
      ogreMode: 'Ogre Mode',
      logoAlt: 'DADG pixel pig logo',
      langSwitchLabel: 'Switch language',
    },
    projects: {
      sectionTitle: 'What We Build',
      openSourceTitle: 'Open Source Repositories',
      viewAll: 'Explore DADG Labs on GitHub',
      noDescription: 'No description yet.',
      updatedPrefix: 'Updated',
      unknownLanguage: 'Unknown',
      openOnGithub: (name) => `Open ${name} on GitHub`,
      openProject: (name) => `Open ${name}`,
    },
    techStack: {
      sectionTitle: 'Tech Stack',
    },
    memeLab: {
      sectionTitle: 'Meme Lab',
    },
    footer: 'DADG Labs — building what we like, shipping anyway.',
  },
  ru: {
    title: 'DADG Labs',
    metaDescription:
      'DADG Labs: небольшая независимая лаборатория — делаем AI-инструменты, веб-сервисы и self-hosted инфру, открыто и доступно для всех.',
    subtitle:
      'AI-инструменты, веб-сервисы и инфра, которыми хочется пользоваться самим — открыто и доступно для всех.',
    supporting:
      'Маленькая инди-лаба. Делаем то, что нравится, быстро выкатываем и делимся кодом.',
    hero: {
      github: 'GitHub',
      projects: 'Проекты',
      ogreMode: 'Огр-режим',
      logoAlt: 'Пиксельный логотип DADG',
      langSwitchLabel: 'Переключить язык',
    },
    projects: {
      sectionTitle: 'Что мы делаем',
      openSourceTitle: 'Открытые репозитории',
      viewAll: 'Смотреть DADG Labs на GitHub',
      noDescription: 'Описание пока не добавлено.',
      updatedPrefix: 'Обновлено',
      unknownLanguage: 'Не указан',
      openOnGithub: (name) => `Открыть ${name} на GitHub`,
      openProject: (name) => `Открыть ${name}`,
    },
    techStack: {
      sectionTitle: 'Технологии',
    },
    memeLab: {
      sectionTitle: 'Мем-лаба',
    },
    footer: 'DADG Labs — делаем то, что нравится, и всё равно выкатываем в прод.',
  },
};
