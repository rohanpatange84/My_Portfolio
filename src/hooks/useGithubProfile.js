import { useEffect, useState } from 'react';
import { portfolioConfig } from '../config/portfolioConfig';

export function useGithubProfile() {
  const { githubUsername, githubFallback } = portfolioConfig.links
    ? {
        githubUsername: portfolioConfig.links.githubUsername,
        githubFallback: portfolioConfig.githubFallback,
      }
    : { githubUsername: 'rohanpatange84', githubFallback: null };

  const [state, setState] = useState({
    loading: true,
    isLive: false,
    profile: {
      login: githubFallback?.username || githubUsername,
      bio: githubFallback?.bio || '',
      public_repos: githubFallback?.publicRepos ?? null,
      followers: githubFallback?.followers ?? null,
      avatar_url: `https://github.com/${githubUsername}.png`,
      html_url: `https://github.com/${githubUsername}`,
    },
    repos: githubFallback?.highlightedRepos || [],
  });

  useEffect(() => {
    let cancelled = false;

    async function fetchGithubData() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${githubUsername}`),
          fetch(
            `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API rate limit or network error');
        }

        const userData = await userRes.json();
        const reposData = await reposRes.json();

        if (cancelled) return;

        setState({
          loading: false,
          isLive: true,
          profile: {
            login: userData.login,
            bio: userData.bio || githubFallback?.bio || '',
            public_repos: userData.public_repos,
            followers: userData.followers,
            avatar_url: userData.avatar_url,
            html_url: userData.html_url,
          },
          repos: Array.isArray(reposData)
            ? reposData.map((r) => ({
                name: r.name,
                url: r.html_url,
                homepage: r.homepage || null,
                description:
                  r.description || 'Public repository hosted on GitHub.',
                language: r.language || 'Code',
                stars: r.stargazers_count,
                updatedAt: r.updated_at,
              }))
            : githubFallback?.highlightedRepos || [],
        });
      } catch {
        if (!cancelled) {
          setState((prev) => ({ ...prev, loading: false, isLive: false }));
        }
      }
    }

    fetchGithubData();
    return () => {
      cancelled = true;
    };
  }, [githubUsername, githubFallback]);

  return state;
}
