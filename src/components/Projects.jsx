import { useState } from "react";
import { projects } from "../data/projects";
import SectionHeading from "./ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <section id="projects" className="border-t border-edge py-24 md:py-32">
      <div className="container-wide">
        <SectionHeading
          index="01"
          kicker="Selected work"
          title={
            <>
              Things I actually
              <br />
              <span className="italic">built.</span>
            </>
          }
          description="Full-stack products — interface, API, database, and the messy parts in between."
        />

        <div>
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={String(i + 1).padStart(2, "0")}
              variant={i === 0 ? "featured" : i % 2 === 0 ? "image-left" : "image-right"}
              onOpen={setActive}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
