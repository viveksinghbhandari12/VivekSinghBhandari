import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { experience } from "../data/experience";
import { useReducedMotion } from "../hooks/useReducedMotion";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Experience() {
  const containerRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.4"],
  });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          title="Experience &amp; journey"
          description="How I got from curious beginner to shipping full-stack projects."
        />

        <div ref={containerRef} className="relative max-w-2xl">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-edge" />
          {!reduced && (
            <motion.div
              style={{ height }}
              className="absolute left-[7px] top-2 w-px bg-accent"
            />
          )}

          <ol className="space-y-10">
            {experience.map((item, i) => (
              <Reveal key={item.id} as="li" delay={i * 0.05} className="relative pl-9">
                <span className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-bg">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-xs text-ink-faint">{item.year}</span>
                <h3 className="mt-1 font-display text-lg text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
