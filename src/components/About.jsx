import { about, portfolio } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function About() {
  return (
    <section id="about" className="border-t border-edge py-24 md:py-32">
      <div className="container-wide">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <SectionHeading
            index="02"
            kicker="About"
            title={
              <>
                Built for the
                <br />
                <span className="italic">whole stack.</span>
              </>
            }
          />

          <div>
            <Reveal>
              <p className="max-w-xl font-display text-2xl leading-snug text-ink md:text-3xl">
                {about.intro}
              </p>
            </Reveal>

            <div className="mt-10 max-w-xl space-y-5">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p className="leading-relaxed text-ink-muted">{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.12} className="mt-12 grid gap-8 border-t border-edge pt-8 sm:grid-cols-2">
              {about.focusAreas.map((area) => (
                <div key={area.title}>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{area.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{area.description}</p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.16} className="mt-10 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
              BCA, Computer Applications · {portfolio.location} · {about.goals}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
