import { motion } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const variants = {
  primary:
    "bg-accent text-white hover:bg-accent-strong border border-transparent",
  secondary:
    "bg-transparent text-ink border border-edge-strong hover:border-accent hover:text-accent",
  ghost: "bg-transparent text-ink-muted hover:text-ink border border-transparent",
};

export default function Button({
  as = "button",
  variant = "primary",
  className = "",
  children,
  ...rest
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as] ?? motion.button;
  const base =
    "focus-ring inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-200";

  return (
    <Tag
      className={`${base} ${variants[variant]} ${className}`}
      whileHover={reduced ? undefined : { scale: 1.03 }}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
