export type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  fork: boolean;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  pushed_at: string;
  topics: string[];
};

const REPOS_URL = 'https://api.github.com/orgs/dadg-tech/repos?per_page=100';
const CACHE_KEY = 'dadg-repos-v2';
const CACHE_TTL = 10 * 60 * 1000;
const HIDDEN_REPOS = new Set([
  '.github',
  'dadg-tech.github.io',
  'meowair',
  'bot-docs',
]);

export function getRepoActivity(repo: GitHubRepo): string {
  return repo.pushed_at || repo.updated_at;
}

export function compareReposByActivity(a: GitHubRepo, b: GitHubRepo): number {
  return Date.parse(getRepoActivity(b)) - Date.parse(getRepoActivity(a)) || a.id - b.id;
}

const LEGACY_HOST = 'dadg-tech.github.io';
const SITE_ORIGIN = 'https://dev.dadg.ru';

function normalizeHomepage(homepage: string | null): string | null {
  if (!homepage) return null;
  try {
    const url = new URL(homepage);
    if (url.hostname === LEGACY_HOST) {
      return `${SITE_ORIGIN}${url.pathname}${url.search}${url.hash}`;
    }
    return url.href;
  } catch {
    return homepage;
  }
}

function normalizeRepos(raw: unknown): GitHubRepo[] | null {
  if (!Array.isArray(raw)) return null;
  return raw
    .filter(
      (item): item is Record<string, unknown> =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as Record<string, unknown>).id === 'number' &&
        typeof (item as Record<string, unknown>).name === 'string' &&
        typeof (item as Record<string, unknown>).html_url === 'string',
    )
    .map((item) => ({
      id: item.id as number,
      name: item.name as string,
      description: typeof item.description === 'string' ? item.description : null,
      html_url: item.html_url as string,
      homepage: normalizeHomepage(typeof item.homepage === 'string' ? item.homepage : null),
      fork: Boolean(item.fork),
      language: typeof item.language === 'string' ? item.language : null,
      stargazers_count: typeof item.stargazers_count === 'number' ? item.stargazers_count : 0,
      updated_at: typeof item.updated_at === 'string' ? item.updated_at : '',
      pushed_at: typeof item.pushed_at === 'string' ? item.pushed_at : '',
      topics: Array.isArray(item.topics)
        ? item.topics.filter((topic): topic is string => typeof topic === 'string')
        : [],
    }));
}

export function getCachedRepos(): GitHubRepo[] | null {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? 'null');
    if (typeof cached?.cachedAt === 'number' && Date.now() - cached.cachedAt < CACHE_TTL) {
      return normalizeRepos(cached?.repos);
    }
  } catch {
    // Storage can be blocked or contain invalid JSON.
  }
  return null;
}

export function setCachedRepos(repos: GitHubRepo[]): void {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ cachedAt: Date.now(), repos }));
  } catch {
    // The repo list still works without storage.
  }
}

export async function fetchRepoSnapshot(signal?: AbortSignal): Promise<GitHubRepo[] | null> {
  try {
    const response = await fetch('/data/repos.json', { signal });
    if (!response.ok) return null;

    const snapshot = await response.json();
    return normalizeRepos(snapshot?.repos);
  } catch {
    return null;
  }
}

export async function fetchDadgRepos(signal?: AbortSignal): Promise<GitHubRepo[]> {
  const response = await fetch(REPOS_URL, {
    headers: {
      Accept: 'application/vnd.github+json',
    },
    signal,
  });

  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status}`);
  }

  const repos = normalizeRepos(await response.json()) ?? [];

  return repos
    .filter((repo) => !repo.fork && !HIDDEN_REPOS.has(repo.name))
    .sort(compareReposByActivity);
}
