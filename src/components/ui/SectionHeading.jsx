import Reveal from "./Reveal";

export default function SectionHeading({ title, description, align = "left" }) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}`}>
      <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
        <span className="h-px w-8 bg-edge-strong" />
      </div>
      <h2 className="mt-4 font-display text-3xl md:text-[2.5rem] leading-tight tracking-tight text-ink text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-ink-muted leading-relaxed">{description}</p>
      )}
    </Reveal>
  );
}
