// Thin wrapper around the public GitHub REST API.
// No token is used here on purpose — this runs entirely client-side, and a
// personal access token must never be shipped in frontend code. Unauthenticated
// requests are rate-limited by GitHub (60/hour per IP), so every function below
// fails gracefully and the UI falls back to static data instead of breaking.

const GITHUB_API = "https://api.github.com";

async function safeFetch(url) {
  const res = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) {
    throw new Error(`GitHub API error ${res.status}`);
  }
  return res.json();
}

export async function fetchGitHubProfile(username) {
  return safeFetch(`${GITHUB_API}/users/${username}`);
}

export async function fetchGitHubRepos(username, { perPage = 12 } = {}) {
  const repos = await safeFetch(
    `${GITHUB_API}/users/${username}/repos?sort=updated&direction=desc&per_page=${perPage}`
  );
  return repos
    .filter((repo) => !repo.fork)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      language: repo.language,
      updatedAt: repo.updated_at,
      url: repo.html_url,
    }));
}

// Fallback data used when the API fails, rate-limits, or the user has no
// network access. Keep this roughly in sync with reality so the site never
// shows implausible numbers.
export const githubFallback = {
  profile: {
    login: "viveksinghbhandari12",
    name: "Vivek Singh Bhandari",
    bio: "Full-stack developer. React, Node.js, MySQL. Practicing DSA daily.",
    followers: 0,
    following: 0,
    public_repos: 0,
    avatar_url: "",
  },
  repos: [],
};
