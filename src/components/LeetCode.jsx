import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Flame, RefreshCw } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { dsaStats, dsaTopics } from "../data/dsa";
import { fetchLeetCodeStats } from "../services/leetcode";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import StatCounter from "./ui/StatCounter";
import TextLink from "./ui/TextLink";

const DIFFICULTY = [
  { key: "easy", label: "Easy", color: "bg-emerald-500/80" },
  { key: "medium", label: "Medium", color: "bg-amber-500/80" },
  { key: "hard", label: "Hard", color: "bg-rose-500/80" },
];

export default function LeetCode() {
  const [stats, setStats] = useState(dsaStats);
  const [source, setSource] = useState("snapshot");
  const [refreshing, setRefreshing] = useState(false);
  const [activeTopic, setActiveTopic] = useState("Graphs");

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetchLeetCodeStats(portfolio.leetcodeUsername, { force: true });
      setStats(res.stats);
      setSource(res.source);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchLeetCodeStats(portfolio.leetcodeUsername, { force: false })
      .then((res) => {
        if (cancelled) return;
        setStats(res.stats);
        setSource(res.source);
      })
      .catch(() => {
        if (!cancelled) setSource("snapshot");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const acceptanceRate =
    stats.totalSubmissions > 0
      ? Math.round((stats.acceptedSubmissions / stats.totalSubmissions) * 100)
      : 0;

  const badgeLabel =
    source === "live" ? "Live" : source === "cache" ? "Cached" : "Snapshot";
  const badgeTone =
    source === "live" || source === "cache" ? "bg-emerald-500" : "bg-amber-500";

  return (
    <section id="dsa" className="border-t border-edge py-24 md:py-32">
      <div className="container-wide">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              kicker="Practice"
              title={
                <>
                  DSA, kept
                  <br />
                  <span className="italic">honest.</span>
                </>
              }
              description={`Synced from LeetCode (@${portfolio.leetcodeUsername}), with a recent snapshot fallback if the public API rate-limits.`}
            />

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 border border-edge bg-elevated px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                <span className={`h-1.5 w-1.5 rounded-full ${badgeTone}`} />
                {badgeLabel}
              </span>
              <button
                type="button"
                onClick={handleRefresh}
                disabled={refreshing}
                aria-label="Refresh LeetCode stats"
                className="focus-ring inline-flex items-center gap-2 border border-edge bg-elevated px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted transition-colors hover:border-accent hover:text-ink disabled:opacity-60"
              >
                <RefreshCw size={12} className={refreshing ? "animate-spin" : ""} />
                Refresh
              </button>
            </div>
          </div>

          <div>
            <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-edge pb-8">
              <div>
                <p className="font-display text-7xl leading-none tabular-nums text-ink">
                  {stats.totalSolved}
                  <span className="ml-2 font-mono text-xs text-ink-faint">
                    / {stats.totals?.all ?? dsaStats.totals.all}
                  </span>
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
                  problems solved
                </p>
              </div>
              <TextLink href={portfolio.leetcode}>LeetCode</TextLink>
            </Reveal>

            {/* Difficulty counters + progress bars */}
            <Reveal delay={0.06} className="grid gap-6 border-b border-edge py-8 sm:grid-cols-3">
              {DIFFICULTY.map((d) => {
                const count = stats[d.key] ?? 0;
                const total = stats.totals?.[d.key] ?? dsaStats.totals[d.key];
                const share =
                  stats.totalSolved > 0
                    ? Math.round((count / stats.totalSolved) * 100)
                    : 0;
                return (
                  <div key={d.key} className="group">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-display text-3xl tabular-nums text-ink transition-colors group-hover:text-accent">
                        {count}
                      </p>
                      <span className="font-mono text-[10px] text-ink-faint">
                        / {total}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
                      {d.label} · {share}%
                    </p>
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-elevated-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${share}%` }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className={`h-full rounded-full ${d.color}`}
                      />
                    </div>
                  </div>
                );
              })}
            </Reveal>

            {/* Activity metrics */}
            <Reveal delay={0.08} className="grid grid-cols-3 gap-6 border-b border-edge py-8">
              <StatCounter value={stats.streak ?? dsaStats.streak} label="Max Streak" />
              <StatCounter
                value={stats.totalActiveDays ?? dsaStats.totalActiveDays}
                label="Active Days"
              />
              <StatCounter value={acceptanceRate} label="Accept Rate %" />
            </Reveal>

            <Reveal delay={0.1} className="pt-8">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                <Flame size={13} />
                Current focus
              </div>
              <p className="mt-2 text-ink">{stats.currentFocus}</p>

              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
                Topics
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {dsaTopics.map((topic) => {
                  const selected = activeTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setActiveTopic(topic)}
                      className={`focus-ring border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                        selected
                          ? "border-accent bg-accent/15 text-accent"
                          : "border-edge bg-elevated/40 text-ink-muted hover:border-edge-strong hover:text-ink"
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
