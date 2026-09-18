import { useEffect, useMemo, useState } from "react";
import { portfolio } from "../data/portfolio";
import { fetchGitHubProfile, fetchGitHubRepos, githubFallback } from "../services/github";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import StatCounter from "./ui/StatCounter";
import ContributionGraph from "./ContributionGraph";
import TextLink from "./ui/TextLink";

const FILTERS = ["All", "Most starred", "Recently updated", "JavaScript", "React"];

export default function GitHubSection() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState(null);
  const [status, setStatus] = useState("loading");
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
      } catch {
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
      list = list.filter(
        (r) =>
          (r.language || "").toLowerCase().includes(filter.toLowerCase()) ||
          (filter === "React" && r.name.toLowerCase().includes("react"))
      );
    return list.slice(0, 6);
  }, [repos, filter]);

  const isLoading = status === "loading";

  return (
    <section id="github" className="border-t border-edge py-24 md:py-32">
      <div className="container-wide">
        <SectionHeading
          index="06"
          kicker="Source"
          title={
            <>
              Code in
              <br />
              <span className="italic">public.</span>
            </>
          }
          description="Live GitHub data, with a quiet fallback if the API rate-limits."
        />

        {status === "error" && (
          <p className="mb-10 text-sm text-ink-muted">
            Live activity is unavailable right now.{" "}
            <a href={portfolio.github} className="link-line text-accent">
              Open GitHub
            </a>
          </p>
        )}

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="font-display text-3xl text-ink">
              {isLoading ? "Loading…" : profile?.name || portfolio.githubUsername}
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
              @{portfolio.githubUsername}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-muted">
              {isLoading
                ? "Fetching profile…"
                : profile?.bio || "Full-stack developer building with React and Node.js."}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <StatCounter value={profile?.public_repos ?? 0} label="Repos" />
              <StatCounter value={profile?.followers ?? 0} label="Followers" />
              <StatCounter
                value={(repos || []).reduce((sum, r) => sum + (r.stars || 0), 0)}
                label="Stars"
              />
              <StatCounter
                value={(repos || []).reduce((sum, r) => sum + (r.forks || 0), 0)}
                label="Forks"
              />
            </div>
            <div className="mt-8">
              <TextLink href={portfolio.github}>All repositories</TextLink>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">Activity</p>
            <div className="mt-4">
              <ContributionGraph />
            </div>
          </Reveal>
        </div>

        <div className="mt-20">
          <div className="mb-6 flex flex-col gap-4 border-b border-edge pb-4 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-display text-3xl italic text-ink">Repositories</h3>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`focus-ring font-mono text-[11px] uppercase tracking-[0.14em] ${
                    filter === f ? "text-accent" : "text-ink-faint hover:text-ink"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-16 animate-pulse border-b border-edge bg-elevated/40" />
              ))}
            </div>
          ) : filteredRepos.length === 0 ? (
            <p className="text-sm text-ink-faint">No repositories match this filter yet.</p>
          ) : (
            <ul>
              {filteredRepos.map((repo, i) => (
                <Reveal key={repo.id} as="li" delay={i * 0.03}>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring group grid gap-2 border-b border-edge py-5 md:grid-cols-[1.2fr_2fr_8rem]"
                  >
                    <h4 className="font-display text-xl text-ink group-hover:text-accent">{repo.name}</h4>
                    <p className="text-sm text-ink-muted">{repo.description || "No description provided."}</p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                      {repo.language || "—"} · {repo.stars}★
                    </p>
                  </a>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
