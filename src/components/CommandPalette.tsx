import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { GitHubRepo } from '../api/github';
import { SITE_COPY, SITE_LINKS } from '../config/site';
import { SHOWCASE_ITEMS } from '../data/showcase';
import type { Locale } from '../i18n/locale';
import type { TaskTabId } from '../lib/tabs';

type CommandPaletteProps = {
  open: boolean;
  locale: Locale;
  repos: GitHubRepo[];
  musicPlaying: boolean;
  onClose: () => void;
  onToggleOgreMode: () => void;
  onToggleMusic: () => void;
  onChangeLocale: (locale: Locale) => void;
  onSelectProject: (tab: TaskTabId) => void;
};

type Command = {
  id: string;
  label: string;
  keywords: string;
  hint?: string;
  run: () => void;
};

export function CommandPalette({
  open,
  locale,
  repos,
  musicPlaying,
  onClose,
  onToggleOgreMode,
  onToggleMusic,
  onChangeLocale,
  onSelectProject,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<string | null>(null);
  const ru = locale === 'ru';
  const label = ru ? 'Команды' : 'Commands';
  const commands: Command[] = [
    { id: 'ogre', label: ru ? 'Переключить огр-режим' : 'Toggle Ogre Mode', keywords: 'ogre шрек shrek', run: onToggleOgreMode },
    {
      id: 'music',
      label: musicPlaying
        ? (ru ? 'Пауза Шрекофона' : 'Pause Shrekophone')
        : (ru ? 'Включить Шрекофон' : 'Play Shrekophone'),
      keywords: 'music audio музыка звук',
      run: onToggleMusic,
    },
    { id: 'language', label: ru ? 'Переключить на EN' : 'Switch to RU', keywords: 'language язык en ru', run: () => onChangeLocale(ru ? 'en' : 'ru') },
    { id: 'github', label: ru ? 'Открыть GitHub' : 'Open GitHub org', keywords: 'dadg-tech', run: () => window.location.assign(SITE_LINKS.github) },
    ...SHOWCASE_ITEMS.map((item) => ({
      id: item.id,
      label: item.name[locale],
      keywords: [item.id, item.name.en, item.name.ru, item.description[locale], ...item.stack, SITE_COPY[locale].projects.tabs[item.tab].label].join(' '),
      run: () => onSelectProject(item.tab),
    })),
    ...repos.map((repo) => ({
      id: `repo-${repo.id}`,
      label: repo.name,
      keywords: [repo.description, repo.language, ...repo.topics].join(' '),
      hint: [repo.language, repo.stargazers_count > 0 ? `★ ${repo.stargazers_count}` : null]
        .filter(Boolean).join(' · '),
      run: () => {
        const popup = window.open(repo.html_url, '_blank');
        if (popup) {
          popup.opener = null;
        } else {
          window.location.assign(repo.html_url);
        }
      },
    })),
  ];
  const terms = query.toLowerCase().trim().split(/\s+/);
  const matches = commands.filter(({ label, keywords }) => {
    const searchable = `${label} ${keywords}`.toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });
  const activeIndex = Math.max(0, matches.findIndex((command) => command.id === activeId));
  const activeCommand = matches[activeIndex];
  const activeOptionId = activeCommand ? `command-${activeCommand.id}` : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) {
      setQuery('');
      setActiveId(null);
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!open && dialog?.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (open && activeOptionId) {
      document.getElementById(activeOptionId)?.scrollIntoView({ block: 'nearest' });
    }
  }, [open, activeOptionId]);

  function runCommand(command: Command) {
    dialogRef.current?.close();
    onClose();
    command.run();
  }

  function handleSearchKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || matches.length === 0) return;

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const nextIndex = (activeIndex + direction + matches.length) % matches.length;
      setActiveId(matches[nextIndex]?.id ?? null);
    } else if (event.key === 'Enter' && activeCommand) {
      event.preventDefault();
      runCommand(activeCommand);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="command-palette"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="command-panel">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-haspopup="listbox"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls="command-results"
            aria-activedescendant={activeOptionId}
            aria-label={label}
            placeholder={ru ? 'Поиск команд…' : 'Search commands…'}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveId(null);
            }}
            onKeyDown={handleSearchKey}
            className="command-search"
          />
          <button type="button" className="top-pill" aria-label={ru ? 'Закрыть' : 'Close'} onClick={onClose}>×</button>
        </div>
        <ul className="command-results" id="command-results" role="listbox" aria-label={label}>
          {open && matches.map((command) => (
            <li
              key={command.id}
              id={`command-${command.id}`}
              role="option"
              aria-selected={command.id === activeCommand?.id}
              onClick={() => runCommand(command)}
            >
              <span className="min-w-0 break-words">{command.label}</span>
              {command.hint && <span className="shrink-0 text-xs text-ink/70">{command.hint}</span>}
            </li>
          ))}
        </ul>
        {open && matches.length === 0 && (
          <p role="status" className="px-2 py-3 text-sm text-ink/80">
            {ru ? 'Ничего не найдено.' : 'No commands found.'}
          </p>
        )}
      </div>
    </dialog>
  );
}
