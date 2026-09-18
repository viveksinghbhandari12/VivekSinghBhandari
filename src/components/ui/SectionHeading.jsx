import Reveal from "./Reveal";

export default function SectionHeading({
  index,
  kicker,
  title,
  description,
  className = "",
}) {
  return (
    <Reveal className={`mb-12 md:mb-16 max-w-2xl ${className}`}>
      {(index || kicker) && (
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-faint">
          {index && <span className="text-accent">{index}</span>}
          {index && kicker ? " / " : null}
          {kicker}
        </p>
      )}
      <h2 className="mt-3 font-display text-[2.35rem] leading-[1.05] tracking-tight text-ink md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-ink-muted">{description}</p>
      )}
    </Reveal>
  );
}
