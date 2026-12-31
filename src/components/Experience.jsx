import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { experience } from "../data/experience";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Experience() {
  const [openId, setOpenId] = useState(experience[0]?.id || null);

  return (
    <section id="experience" className="border-t border-edge py-24 md:py-32">
      <div className="container-wide">
        <SectionHeading
          kicker="Journey"
          title={
            <>
              From first HTML
              <br />
              <span className="italic">to shipped products.</span>
            </>
          }
          description="Click any milestone to expand the story."
        />

        <ol>
          {experience.map((item, i) => {
            const isOpen = openId === item.id;
            return (
              <Reveal key={item.id} as="li" delay={i * 0.03} className="border-t border-edge">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId((cur) => (cur === item.id ? null : item.id))}
                  className="focus-ring group grid w-full items-baseline gap-2 py-7 text-left md:grid-cols-[180px_1fr_auto] md:gap-10"
                >
                  <time className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    {item.year}
                  </time>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h3 className="font-display text-2xl text-ink transition-colors group-hover:text-accent md:text-3xl">
                      {item.title}
                    </h3>
                    {item.badge && (
                      <span className="border border-edge px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <ChevronDown
                    size={16}
                    className={`hidden text-ink-faint transition-transform duration-200 md:block ${
                      isOpen ? "rotate-180 text-accent" : "group-hover:text-ink"
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 md:pl-[220px] md:pr-12">
                        <p className="max-w-2xl text-sm leading-relaxed text-ink-muted md:text-base">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
