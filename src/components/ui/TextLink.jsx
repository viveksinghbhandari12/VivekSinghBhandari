export default function TextLink({ href, children, className = "", external = true }) {
  const extra = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a
      href={href}
      {...extra}
      className={`focus-ring link-line arrow-swap inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-ink ${className}`}
    >
      <span>{children}</span>
      <span aria-hidden className="font-mono">
        <span className="arrow-default">↗</span>
        <span className="arrow-hover">→</span>
      </span>
    </a>
  );
}
