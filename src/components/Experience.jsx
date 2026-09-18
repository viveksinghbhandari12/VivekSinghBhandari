import { experience } from "../data/experience";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-edge py-24 md:py-32">
      <div className="container-wide">
        <SectionHeading
          index="04"
          kicker="Journey"
          title={
            <>
              From first HTML
              <br />
              <span className="italic">to shipped products.</span>
            </>
          }
        />

        <ol>
          {experience.map((item, i) => (
            <Reveal
              key={item.id}
              as="li"
              delay={i * 0.04}
              className="grid gap-2 border-t border-edge py-8 md:grid-cols-[160px_1fr] md:gap-12"
            >
              <time className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                {item.year}
              </time>
              <div>
                <h3 className="font-display text-2xl text-ink md:text-3xl">{item.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted md:text-base">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
