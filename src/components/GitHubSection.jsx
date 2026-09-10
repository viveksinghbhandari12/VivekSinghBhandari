import { useEffect, useMemo, useState } from "react";
import { BookMarked, ExternalLink, GitFork, Star, Users } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { fetchGitHubProfile, fetchGitHubRepos, githubFallback } from "../services/github";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import StatCounter from "./ui/StatCounter";
import ContributionGraph from "./ContributionGraph";

const FILTERS = ["All", "Most starred", "Recently updated", "JavaScript", "React"];

export default function GitHubSection() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ok | error
  const [filter, setFilter] = useState("Recently updated");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [profileData, repoData] = await Promise.all([
          fetchGitHubProfile(portfolio.githubUsername),
          fetchGitHubRepos(portfolio.githubUsername),
        ]);
        if (cancelled) return;
        setProfile(profileData);
        setRepos(repoData);
        setStatus("ok");
      } catch (err) {
        if (cancelled) return;
        setProfile(githubFallback.profile);
        setRepos(githubFallback.repos);
        setStatus("error");
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredRepos = useMemo(() => {
    if (!repos) return [];
    let list = [...repos];
    if (filter === "Most starred") list.sort((a, b) => b.stars - a.stars);
    if (filter === "Recently updated")
      list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    if (filter === "JavaScript" || filter === "React")
      list = list.filter((r) => (r.language || "").toLowerCase().includes(filter.toLowerCase()) || (filter === "React" && r.name.toLowerCase().includes("react")));
    return list.slice(0, 6);
  }, [repos, filter]);

  const isLoading = status === "loading";

  return (
    <section id="github" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          title="Open source &amp; code"
          description="Pulled live from the GitHub API — with a graceful fallback if the request ever fails."
        />

        {status === "error" && (
          <Reveal className="mb-8 rounded-xl border border-edge bg-elevated px-5 py-4 text-sm text-ink-muted">
            Unable to load live GitHub activity right now (likely a rate limit).{" "}
            <a
              href={portfolio.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent hover:underline"
            >
              View GitHub profile →
            </a>
          </Reveal>
        )}

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="rounded-2xl border border-edge bg-elevated p-6">
            <div className="flex items-center gap-4">
              {profile?.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={`${portfolio.name} on GitHub`}
                  className="h-16 w-16 rounded-full border border-edge"
                />
              ) : (
                <div className="h-16 w-16 rounded-full border border-edge bg-elevated-2" />
              )}
              <div>
                <p className="font-display text-lg text-ink">
                  {isLoading ? "Loading…" : profile?.name || portfolio.githubUsername}
                </p>
                <p className="text-sm text-ink-faint">@{portfolio.githubUsername}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {isLoading ? "Fetching profile…" : profile?.bio || "Full-stack developer building with React and Node.js."}
            </p>
            <div className="mt-5 flex items-center gap-5 border-t border-edge pt-5 text-sm text-ink-muted">
              <span className="flex items-center gap-1.5">
                <Users size={14} /> {profile?.followers ?? 0} followers
              </span>
              <span className="flex items-center gap-1.5">
                <BookMarked size={14} /> {profile?.public_repos ?? 0} repos
              </span>
            </div>
            <a
              href={portfolio.github}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              View all repositories <ExternalLink size={13} />
            </a>
          </Reveal>

          <Reveal delay={0.1} className="rounded-2xl border border-edge bg-elevated p-6">
            <h3 className="font-mono text-xs text-ink-faint">Activity</h3>
            <div className="mt-4">
              <ContributionGraph />
            </div>
          </Reveal>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCounter icon={BookMarked} value={profile?.public_repos ?? 0} label="Public repos" />
          <StatCounter icon={Users} value={profile?.followers ?? 0} label="Followers" />
          <StatCounter
            icon={Star}
            value={(repos || []).reduce((sum, r) => sum + (r.stars || 0), 0)}
            label="Stars"
          />
          <StatCounter
            icon={GitFork}
            value={(repos || []).reduce((sum, r) => sum + (r.forks || 0), 0)}
            label="Forks"
          />
        </div>

        <div className="mt-14">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-xl text-ink">Repositories</h3>
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`focus-ring rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                    filter === f
                      ? "border-accent text-accent"
                      : "border-edge text-ink-muted hover:border-edge-strong hover:text-ink"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-40 animate-pulse rounded-xl border border-edge bg-elevated" />
              ))}
            </div>
          ) : filteredRepos.length === 0 ? (
            <p className="text-sm text-ink-faint">No repositories match this filter yet.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredRepos.map((repo, i) => (
                <Reveal
                  key={repo.id}
                  delay={i * 0.05}
                  as="a"
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col rounded-xl border border-edge bg-elevated p-5 transition-colors hover:border-accent/50"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-ink group-hover:text-accent">{repo.name}</h4>
                    <ExternalLink size={14} className="text-ink-faint" />
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {repo.description || "No description provided."}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-ink-faint">
                    {repo.language && <span>{repo.language}</span>}
                    <span className="flex items-center gap-1">
                      <Star size={12} /> {repo.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={12} /> {repo.forks}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
