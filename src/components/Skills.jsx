import { skillGroups } from "../data/skills";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Skills() {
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
          description="Not a badge wall — the stack behind Break&Drip, SmartDOC, and HireCraft."
        />

        <ul>
          {skillGroups.map((group, i) => (
            <Reveal key={group.id} as="li" delay={i * 0.04} className="border-t border-edge py-8 md:py-10">
              <div className="grid gap-4 md:grid-cols-[200px_1fr] md:items-baseline">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">
                  {group.title}
                </h3>
                <p className="font-display text-2xl leading-snug text-ink md:text-[1.75rem]">
                  {group.skills.map((skill, idx) => (
                    <span key={skill.name}>
                      {skill.name}
                      {idx < group.skills.length - 1 ? (
                        <span className="mx-2 text-ink-faint">·</span>
                      ) : null}
                    </span>
                  ))}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
