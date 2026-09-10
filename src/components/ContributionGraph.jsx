import { useMemo } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

const WEEKS = 26;
const DAYS = 7;

// Deterministic pseudo-random activity pattern used only as a visual
// placeholder until real contribution data is wired up (GitHub's GraphQL
// API requires auth, which this client-only app intentionally avoids).
function seededActivity(seed) {
  const x = Math.sin(seed * 999) * 10000;
  const frac = x - Math.floor(x);
  if (frac > 0.72) return 3;
  if (frac > 0.5) return 2;
  if (frac > 0.32) return 1;
  return 0;
}

export default function ContributionGraph() {
  const reduced = useReducedMotion();
  const cells = useMemo(() => {
    const grid = [];
    for (let w = 0; w < WEEKS; w++) {
      for (let d = 0; d < DAYS; d++) {
        grid.push({ level: seededActivity(w * DAYS + d + 1), key: `${w}-${d}` });
      }
    }
    return grid;
  }, []);

  const levelColor = {
    0: "bg-elevated-2",
    1: "bg-accent/30",
    2: "bg-accent/60",
    3: "bg-accent",
  };

  return (
    <div className="overflow-x-auto">
      <div
        className="grid w-fit grid-flow-col gap-1"
        style={{ gridTemplateRows: `repeat(${DAYS}, 10px)` }}
      >
        {cells.map((cell, i) => (
          <motion.span
            key={cell.key}
            initial={reduced ? false : { opacity: 0, scale: 0.5 }}
            whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2, delay: reduced ? 0 : i * 0.0015 }}
            className={`h-[10px] w-[10px] rounded-[2px] ${levelColor[cell.level]}`}
          />
        ))}
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-xs text-ink-faint">
        Less
        {[0, 1, 2, 3].map((l) => (
          <span key={l} className={`h-[10px] w-[10px] rounded-[2px] ${levelColor[l]}`} />
        ))}
        More
      </div>
      <p className="mt-2 text-xs text-ink-faint">
        Illustrative activity pattern — see the GitHub profile below for real contribution history.
      </p>
    </div>
  );
}
