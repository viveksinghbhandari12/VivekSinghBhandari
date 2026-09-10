import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Reveal from "./ui/Reveal";

export default function FeaturedProject({ project, onOpen }) {
  return (
    <Reveal className="group grid overflow-hidden rounded-2xl border border-edge bg-elevated lg:grid-cols-2">
      <button
        onClick={() => onOpen(project)}
        className="focus-ring relative aspect-[16/10] overflow-hidden lg:aspect-auto"
        aria-label={`View details for ${project.name}`}
      >
        <img
          src={project.image}
          alt={`${project.name} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </button>

      <div className="flex flex-col justify-center p-8 md:p-10">
        <span className="font-mono text-xs text-cyan">Featured</span>
        <h3 className="mt-3 font-display text-2xl text-ink">{project.name}</h3>
        <p className="mt-3 leading-relaxed text-ink-muted">{project.tagline}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-edge px-3 py-1 text-xs text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-5">
          <button
            onClick={() => onOpen(project)}
            className="focus-ring text-sm font-medium text-ink underline decoration-edge-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            View details
          </button>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-1 text-sm text-ink-muted transition-colors hover:text-ink"
            >
              Live demo <ArrowUpRight size={14} />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-1 text-sm text-ink-muted transition-colors hover:text-ink"
            >
              <FaGithub size={14} /> Code
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}
