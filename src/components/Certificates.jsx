import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { certificates } from "../data/certificates";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import TextLink from "./ui/TextLink";

export default function Certificates() {
  const [active, setActive] = useState(null);

  return (
    <section id="certificates" className="border-t border-edge py-24 md:py-32">
      <div className="container-wide">
        <SectionHeading
          index="05"
          kicker="Notes"
          title={
            <>
              Study,
              <br />
              <span className="italic">credentials.</span>
            </>
          }
        />

        <ul>
          {certificates.map((cert, i) => (
            <Reveal
              key={cert.id}
              as="li"
              delay={i * 0.04}
              className="grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 border-t border-edge py-6 md:grid-cols-[4rem_1fr_10rem_auto]"
            >
              <span className="font-mono text-[11px] text-ink-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-2xl text-ink">{cert.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{cert.issuer}</p>
              </div>
              <p className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint md:block">
                {cert.date}
              </p>
              <button
                type="button"
                onClick={() => setActive(cert)}
                className="focus-ring link-line font-mono text-[11px] uppercase tracking-[0.16em] text-ink"
              >
                View
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/55"
              aria-label="Close certificate"
              onClick={() => setActive(null)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="relative z-10 w-full max-w-lg border border-edge bg-bg p-8"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="focus-ring absolute right-4 top-4 text-ink-faint hover:text-ink"
              >
                <X size={18} />
              </button>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">{active.date}</p>
              <h3 className="mt-3 font-display text-3xl text-ink">{active.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{active.issuer}</p>
              {active.credentialId && (
                <p className="mt-3 font-mono text-xs text-ink-faint">ID {active.credentialId}</p>
              )}
              {active.url ? (
                <div className="mt-8">
                  <TextLink href={active.url}>Open certificate</TextLink>
                </div>
              ) : (
                <p className="mt-8 text-sm text-ink-faint">Certificate URL not added yet.</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
