import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillGroups } from "../data/skills";
import SectionHeading from "./ui/SectionHeading";

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState("all");
  const [selectedSkill, setSelectedSkill] = useState(
    skillGroups[0]?.skills[3] || skillGroups[0]?.skills[0] || null
  );

  const visibleGroups = useMemo(
    () =>
      activeGroup === "all"
        ? skillGroups
        : skillGroups.filter((g) => g.id === activeGroup),
    [activeGroup]
  );

  return (
    <section id="skills" className="border-t border-edge py-24 md:py-32">
      <div className="container-wide">
        <SectionHeading
          index="03"
          kicker="Capabilities"
          title={
            <>
              Tools I actually
              <br />
              <span className="italic">ship with.</span>
            </>
          }
          description="Filter by layer or hover/click any tool to see how I put it to work."
        />

        {/* Interactive category filter */}
        <div className="mb-8 flex flex-wrap gap-x-6 gap-y-3 border-b border-edge pb-4">
          {[{ id: "all", title: "All" }, ...skillGroups].map((tab) => {
            const isActive = activeGroup === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveGroup(tab.id)}
                className={`focus-ring relative pb-1 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  isActive ? "text-ink" : "text-ink-faint hover:text-ink"
                }`}
              >
                {tab.title}
                {isActive && (
                  <motion.span
                    layoutId="skills-tab-underline"
                    className="absolute inset-x-0 -bottom-[17px] h-px bg-accent"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Live skill detail strip */}
        <div className="mb-10 min-h-[72px] border border-edge bg-elevated/40 px-5 py-4">
          <AnimatePresence mode="wait">
            {selectedSkill ? (
              <motion.div
                key={selectedSkill.name}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <p className="font-display text-2xl text-ink">{selectedSkill.name}</p>
                <p className="text-sm text-ink-muted">{selectedSkill.description}</p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <ul>
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.li
                layout
                key={group.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="border-t border-edge py-8 md:py-9"
              >
                <div className="grid gap-4 md:grid-cols-[200px_1fr] md:items-start">
                  <h3 className="pt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => {
                      const isSelected = selectedSkill?.name === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onMouseEnter={() => setSelectedSkill(skill)}
                          onFocus={() => setSelectedSkill(skill)}
                          onClick={() => setSelectedSkill(skill)}
                          className={`focus-ring border px-4 py-2 font-display text-xl transition-all duration-150 md:text-2xl ${
                            isSelected
                              ? "border-accent bg-accent/15 text-accent"
                              : "border-edge bg-elevated/30 text-ink hover:border-edge-strong hover:bg-elevated"
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
