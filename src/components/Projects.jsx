import { useState } from "react";
import { projects } from "../data/projects";
import SectionHeading from "./ui/SectionHeading";
import FeaturedProject from "./FeaturedProject";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [active, setActive] = useState(null);
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          title="Projects"
          description="A few things I've built end to end — from the database schema up to the UI."
        />

        <div className="space-y-6">
          {featured && <FeaturedProject project={featured} onOpen={setActive} />}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={setActive}
                delay={i * 0.06}
              />
            ))}
          </div>
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
