import { Disc3, Music2, ToggleRight, type LucideIcon } from 'lucide-react';
import type { Locale } from '../i18n/locale';

export type MemeItem = {
  id: string;
  title: Record<Locale, string>;
  copy: Record<Locale, string>;
  link: string;
  Icon: LucideIcon;
};

export const MEMES: MemeItem[] = [
  {
    id: 'ogre-mode',
    title: {
      en: 'Ogre Mode',
      ru: 'Огр-режим',
    },
    copy: {
      en: 'Green accents, swamp-grade confidence, zero character assets stolen.',
      ru: 'Зелёный неон, болотная уверенность и ни одного украденного ассета.',
    },
    link: '#ogre-mode',
    Icon: ToggleRight,
  },
  {
    id: 'shrekophone',
    title: {
      en: 'Shrekophone',
      ru: 'Шрекофон',
    },
    copy: {
      en: 'A deployment alarm that probably plays better than CI logs read.',
      ru: 'Звук тревоги на деплой, который звучит приятнее, чем читаются логи CI.',
    },
    link: 'https://www.youtube.com/results?search_query=shrekophone',
    Icon: Music2,
  },
  {
    id: 'rickroll',
    title: {
      en: 'Rickroll Fallback',
      ru: 'Рикролл-фолбэк',
    },
    copy: {
      en: 'When the API is down, the link still works. That is reliability.',
      ru: 'Даже когда API лежит, эта ссылка работает. Вот что такое надёжность.',
    },
    link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    Icon: Disc3,
  },
];
