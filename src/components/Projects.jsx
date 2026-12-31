import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { projects } from "../data/projects";
import SectionHeading from "./ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

const FILTERS = ["All", "React", "Node.js", "MySQL", "JWT", "Docker", "OpenAI"];

export default function Projects() {
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) =>
      p.tech.some((t) => t.toLowerCase() === filter.toLowerCase())
    );
  }, [filter]);

  return (
    <section id="projects" className="border-t border-edge py-24 md:py-32">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="01"
            kicker="Selected work"
            className="mb-0 md:mb-0"
            title={
              <>
                Things I actually
                <br />
                <span className="italic">built.</span>
              </>
            }
            description="Full-stack products — interface, API, database, and the messy parts in between."
          />

          <div className="flex flex-wrap gap-x-4 gap-y-2 pb-1">
            {FILTERS.map((f) => {
              const isActive = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`focus-ring relative pb-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isActive ? "text-ink" : "text-ink-faint hover:text-ink"
                  }`}
                >
                  {f}
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-underline"
                      className="absolute inset-x-0 bottom-0 h-px bg-accent"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={String(i + 1).padStart(2, "0")}
              variant={
                filter === "All" && i === 0
                  ? "featured"
                  : i % 2 === 0
                    ? "image-left"
                    : "image-right"
              }
              onOpen={setActive}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
