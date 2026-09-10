import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ExternalLink, X } from "lucide-react";
import { certificates } from "../data/certificates";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function Certificates() {
  const [active, setActive] = useState(null);

  return (
    <section id="certificates" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          title="Certificates"
          description="Courses and credentials that back up the skills above."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, i) => (
            <Reveal
              key={cert.id}
              delay={i * 0.06}
              className="flex flex-col rounded-xl border border-edge bg-elevated p-6"
            >
              <Award size={20} className="text-violet" strokeWidth={1.75} />
              <h3 className="mt-4 font-display text-base text-ink">{cert.title}</h3>
              <p className="mt-1 text-sm text-ink-muted">{cert.issuer}</p>
              <p className="mt-1 text-xs text-ink-faint">{cert.date}</p>
              <button
                onClick={() => setActive(cert)}
                className="focus-ring mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                View certificate <ExternalLink size={13} />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setActive(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-lg rounded-2xl border border-edge-strong bg-elevated p-8"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="focus-ring absolute right-4 top-4 text-ink-faint hover:text-ink"
              >
                <X size={18} />
              </button>
              <Award size={22} className="text-violet" strokeWidth={1.75} />
              <h3 className="mt-4 font-display text-xl text-ink">{active.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">
                {active.issuer} — {active.date}
              </p>
              {active.credentialId && (
                <p className="mt-1 font-mono text-xs text-ink-faint">
                  Credential ID: {active.credentialId}
                </p>
              )}
              {active.url ? (
                <a
                  href={active.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm text-white hover:bg-accent-strong"
                >
                  Open certificate <ExternalLink size={14} />
                </a>
              ) : (
                <p className="mt-6 text-sm text-ink-faint">
                  Certificate link not added yet — set the `url` field in{" "}
                  <code className="font-mono">src/data/certificates.js</code>.
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
