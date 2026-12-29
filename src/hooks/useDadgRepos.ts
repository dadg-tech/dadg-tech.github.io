import { useEffect, useState } from 'react';
import {
  fetchDadgRepos,
  fetchRepoSnapshot,
  getCachedRepos,
  setCachedRepos,
  type GitHubRepo,
} from '../api/github';

export type UseDadgReposState = {
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
};

export function useDadgRepos(initialRepos?: GitHubRepo[]): UseDadgReposState {
  const [cachedRepos] = useState(() => initialRepos ?? getCachedRepos());
  const [state, setState] = useState<UseDadgReposState>(() => ({
    repos: cachedRepos ?? [],
    loading: cachedRepos === null,
    error: null,
  }));

  useEffect(() => {
    if (cachedRepos !== null) return;
    const controller = new AbortController();
    const { signal } = controller;

    async function loadRepos() {
      const snapshot = await fetchRepoSnapshot(signal);
      if (signal.aborted) return;
      if (snapshot !== null) {
        setState({ repos: snapshot, loading: false, error: null });
      }

      try {
        const repos = await fetchDadgRepos(signal);
        if (!signal.aborted) {
          setCachedRepos(repos);
          setState({ repos, loading: false, error: null });
        }
      } catch {
        if (!signal.aborted) {
          if (snapshot !== null) {
            setCachedRepos(snapshot);
          } else {
            setState({
              repos: [],
              loading: false,
              error: 'Projects are temporarily unavailable. Check GitHub directly.',
            });
          }
        }
      }
    }

    void loadRepos();
    return () => controller.abort();
  }, [cachedRepos]);

  return state;
}
