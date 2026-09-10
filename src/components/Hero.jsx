import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { portfolio } from "../data/portfolio";
import { useReducedMotion } from "../hooks/useReducedMotion";
import Button from "./ui/Button";
import TerminalCard from "./TerminalCard";

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
    >
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_20%,black,transparent)]" />
      {!reduced && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-accent/20 blur-[120px]"
          animate={{ y: [0, 24, 0], x: [0, -16, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-edge bg-elevated px-4 py-1.5 text-xs text-ink-muted"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan" />
            </span>
            {portfolio.availability}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-display text-[2.75rem] leading-[1.05] tracking-tight text-ink text-balance sm:text-6xl"
          >
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-accent to-violet bg-clip-text text-transparent">
              {portfolio.name.split(" ")[0]}
            </span>
            .
            <br />
            {portfolio.tagline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-ink-muted"
          >
            {portfolio.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button as="a" href="#projects" variant="primary">
              View my work
            </Button>
            {portfolio.resume ? (
              <Button as="a" href={portfolio.resume} target="_blank" rel="noopener noreferrer" variant="secondary">
                <Download size={16} strokeWidth={1.75} />
                Download resume
              </Button>
            ) : (
              <Button as="a" href="#contact" variant="secondary">
                Get in touch
              </Button>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex items-center gap-5"
          >
            <SocialLink href={portfolio.github} label="GitHub">
              <FaGithub size={19} />
            </SocialLink>
            <SocialLink href={portfolio.linkedin} label="LinkedIn">
              <FaLinkedin size={19} />
            </SocialLink>
            <SocialLink href={`mailto:${portfolio.email}`} label="Email">
              <Mail size={19} strokeWidth={1.75} />
            </SocialLink>
          </motion.div>
        </div>

        <TerminalCard />
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="focus-ring absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center justify-center rounded-full border border-edge p-2 text-ink-faint transition-colors hover:text-ink md:flex"
        animate={reduced ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="focus-ring text-ink-muted transition-colors hover:text-accent"
    >
      {children}
    </a>
  );
}
