import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export default function StatCounter({ value, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? value : 0);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, value, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduced]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 8 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4 }}
      className="border-t border-edge pt-4"
    >
      <p className="font-display text-4xl text-ink">{display.toLocaleString()}</p>
      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">{label}</p>
    </motion.div>
  );
}
