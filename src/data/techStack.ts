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
  repoKeywords: RegExp;
};

export const TECH_STACK: TechStackItem[] = [
  { id: 'python', name: { en: 'Python', ru: 'Python' }, Icon: Code2, repoKeywords: /\b(python|fastapi|django|flask|pypi)\b/i },
  { id: 'react', name: { en: 'React', ru: 'React' }, Icon: Boxes, repoKeywords: /\b(react|next\.?js|jsx|tsx)\b/i },
  { id: 'docker', name: { en: 'Docker', ru: 'Docker' }, Icon: Container, repoKeywords: /\b(docker|dockerfile|compose|containers?|podman)\b/i },
  {
    id: 'telegram-bots',
    name: { en: 'Telegram Bots', ru: 'Telegram-боты' },
    Icon: Bot,
    repoKeywords: /\b(telegram|aiogram|telegraf|grammy|pyrogram|telethon|tg[-_][\w-]*bot)\b/i,
  },
  {
    id: 'ai-agents',
    name: { en: 'AI Agents', ru: 'AI-агенты' },
    Icon: BrainCircuit,
    repoKeywords: /\b(ai|llms?|mlx|agents?|mcp|codex|ollama|openai)\b/i,
  },
  { id: 'devops', name: { en: 'DevOps', ru: 'DevOps' }, Icon: ServerCog, repoKeywords: /\b(devops|ci|cd|deploy(?:ment)?|infra(?:structure)?|self[- ]host(?:ed|ing)?|kubernetes|ansible|terraform|docker|nginx)\b/i },
];
