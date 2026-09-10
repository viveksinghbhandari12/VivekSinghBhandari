import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Reveal from "./ui/Reveal";

export default function ProjectCard({ project, onOpen, delay = 0 }) {
  return (
    <Reveal
      delay={delay}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-edge bg-elevated transition-colors hover:border-accent/50"
    >
      <button
        onClick={() => onOpen(project)}
        className="focus-ring relative aspect-[16/10] overflow-hidden"
        aria-label={`View details for ${project.name}`}
      >
        <img
          src={project.image}
          alt={`${project.name} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </button>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg text-ink">{project.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
          {project.tagline}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-full border border-edge px-2.5 py-1 text-[11px] text-ink-faint"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-4 border-t border-edge pt-4">
          <button
            onClick={() => onOpen(project)}
            className="focus-ring text-sm font-medium text-ink transition-colors hover:text-accent"
          >
            View details
          </button>
          <div className="ml-auto flex items-center gap-3">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live demo`}
                className="focus-ring text-ink-faint transition-colors hover:text-ink"
              >
                <ArrowUpRight size={16} />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} source code`}
                className="focus-ring text-ink-faint transition-colors hover:text-ink"
              >
                <FaGithub size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
