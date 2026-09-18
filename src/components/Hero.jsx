import { motion } from "framer-motion";
import { portfolio } from "../data/portfolio";
import { useReducedMotion } from "../hooks/useReducedMotion";
import Button from "./ui/Button";

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section id="home" className="relative flex min-h-[100svh] items-end pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="container-wide w-full">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="font-mono text-[11px] uppercase tracking-[0.24em] text-ink-faint"
        >
          {portfolio.name}
        </motion.p>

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
            <Button as="a" href={portfolio.github} target="_blank" rel="noopener noreferrer" variant="secondary">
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
          <span>React · Node.js · MySQL</span>
        </motion.div>
      </div>
    </section>
  );
}
