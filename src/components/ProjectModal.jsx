import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";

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
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-edge-strong bg-elevated shadow-2xl"
          >
            <div className="relative aspect-[16/9]">
              <img
                src={project.image}
                alt={`${project.name} preview`}
                className="h-full w-full object-cover"
              />
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label="Close project details"
                className="focus-ring absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 md:p-8">
              <h3 id="project-modal-title" className="font-display text-2xl text-ink">
                {project.name}
              </h3>
              <p className="mt-2 text-ink-muted">{project.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-edge px-3 py-1 text-xs text-ink-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs text-ink-faint">Problem</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-xs text-ink-faint">Features</h4>
                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink-muted">
                    {project.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-xs text-ink-faint">Challenge</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {project.challenges}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-xs text-ink-faint">Solution</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {project.solutions}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-edge pt-6">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-2 rounded-full border border-edge-strong px-5 py-2.5 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <FaGithub size={15} /> View code
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm text-white transition-colors hover:bg-accent-strong"
                  >
                    <ExternalLink size={15} /> Live demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
