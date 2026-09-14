import { useEffect, useState } from 'react';

interface RepositorySnapshot {
  stars: number;
  forks: number;
  version: string;
}

interface CachedRepositorySnapshot extends RepositorySnapshot {
  cachedAt: number;
}

const repositoryApi = 'https://api.github.com/repos/NorbertoTaveras/lantern';
const cacheKey = 'github-repository:NorbertoTaveras/lantern';
const cacheLifetime = 15 * 60 * 1000;
const fallbackSnapshot: RepositorySnapshot = { stars: 0, forks: 0, version: 'v0.2.0' };

function readCache(): RepositorySnapshot | null {
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey) ?? 'null') as CachedRepositorySnapshot | null;
    if (!cached || Date.now() - cached.cachedAt > cacheLifetime) return null;
    return {
      stars: cached.stars,
      forks: typeof cached.forks === 'number' ? cached.forks : fallbackSnapshot.forks,
      version: cached.version,
    };
  } catch {
    return null;
  }
}

export function useGitHubRepository() {
  const [snapshot, setSnapshot] = useState<RepositorySnapshot>(() => readCache() ?? fallbackSnapshot);

  useEffect(() => {
    const controller = new AbortController();

    async function refreshRepository() {
      try {
        const [repositoryResponse, releaseResponse] = await Promise.all([
          fetch(repositoryApi, {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal,
          }),
          fetch(`${repositoryApi}/releases/latest`, {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal,
          }),
        ]);

        if (!repositoryResponse.ok || !releaseResponse.ok) return;

        const repository = await repositoryResponse.json() as { stargazers_count?: unknown; forks_count?: unknown };
        const release = await releaseResponse.json() as { tag_name?: unknown };
        if (
          typeof repository.stargazers_count !== 'number'
          || typeof repository.forks_count !== 'number'
          || typeof release.tag_name !== 'string'
        ) return;

        const nextSnapshot = {
          stars: repository.stargazers_count,
          forks: repository.forks_count,
          version: release.tag_name,
        };

        setSnapshot((current) => (
          current.stars === nextSnapshot.stars
          && current.forks === nextSnapshot.forks
          && current.version === nextSnapshot.version
            ? current
            : nextSnapshot
        ));
        localStorage.setItem(cacheKey, JSON.stringify({ ...nextSnapshot, cachedAt: Date.now() }));
      } catch (error) {
        if (!(error instanceof DOMException && error.name === 'AbortError')) {
          // Keep the last known values when GitHub is unavailable or rate-limited.
        }
      }
    }

    void refreshRepository();
    return () => controller.abort();
  }, []);

  return snapshot;
}
