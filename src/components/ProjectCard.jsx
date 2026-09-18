import { useReducedMotion } from "../hooks/useReducedMotion";
import Reveal from "./ui/Reveal";
import TextLink from "./ui/TextLink";

export default function ProjectCard({ project, index, variant = "image-right", onOpen }) {
  const reduced = useReducedMotion();
  const featured = variant === "featured";
  const imageLeft = variant === "image-left";

  return (
    <Reveal className="border-t border-edge py-12 md:py-16">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">
          <span className="text-accent">{index}</span>
          {project.featured ? " / Featured project" : ` / ${project.name}`}
        </p>
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="focus-ring link-line font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
        >
          Details
        </button>
      </div>

      <div
        className={`mt-6 grid gap-8 lg:gap-14 ${
          featured ? "" : "lg:grid-cols-2 lg:items-center"
        }`}
      >
        <div className={featured ? "" : imageLeft ? "lg:order-1" : "lg:order-2"}>
          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-label={`View details for ${project.name}`}
            className="focus-ring group relative block w-full overflow-hidden bg-elevated"
          >
            <img
              src={project.image}
              alt={`${project.name} preview`}
              loading="lazy"
              className={`w-full object-cover transition-transform duration-700 ease-out ${
                featured ? "aspect-[16/9]" : "aspect-[16/10]"
              } ${reduced ? "" : "group-hover:scale-[1.03]"}`}
            />
          </button>
        </div>

        <div className={featured ? "mt-2 max-w-2xl" : imageLeft ? "lg:order-2" : "lg:order-1"}>
          <h3 className="font-display text-4xl tracking-tight text-ink md:text-6xl">
            {project.name}
          </h3>
          <p className="mt-4 max-w-lg leading-relaxed text-ink-muted">{project.tagline}</p>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
            {project.tech.join(" · ")}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            {project.demo ? <TextLink href={project.demo}>Live</TextLink> : null}
            {project.github ? <TextLink href={project.github}>GitHub</TextLink> : null}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
