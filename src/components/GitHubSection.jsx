import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, GitFork, RefreshCw, Search, Star, X } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { fetchGitHubDashboard, githubFallback } from "../services/github";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import StatCounter from "./ui/StatCounter";
import ContributionGraph from "./ContributionGraph";
import TextLink from "./ui/TextLink";

const SORT_OPTIONS = ["Recently updated", "Most starred", "All"];

const LANG_COLORS = {
  JavaScript: "#c45c26",
  TypeScript: "#4a7eb5",
  HTML: "#b08968",
  CSS: "#7f6a93",
  Python: "#5b8e7d",
  Other: "#6a675f",
};

function relativeTime(iso) {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const days = Math.max(0, Math.floor((Date.now() - then) / 86400000));
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

export default function GitHubSection() {
  const [data, setData] = useState(githubFallback);
  const [source, setSource] = useState("loading");
  const [refreshing, setRefreshing] = useState(false);
  const [sortBy, setSortBy] = useState("Recently updated");
  const [selectedLang, setSelectedLang] = useState("All");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const loadData = useCallback(async (force = false) => {
    if (force) setRefreshing(true);
    try {
      const result = await fetchGitHubDashboard(portfolio.githubUsername, { force });
      setData({
        profile: result.profile,
        repos: result.repos,
        contributions: result.contributions,
        totalContributions: result.totalContributions,
      });
      setSource(result.source);
    } catch {
      setSource("snapshot");
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchGitHubDashboard(portfolio.githubUsername, { force: false })
      .then((result) => {
        if (cancelled) return;
        setData({
          profile: result.profile,
          repos: result.repos,
          contributions: result.contributions,
          totalContributions: result.totalContributions,
        });
        setSource(result.source);
      })
      .catch(() => {
        if (!cancelled) setSource("snapshot");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const { profile, repos, contributions, totalContributions } = data;

  const languages = useMemo(() => {
    const counts = {};
    repos.forEach((r) => {
      const key = r.language || "Other";
      counts[key] = (counts[key] || 0) + 1;
    });
    const total = repos.length || 1;
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({
        name,
        count,
        pct: Math.round((count / total) * 100),
        color: LANG_COLORS[name] || LANG_COLORS.Other,
      }));
  }, [repos]);

  const filteredRepos = useMemo(() => {
    let list = [...repos];
    if (selectedLang !== "All") {
      list = list.filter((r) => (r.language || "Other") === selectedLang);
    }
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          (r.description || "").toLowerCase().includes(q) ||
          (r.language || "").toLowerCase().includes(q)
      );
    }
    if (sortBy === "Most starred") {
      list.sort((a, b) => b.stars - a.stars || new Date(b.updatedAt) - new Date(a.updatedAt));
    } else if (sortBy === "Recently updated") {
      list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    }
    return list;
  }, [repos, selectedLang, sortBy, query]);

  const visibleRepos = showAll ? filteredRepos : filteredRepos.slice(0, 6);
  const totalStars = useMemo(() => repos.reduce((sum, r) => sum + (r.stars || 0), 0), [repos]);
  const totalForks = useMemo(() => repos.reduce((sum, r) => sum + (r.forks || 0), 0), [repos]);

  const badgeLabel =
    source === "live"
      ? "Live"
      : source === "cache"
        ? "Cached"
        : source === "partial"
          ? "Live + Snapshot"
          : source === "loading"
            ? "Syncing…"
            : "Snapshot";

  const badgeTone =
    source === "live" || source === "cache"
      ? "bg-emerald-500"
      : source === "loading"
        ? "bg-accent animate-pulse"
        : "bg-amber-500";

  return (
    <section id="github" className="border-t border-edge py-24 md:py-32">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="06"
            kicker="Source"
            className="mb-0 md:mb-0"
            title={
              <>
                Code in
                <br />
                <span className="italic">public.</span>
              </>
            }
            description="Live GitHub profile, repositories, and contribution calendar — cached smartly with an instant fallback snapshot."
          />

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="inline-flex items-center gap-2 border border-edge bg-elevated px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              <span className={`h-1.5 w-1.5 rounded-full ${badgeTone}`} />
              {badgeLabel}
            </span>
            <button
              type="button"
              onClick={() => loadData(true)}
              disabled={refreshing}
              aria-label="Refresh GitHub data"
              className="focus-ring inline-flex items-center gap-2 border border-edge bg-elevated px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted transition-colors hover:border-accent hover:text-ink disabled:opacity-60"
            >
              <RefreshCw size={12} className={refreshing ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          <Reveal>
            <div className="flex items-center gap-4">
              {profile?.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={profile.name || portfolio.githubUsername}
                  className="h-14 w-14 rounded-full border border-edge-strong object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-edge-strong bg-elevated font-display text-xl text-ink">
                  {portfolio.initials}
                </div>
              )}
              <div>
                <p className="font-display text-3xl leading-tight text-ink">
                  {profile?.name || portfolio.githubUsername}
                </p>
                <a
                  href={portfolio.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint hover:text-accent"
                >
                  @{portfolio.githubUsername}
                </a>
              </div>
            </div>

            <p className="mt-5 max-w-sm whitespace-pre-line text-sm leading-relaxed text-ink-muted">
              {profile?.bio || "Full-stack developer building with React, Next.js, and Node.js."}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-2">
              <StatCounter value={profile?.public_repos ?? repos.length} label="Public Repos" />
              <StatCounter value={profile?.followers ?? 0} label="Followers" />
              <StatCounter value={totalStars} label="Total Stars" />
              <StatCounter value={totalForks} label="Total Forks" />
            </div>

            {/* Interactive language breakdown bar */}
            {languages.length > 0 && (
              <div className="mt-8 border-t border-edge pt-5">
                <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
                  <span>Languages</span>
                  {selectedLang !== "All" && (
                    <button
                      type="button"
                      onClick={() => setSelectedLang("All")}
                      className="text-accent hover:underline"
                    >
                      Clear filter
                    </button>
                  )}
                </div>
                <div className="flex h-2 w-full overflow-hidden rounded-full bg-elevated-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.name}
                      type="button"
                      title={`${lang.name}: ${lang.count} repos (${lang.pct}%)`}
                      onClick={() =>
                        setSelectedLang((cur) => (cur === lang.name ? "All" : lang.name))
                      }
                      style={{ width: `${Math.max(lang.pct, 4)}%`, backgroundColor: lang.color }}
                      className={`h-full transition-opacity ${
                        selectedLang === "All" || selectedLang === lang.name
                          ? "opacity-100"
                          : "opacity-30"
                      }`}
                    />
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedLang("All")}
                    className={`focus-ring rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                      selectedLang === "All"
                        ? "border-accent bg-accent/15 text-accent"
                        : "border-edge text-ink-faint hover:border-edge-strong hover:text-ink"
                    }`}
                  >
                    All ({repos.length})
                  </button>
                  {languages.map((lang) => (
                    <button
                      key={lang.name}
                      type="button"
                      onClick={() =>
                        setSelectedLang((cur) => (cur === lang.name ? "All" : lang.name))
                      }
                      className={`focus-ring inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                        selectedLang === lang.name
                          ? "border-accent bg-accent/15 text-accent"
                          : "border-edge text-ink-faint hover:border-edge-strong hover:text-ink"
                      }`}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      {lang.name} ({lang.count})
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8">
              <TextLink href={portfolio.github}>All repositories</TextLink>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="self-start">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
              Activity
            </p>
            <ContributionGraph
              contributions={contributions}
              totalContributions={totalContributions}
              isSnapshot={source === "snapshot"}
            />
          </Reveal>
        </div>

        {/* Repositories explorer */}
        <div className="mt-20">
          <div className="mb-6 flex flex-col gap-5 border-b border-edge pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h3 className="font-display text-3xl italic text-ink">
                Repositories{" "}
                <span className="font-mono text-xs not-italic text-ink-faint">
                  ({filteredRepos.length})
                </span>
              </h3>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  size={13}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search repositories…"
                  aria-label="Search GitHub repositories"
                  className="focus-ring w-full border border-edge bg-elevated/60 py-1.5 pl-8 pr-8 font-mono text-[11px] text-ink placeholder:text-ink-faint sm:w-56"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink"
                  >
                    <X size={12} />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSortBy(opt)}
                    className={`focus-ring relative pb-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      sortBy === opt ? "text-ink" : "text-ink-faint hover:text-ink"
                    }`}
                  >
                    {opt}
                    {sortBy === opt && (
                      <motion.span
                        layoutId="repo-sort-underline"
                        className="absolute inset-x-0 bottom-0 h-px bg-accent"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredRepos.length === 0 ? (
            <div className="border-b border-edge py-12 text-center">
              <p className="text-sm text-ink-muted">No repositories match your search or filter.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedLang("All");
                }}
                className="focus-ring link-line mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-accent"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {visibleRepos.map((repo) => (
                    <motion.article
                      layout
                      key={repo.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.22 }}
                      className="group relative flex flex-col justify-between border border-edge bg-elevated/35 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/70 hover:bg-elevated/80"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <a
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-ring font-display text-2xl leading-tight text-ink transition-colors group-hover:text-accent"
                          >
                            {repo.name}
                          </a>
                          <div className="flex shrink-0 items-center gap-2">
                            {repo.homepage && (
                              <a
                                href={repo.homepage}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Live site for ${repo.name}`}
                                title="Live demo"
                                className="focus-ring text-ink-faint transition-colors hover:text-accent"
                              >
                                <ExternalLink size={14} />
                              </a>
                            )}
                          </div>
                        </div>

                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-muted">
                          {repo.description || "Repository on GitHub — open to inspect code and commits."}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-3 border-t border-edge/70 pt-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor:
                                LANG_COLORS[repo.language] || LANG_COLORS.Other,
                            }}
                          />
                          {repo.language || "—"}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Star size={11} />
                            {repo.stars}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork size={11} />
                            {repo.forks}
                          </span>
                          <span>{relativeTime(repo.updatedAt)}</span>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>

              {filteredRepos.length > 6 && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAll((v) => !v)}
                    className="focus-ring border border-edge-strong px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    {showAll
                      ? "Show fewer"
                      : `Show all ${filteredRepos.length} repositories`}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
