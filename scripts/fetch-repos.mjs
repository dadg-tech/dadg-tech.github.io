import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const REPOS_URL = 'https://api.github.com/orgs/dadg-tech/repos?per_page=100';
const HIDDEN_REPOS = new Set(['.github', 'dadg-tech.github.io', 'meowair', 'bot-docs']);
const dataDir = new URL('../public/data/', import.meta.url);
const snapshot = new URL('repos.json', dataDir);

function sanitizeHomepage(homepage) {
  if (typeof homepage !== 'string' || !/^https?:\/\//i.test(homepage.trim())) return null;
  try {
    const url = new URL(homepage.trim());
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    if (url.hostname === 'dadg-tech.github.io') {
      return `https://dev.dadg.ru${url.pathname}${url.search}${url.hash}`;
    }
    return url.href;
  } catch {
    return null;
  }
}

async function fetchRepos() {
  const headers = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const response = await fetch(REPOS_URL, { headers, signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);

  const repos = await response.json();
  return repos
    .filter((repo) => !repo.fork && !repo.private && !HIDDEN_REPOS.has(repo.name))
    .map(({
      id, name, description, html_url, homepage, fork, language,
      stargazers_count, updated_at, pushed_at, topics = [],
    }) => ({
      id, name, description, html_url, homepage: sanitizeHomepage(homepage), fork, language,
      stargazers_count, updated_at, pushed_at, topics,
    }))
    .sort((a, b) =>
      Date.parse(b.pushed_at || b.updated_at) - Date.parse(a.pushed_at || a.updated_at) || a.id - b.id,
    );
}

async function main() {
  let repos;
  try {
    repos = await fetchRepos();
  } catch (error) {
    if (!existsSync(snapshot)) throw error;
    const existing = JSON.parse(await readFile(snapshot, 'utf8'));
    const sanitized = Array.isArray(existing.repos)
      ? existing.repos.map((repo) => ({ ...repo, homepage: sanitizeHomepage(repo.homepage) }))
      : [];
    await writeFile(snapshot, JSON.stringify({ ...existing, repos: sanitized }, null, 2) + '\n');
    console.warn(`Keeping existing repo snapshot (${error.message}).`);
    return;
  }

  await mkdir(dataDir, { recursive: true });
  await writeFile(snapshot, JSON.stringify({ generatedAt: new Date().toISOString(), repos }, null, 2) + '\n');
  console.log(`Saved GitHub snapshot with ${repos.length} repositories.`);
}

await main();
