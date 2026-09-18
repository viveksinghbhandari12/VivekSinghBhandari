import { ExternalLink } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { dsaStats, dsaTopics } from "../data/dsa";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import TextLink from "./ui/TextLink";

const DIFFICULTY = [
  { key: "easy", label: "Easy" },
  { key: "medium", label: "Medium" },
  { key: "hard", label: "Hard" },
];

export default function LeetCode() {
  return (
    <section id="dsa" className="border-t border-edge py-24 md:py-32">
      <div className="container-wide">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            kicker="Practice"
            title={
              <>
                DSA, kept
                <br />
                <span className="italic">honest.</span>
              </>
            }
            description="Tracked by hand from LeetCode — zeros stay zeros until I update them."
          />

          <div>
            <Reveal className="flex items-end justify-between gap-6 border-b border-edge pb-8">
              <div>
                <p className="font-display text-7xl leading-none text-ink">{dsaStats.totalSolved}</p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
                  problems solved
                </p>
              </div>
              <TextLink href={portfolio.leetcode}>
                LeetCode <ExternalLink size={12} className="sr-only" />
              </TextLink>
            </Reveal>

            <Reveal delay={0.06} className="grid grid-cols-3 gap-4 border-b border-edge py-8">
              {DIFFICULTY.map((d) => (
                <div key={d.key}>
                  <p className="font-display text-3xl text-ink">{dsaStats[d.key]}</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">{d.label}</p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.1} className="pt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Current focus</p>
              <p className="mt-2 text-ink">{dsaStats.currentFocus}</p>
              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">Topics</p>
              <p className="mt-3 max-w-xl font-display text-xl leading-snug text-ink">
                {dsaTopics.join(" · ")}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
