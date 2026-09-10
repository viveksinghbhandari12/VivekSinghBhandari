import { GraduationCap, Target, Trophy } from "lucide-react";
import { about } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          title="About"
          description={about.intro}
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className="leading-relaxed text-ink-muted">{p}</p>
              </Reveal>
            ))}

            <Reveal delay={0.15} className="flex items-start gap-3 rounded-xl border border-edge bg-elevated p-5">
              <Target size={18} className="mt-0.5 shrink-0 text-accent" strokeWidth={1.75} />
              <p className="text-sm leading-relaxed text-ink-muted">{about.goals}</p>
            </Reveal>

            <Reveal delay={0.2} className="flex items-start gap-3 text-sm text-ink-faint">
              <GraduationCap size={18} className="mt-0.5 shrink-0" strokeWidth={1.75} />
              <span>Graduate from Computer Science(BCA) — graduating 2026</span>
            </Reveal>

            {about.achievements?.map((achievement, i) => (
              <Reveal
                key={achievement.title}
                delay={0.22 + i * 0.05}
                className="flex items-start gap-3 rounded-xl border border-edge bg-elevated p-5"
              >
                <Trophy size={18} className="mt-0.5 shrink-0 text-violet" strokeWidth={1.75} />
                <div>
                  <p className="text-sm font-medium text-ink">{achievement.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {achievement.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {about.focusAreas.map((area, i) => (
              <Reveal
                key={area.title}
                delay={0.1 + i * 0.06}
                className="group rounded-xl border border-edge bg-elevated p-6 transition-colors hover:border-accent/50"
              >
                <h3 className="font-display text-base text-ink">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {area.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
