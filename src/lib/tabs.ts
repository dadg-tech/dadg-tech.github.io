export const TASK_TAB_IDS = ['everyday', 'mac', 'developers'] as const;

export type TaskTabId = (typeof TASK_TAB_IDS)[number];

export function getInitialTaskTab(): TaskTabId {
  if (typeof window === 'undefined') return 'everyday';

  const tab = new URLSearchParams(window.location.search).get('tab');
  return TASK_TAB_IDS.find((id) => id === tab) ?? 'everyday';
}

export function syncTaskTabToUrl(tab: TaskTabId): void {
  const url = new URL(window.location.href);
  if (url.searchParams.get('tab') === tab) return;

  url.searchParams.set('tab', tab);
  window.history.replaceState(window.history.state, '', url);
}
