import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import TextLink from "./ui/TextLink";

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button type="button" className="absolute inset-0 bg-black/60" aria-label="Close project details" onClick={onClose} />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-edge bg-bg"
          >
            <div className="relative aspect-[16/8]">
              <img src={project.image} alt={`${project.name} preview`} className="h-full w-full object-cover" />
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label="Close project details"
                className="focus-ring absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center bg-bg/80 text-ink"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 md:p-10">
              <h3 id="project-modal-title" className="font-display text-4xl text-ink">
                {project.name}
              </h3>
              <p className="mt-3 max-w-2xl text-ink-muted">{project.description}</p>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
                {project.tech.join(" · ")}
              </p>

              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Problem</h4>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.problem}</p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Challenge</h4>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.challenges}</p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Solution</h4>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.solutions}</p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Features</h4>
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-ink-muted">
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-6 border-t border-edge pt-6">
                {project.github && <TextLink href={project.github}>GitHub</TextLink>}
                {project.demo && <TextLink href={project.demo}>Live</TextLink>}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
