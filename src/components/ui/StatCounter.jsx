import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export default function StatCounter({ value, label, icon: Icon }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? value : 0);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduced]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="rounded-xl border border-edge bg-elevated p-6 text-center"
    >
      {Icon && <Icon size={18} className="mx-auto mb-3 text-accent" strokeWidth={1.75} />}
      <p className="font-display text-3xl text-ink">{display.toLocaleString()}</p>
      <p className="mt-1 text-xs text-ink-faint">{label}</p>
    </motion.div>
  );
}
