import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LEVEL_COLOR = {
  0: "bg-elevated-2",
  1: "bg-accent/30",
  2: "bg-accent/55",
  3: "bg-accent/80",
  4: "bg-accent",
};

function formatDate(iso) {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function ContributionGraph({ contributions = [], totalContributions = 0, isSnapshot = false }) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(null);

  const { weeks, monthLabels, stats } = useMemo(() => {
    const slice = contributions.slice(-364);
    if (!slice.length) {
      return { weeks: [], monthLabels: [], stats: { activeDays: 0, maxDay: 0, bestDate: "" } };
    }

    // Align first day to Sunday column so weekdays match GitHub's calendar.
    const firstDate = new Date(`${slice[0].date}T00:00:00Z`);
    const padStart = Number.isNaN(firstDate.getTime()) ? 0 : firstDate.getUTCDay();
    const padded = [
      ...Array.from({ length: padStart }, (_, i) => ({ empty: true, key: `pad-${i}` })),
      ...slice,
    ];

    const grouped = [];
    for (let i = 0; i < padded.length; i += 7) {
      grouped.push(padded.slice(i, i + 7));
    }

    const labels = [];
    let lastMonth = -1;
    grouped.forEach((week, colIdx) => {
      const firstReal = week.find((d) => !d.empty);
      if (!firstReal) return;
      const m = new Date(`${firstReal.date}T00:00:00Z`).getUTCMonth();
      if (m !== lastMonth) {
        labels.push({ colIdx, label: MONTHS[m] });
        lastMonth = m;
      }
    });

    let activeDays = 0;
    let maxDay = 0;
    let bestDate = "";
    slice.forEach((d) => {
      if (d.count > 0) activeDays += 1;
      if (d.count > maxDay) {
        maxDay = d.count;
        bestDate = d.date;
      }
    });

    return {
      weeks: grouped,
      monthLabels: labels,
      stats: { activeDays, maxDay, bestDate },
    };
  }, [contributions]);

  return (
    <div className="rounded-sm border border-edge bg-elevated/40 p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="font-display text-2xl tabular-nums text-ink">
            {totalContributions}{" "}
            <span className="text-base italic text-ink-muted">contributions in the last year</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
          <span>{stats.activeDays} active days</span>
          {stats.maxDay > 0 && (
            <span>
              Peak {stats.maxDay} ({formatDate(stats.bestDate).replace(/,\s*\d{4}$/, "")})
            </span>
          )}
        </div>
      </div>

      {/* Hover readout */}
      <div className="mb-3 flex h-5 items-center font-mono text-[11px] text-ink-muted">
        <AnimatePresence mode="wait">
          {hovered ? (
            <motion.span
              key={hovered.date}
              initial={{ opacity: 0, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -2 }}
              transition={{ duration: 0.12 }}
              className="text-ink"
            >
              <span className="text-accent">{hovered.count}</span>{" "}
              {hovered.count === 1 ? "contribution" : "contributions"} on {formatDate(hovered.date)}
            </motion.span>
          ) : (
            <motion.span
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-ink-faint"
            >
              Hover any day to inspect activity
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="overflow-x-auto pb-2">
        {weeks.length === 0 ? (
          <div className="h-[92px] w-full animate-pulse bg-elevated-2/60" />
        ) : (
          <div className="w-fit">
            {/* Month labels */}
            <div className="mb-1.5 flex gap-[3px] font-mono text-[9px] uppercase tracking-[0.1em] text-ink-faint">
              {weeks.map((_, colIdx) => {
                const match = monthLabels.find((m) => m.colIdx === colIdx);
                return (
                  <span key={colIdx} className="w-[10px] shrink-0 overflow-visible whitespace-nowrap">
                    {match ? match.label : ""}
                  </span>
                );
              })}
            </div>

            {/* Grid */}
            <div className="flex gap-[3px]">
              {weeks.map((week, colIdx) => (
                <div key={colIdx} className="flex flex-col gap-[3px]">
                  {week.map((cell, rowIdx) => {
                    if (cell.empty) {
                      return <span key={cell.key} className="h-[10px] w-[10px]" />;
                    }
                    const level = Math.min(4, Math.max(0, cell.level || 0));
                    const isSelected = hovered?.date === cell.date;
                    return (
                      <motion.button
                        key={cell.date}
                        type="button"
                        aria-label={`${cell.count} contributions on ${formatDate(cell.date)}`}
                        onMouseEnter={() => setHovered(cell)}
                        onMouseLeave={() => setHovered((cur) => (cur?.date === cell.date ? null : cur))}
                        onFocus={() => setHovered(cell)}
                        onBlur={() => setHovered((cur) => (cur?.date === cell.date ? null : cur))}
                        whileHover={reduced ? undefined : { scale: 1.45, zIndex: 10 }}
                        transition={{ duration: 0.12, delay: 0 }}
                        className={`relative h-[10px] w-[10px] rounded-[2px] transition-shadow ${LEVEL_COLOR[level]} ${
                          isSelected ? "ring-1 ring-ink ring-offset-1 ring-offset-bg" : ""
                        }`}
                        style={{ animationDelay: `${(colIdx * 7 + rowIdx) * 1}ms` }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[11px] text-ink-faint">
        <span>
          {isSnapshot
            ? "Showing recent GitHub snapshot while live API refreshes."
            : "Live contribution calendar from GitHub."}
        </span>
        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em]">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className={`h-[10px] w-[10px] rounded-[2px] ${LEVEL_COLOR[l]}`} />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
