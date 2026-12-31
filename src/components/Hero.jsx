import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { useReducedMotion } from "../hooks/useReducedMotion";
import Button from "./ui/Button";

export default function Hero() {
  const reduced = useReducedMotion();
  const [spot, setSpot] = useState({ x: 50, y: 40, active: false });

  function handleMove(e) {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  }

  return (
    <section
      id="home"
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 md:pb-24 md:pt-32"
    >
      {/* Subtle cursor-reactive warm ambient glow */}
      {!reduced && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: spot.active ? 1 : 0.45,
            background: `radial-gradient(620px circle at ${spot.x}% ${spot.y}%, color-mix(in srgb, var(--accent) 13%, transparent), transparent 68%)`,
          }}
        />
      )}

      <div className="container-wide relative z-10 w-full">
        <div className="flex flex-wrap items-center gap-4">
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-mono text-[11px] uppercase tracking-[0.24em] text-ink-faint"
          >
            {portfolio.name}
          </motion.p>

          <motion.a
            href="#work-experience"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="focus-ring group inline-flex items-center gap-2 border border-edge bg-elevated/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted transition-colors hover:border-accent hover:text-ink"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Intern @ Heptley · Oct–Dec 2026
            <ArrowDownRight
              size={12}
              className="text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-accent"
            />
          </motion.a>
        </div>

        <motion.h1
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="mt-6 max-w-[14ch] font-display text-[clamp(3.4rem,13vw,9.5rem)] leading-[0.86] tracking-[-0.03em] text-ink"
        >
          Full-Stack
          <br />
          <span className="italic text-ink-muted">Developer</span>
        </motion.h1>

        <div className="mt-12 flex flex-col gap-10 border-t border-edge pt-8 md:mt-16 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="max-w-md text-lg leading-relaxed text-ink-muted md:text-xl"
          >
            {portfolio.tagline}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Button as="a" href="#projects" variant="primary">
              View work
            </Button>
            <Button as="a" href="#work-experience" variant="secondary">
              Experience
            </Button>
            <Button as="a" href="#github" variant="ghost">
              GitHub
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="mt-14 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint"
        >
          <span>{portfolio.location}</span>
          <span>{portfolio.availability}</span>
          <span>Next.js · React · Node.js · MySQL</span>
        </motion.div>
      </div>
    </section>
  );
}
