import { skillGroups } from "../data/skills";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import TechIcon from "./ui/TechIcon";

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          title="Skills"
          description="Tools and technologies I use to take a project from idea to something shipped."
        />

        <div className="space-y-14">
          {skillGroups.map((group) => (
            <div key={group.id}>
              <Reveal className="mb-5 font-mono text-xs text-ink-faint">
                {group.title}
              </Reveal>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {group.skills.map((skill, i) => (
                  <Reveal
                    key={skill.name}
                    delay={i * 0.04}
                    className="group rounded-xl border border-edge bg-elevated p-4 transition-all hover:-translate-y-0.5 hover:border-accent/50"
                  >
                    <TechIcon
                      name={skill.icon}
                      className="h-5 w-5 text-ink-muted transition-colors group-hover:text-accent"
                    />
                    <p className="mt-3 text-sm font-medium text-ink">{skill.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-faint">
                      {skill.description}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
