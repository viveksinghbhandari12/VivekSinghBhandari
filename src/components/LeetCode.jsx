import { ExternalLink } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { dsaStats, dsaTopics } from "../data/dsa";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const DIFFICULTY_META = [
  { key: "easy", label: "Easy", color: "bg-cyan" },
  { key: "medium", label: "Medium", color: "bg-accent" },
  { key: "hard", label: "Hard", color: "bg-violet" },
];

export default function LeetCode() {
  const total = dsaStats.totalSolved || 1; // avoid divide-by-zero in the bar

  return (
    <section id="dsa" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          title="Problem solving &amp; DSA"
          description="Daily practice on LeetCode, tracked here honestly — no inflated numbers."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <Reveal className="rounded-2xl border border-edge bg-elevated p-6 md:p-8">
            <div className="flex items-baseline justify-between">
              <p className="font-display text-4xl text-ink">{dsaStats.totalSolved}</p>
              <a
                href={portfolio.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                LeetCode profile <ExternalLink size={13} />
              </a>
            </div>
            <p className="mt-1 text-sm text-ink-faint">problems solved</p>

            <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-elevated-2">
              <div className="flex h-full w-full">
                {DIFFICULTY_META.map((d) => (
                  <div
                    key={d.key}
                    className={d.color}
                    style={{ width: `${(dsaStats[d.key] / total) * 100}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
              {DIFFICULTY_META.map((d) => (
                <span key={d.key} className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${d.color}`} />
                  {d.label}: {dsaStats[d.key]}
                </span>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-edge bg-elevated-2 p-4">
              <p className="font-mono text-xs text-ink-faint">Current focus</p>
              <p className="mt-1 text-sm text-ink">{dsaStats.currentFocus}</p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="rounded-2xl border border-edge bg-elevated p-6 md:p-8">
            <h3 className="font-mono text-xs text-ink-faint">Topics I've worked through</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {dsaTopics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-edge px-3.5 py-1.5 text-sm text-ink-muted"
                >
                  {topic}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
