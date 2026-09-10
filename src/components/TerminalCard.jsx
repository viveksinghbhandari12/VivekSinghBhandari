import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

const LINES = [
  { text: "whoami", type: "command" },
  { text: "vivek@developer", type: "output" },
  { text: "", type: "blank" },
  { text: "> Full Stack Developer", type: "output" },
  { text: "> JavaScript, React, Node.js", type: "output" },
  { text: "> MySQL, REST APIs", type: "output" },
  { text: "", type: "blank" },
  { text: "status: building...", type: "status" },
];

export default function TerminalCard() {
  const reduced = useReducedMotion();
  const [visibleLines, setVisibleLines] = useState(reduced ? LINES.length : 0);

  useEffect(() => {
    if (reduced) return;
    const timers = LINES.map((_, i) =>
      setTimeout(() => setVisibleLines((v) => Math.max(v, i + 1)), 350 + i * 220)
    );
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduced ? undefined : { y: -4 }}
      className="relative mx-auto w-full max-w-md"
    >
      <div className="absolute inset-0 -z-10 translate-x-3 translate-y-3 rounded-2xl border border-edge sm:translate-x-4 sm:translate-y-4" />
      <div className="overflow-hidden rounded-2xl border border-edge-strong bg-elevated shadow-2xl shadow-black/20">
        <div className="flex items-center gap-2 border-b border-edge px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          <span className="ml-3 font-mono text-xs text-ink-faint">terminal — zsh</span>
        </div>
        <div className="min-h-[220px] p-5 font-mono text-[13px] leading-7 sm:text-sm">
          {LINES.slice(0, visibleLines).map((line, i) => (
            <div key={i}>
              {line.type === "command" && (
                <p>
                  <span className="text-cyan">$</span>{" "}
                  <span className="text-ink">{line.text}</span>
                </p>
              )}
              {line.type === "output" && <p className="text-ink-muted">{line.text}</p>}
              {line.type === "status" && (
                <p className="text-accent">
                  {line.text}
                  {!reduced && (
                    <motion.span
                      className="ml-1 inline-block h-3.5 w-[7px] translate-y-[2px] bg-accent"
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
                    />
                  )}
                </p>
              )}
              {line.type === "blank" && <p>&nbsp;</p>}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
