import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Calendar, Layers, MapPin, Terminal } from "lucide-react";
import { workExperience } from "../data/experience";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const TABS = [
  { id: "overview", label: "Overview", icon: Briefcase },
  { id: "modules", label: "CRM Modules", icon: Layers },
  { id: "stack", label: "Tech & Role", icon: Terminal },
];

function renderHighlighted(text, emphasis) {
  if (!emphasis || !text.includes(emphasis)) return text;
  const [before, ...rest] = text.split(emphasis);
  return (
    <>
      {before}
      <strong className="font-semibold text-ink">{emphasis}</strong>
      {rest.join(emphasis)}
    </>
  );
}

export default function WorkExperience() {
  const [activeTab, setActiveTab] = useState("overview");
  const [activeHighlight, setActiveHighlight] = useState(0);
  const [selectedStack, setSelectedStack] = useState(0);

  return (
    <section id="work-experience" className="border-t border-edge py-24 md:py-32">
      <div className="container-wide">
        <SectionHeading
          index="04"
          kicker="Experience"
          title={
            <>
              Shipping in
              <br />
              <span className="italic">production.</span>
            </>
          }
          description="Hands-on industry experience building customer-facing interfaces, CRM workflows, and connected backend systems."
        />

        <div className="space-y-8">
          {workExperience.map((item) => (
            <Reveal
              key={item.id}
              className="overflow-hidden border border-edge bg-elevated/40 transition-colors hover:border-edge-strong"
            >
              {/* Top role header */}
              <div className="border-b border-edge p-6 md:p-10">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
                      <span className="inline-flex items-center gap-1.5 border border-accent/40 bg-accent/10 px-2.5 py-1 text-accent">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {item.employmentType}
                      </span>
                      <span className="inline-flex items-center gap-1.5 border border-edge px-2.5 py-1 text-ink-muted">
                        <MapPin size={11} />
                        {item.mode}
                      </span>
                      <span className="inline-flex items-center gap-1.5 border border-edge px-2.5 py-1 text-ink-muted">
                        <Calendar size={11} />
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-3xl leading-tight text-ink md:text-5xl">
                      {item.role}
                      <span className="text-ink-faint"> · </span>
                      <span className="italic text-accent">{item.company}</span>
                    </h3>

                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted md:text-base">
                      {item.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2 lg:max-w-[260px] lg:justify-end">
                    {["Next.js", "React.js", "Tailwind CSS", "CRM", "APIs", "Database"].map(
                      (pill) => (
                        <span
                          key={pill}
                          className="border border-edge bg-bg/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted"
                        >
                          {pill}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* Interactive tabs */}
                <div
                  role="tablist"
                  aria-label={`${item.company} experience views`}
                  className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-edge/80 pt-5"
                >
                  {TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`focus-ring relative inline-flex items-center gap-2 pb-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                          isActive ? "text-ink" : "text-ink-faint hover:text-ink"
                        }`}
                      >
                        <Icon size={13} className={isActive ? "text-accent" : ""} />
                        {tab.label}
                        {isActive && (
                          <motion.span
                            layoutId="heptley-tab-underline"
                            className="absolute inset-x-0 bottom-0 h-px bg-accent"
                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab body */}
              <div className="p-6 md:p-10">
                <AnimatePresence mode="wait">
                  {activeTab === "overview" && (
                    <motion.ul
                      key="overview"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="divide-y divide-edge/80"
                    >
                      {item.highlights.map((h, idx) => {
                        const isActive = activeHighlight === idx;
                        return (
                          <li key={h.id}>
                            <button
                              type="button"
                              onMouseEnter={() => setActiveHighlight(idx)}
                              onClick={() => setActiveHighlight(idx)}
                              className={`focus-ring group flex w-full flex-col gap-2 py-4 text-left transition-colors sm:flex-row sm:items-baseline sm:gap-6 ${
                                isActive ? "text-ink" : "text-ink-muted"
                              }`}
                            >
                              <span className="flex w-44 shrink-0 items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em]">
                                <span
                                  className={`transition-colors ${
                                    isActive ? "text-accent" : "text-ink-faint"
                                  }`}
                                >
                                  0{idx + 1}
                                </span>
                                <span
                                  className={`transition-colors ${
                                    isActive ? "text-accent" : "text-ink-faint"
                                  }`}
                                >
                                  {h.tag}
                                </span>
                              </span>
                              <span
                                className={`flex-1 text-sm leading-relaxed transition-transform duration-200 md:text-[0.98rem] ${
                                  isActive ? "translate-x-0.5 text-ink" : "text-ink-muted"
                                }`}
                              >
                                {renderHighlighted(h.text, h.emphasis)}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </motion.ul>
                  )}

                  {activeTab === "modules" && (
                    <motion.div
                      key="modules"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="grid gap-4 sm:grid-cols-2"
                    >
                      {item.modules.map((mod, idx) => (
                        <motion.div
                          key={mod.title}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="group border border-edge bg-bg/50 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-bg"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                              0{idx + 1}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                              {mod.layer}
                            </span>
                          </div>
                          <h4 className="mt-4 font-display text-2xl text-ink transition-colors group-hover:text-accent">
                            {mod.title}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                            {mod.description}
                          </p>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === "stack" && (
                    <motion.div
                      key="stack"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                    >
                      <div className="flex flex-wrap gap-2.5">
                        {item.stack.map((tech, idx) => {
                          const selected = selectedStack === idx;
                          return (
                            <button
                              key={tech.name}
                              type="button"
                              onClick={() => setSelectedStack(idx)}
                              onMouseEnter={() => setSelectedStack(idx)}
                              className={`focus-ring border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-all ${
                                selected
                                  ? "border-accent bg-accent text-[var(--accent-contrast)]"
                                  : "border-edge bg-bg/50 text-ink-muted hover:border-edge-strong hover:text-ink"
                              }`}
                            >
                              {tech.name}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-6 border-t border-edge pt-6">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={item.stack[selectedStack].name}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.16 }}
                          >
                            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                              How I used {item.stack[selectedStack].name}
                            </p>
                            <p className="mt-2 max-w-xl font-display text-2xl text-ink md:text-3xl">
                              {item.stack[selectedStack].note}
                            </p>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
