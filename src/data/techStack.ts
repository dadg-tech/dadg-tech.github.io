import {
  Bot,
  Boxes,
  BrainCircuit,
  Code2,
  Container,
  ServerCog,
  type LucideIcon,
} from 'lucide-react';
import type { Locale } from '../i18n/locale';

export type TechStackItem = {
  id: string;
  name: Record<Locale, string>;
  Icon: LucideIcon;
};

export const TECH_STACK: TechStackItem[] = [
  { id: 'python', name: { en: 'Python', ru: 'Python' }, Icon: Code2 },
  { id: 'react', name: { en: 'React', ru: 'React' }, Icon: Boxes },
  { id: 'docker', name: { en: 'Docker', ru: 'Docker' }, Icon: Container },
  {
    id: 'telegram-bots',
    name: { en: 'Telegram Bots', ru: 'Telegram-боты' },
    Icon: Bot,
  },
  {
    id: 'ai-agents',
    name: { en: 'AI Agents', ru: 'AI-агенты' },
    Icon: BrainCircuit,
  },
  { id: 'devops', name: { en: 'DevOps', ru: 'DevOps' }, Icon: ServerCog },
];
