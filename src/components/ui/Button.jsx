import { motion } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const variants = {
  primary: "bg-accent text-[var(--accent-contrast)] hover:bg-accent-strong",
  secondary: "border border-edge-strong text-ink hover:border-ink",
  ghost: "text-ink-muted hover:text-ink",
};

export default function Button({
  as = "button",
  variant = "primary",
  className = "",
  children,
  arrow = true,
  ...rest
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as] ?? motion.button;
  const base =
    "focus-ring arrow-swap group inline-flex items-center justify-center gap-3 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200";

  return (
    <Tag
      className={`${base} ${variants[variant]} ${className}`}
      whileTap={reduced ? undefined : { scale: 0.98 }}
      {...rest}
    >
      <span>{children}</span>
      {arrow && (
        <span aria-hidden className="font-mono text-[0.95em] leading-none">
          <span className="arrow-default">→</span>
          <span className="arrow-hover">↗</span>
        </span>
      )}
    </Tag>
  );
}
