import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export default function StatCounter({ value, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(0);

  useEffect(() => {
    if (!inView || reduced) return;
    const from = prevRef.current;
    const controls = animate(from, value, {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    prevRef.current = value;
    return () => controls.stop();
  }, [inView, value, reduced]);

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.4 }}
      className="group border-t border-edge pt-4 transition-colors hover:border-accent"
    >
      <p className="font-display text-4xl tabular-nums text-ink transition-colors group-hover:text-accent">
        {(reduced ? value : display).toLocaleString()}
      </p>
      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
        {label}
      </p>
    </motion.div>
  );
}
