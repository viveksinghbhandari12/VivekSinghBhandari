import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Loader2 } from "lucide-react";
import { portfolio } from "../data/portfolio";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import TextLink from "./ui/TextLink";

const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || "";

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  function validate() {
    const next = {};
    if (!values.name.trim()) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email.";
    if (values.message.trim().length < 10) next.message = "Message should be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    if (!FORM_ENDPOINT) {
      setState("error");
      return;
    }

    setState("loading");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setState("success");
      setValues({ name: "", email: "", message: "" });
    } catch {
      setState("error");
    }
  }

  return (
    <section id="contact" className="border-t border-edge py-24 md:py-32">
      <div className="container-wide">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-faint">
            <span className="text-accent">07</span> / Contact
          </p>
          <h2 className="mt-4 max-w-[10ch] font-display text-[clamp(3.2rem,10vw,7.5rem)] leading-[0.88] tracking-[-0.03em] text-ink">
            Let’s build
            <br />
            <span className="italic">something.</span>
          </h2>
          <p className="mt-8 max-w-md text-lg text-ink-muted">
            Have an idea, an opportunity, or a role in mind?
          </p>
        </Reveal>

        <div className="mt-14 grid gap-16 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="space-y-6">
            <TextLink href={`mailto:${portfolio.email}`} external={false}>
              Email me
            </TextLink>
            <div className="flex flex-col gap-3 font-mono text-sm text-ink-muted">
              <div className="flex flex-wrap items-center gap-3">
                <a className="focus-ring link-line w-fit" href={`mailto:${portfolio.email}`}>
                  {portfolio.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="focus-ring inline-flex items-center gap-1.5 border border-edge bg-elevated px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:border-accent hover:text-ink"
                >
                  {copied ? (
                    <>
                      <Check size={11} className="text-accent" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={11} />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <TextLink href={portfolio.github}>GitHub</TextLink>
              <TextLink href={portfolio.linkedin}>LinkedIn</TextLink>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={handleSubmit} noValidate className="border-t border-edge pt-8">
              <Field
                label="Name"
                name="name"
                value={values.name}
                onChange={(v) => setValues((s) => ({ ...s, name: v }))}
                error={errors.name}
              />
              <Field
                label="Email"
                name="email"
                type="email"
                value={values.email}
                onChange={(v) => setValues((s) => ({ ...s, email: v }))}
                error={errors.email}
              />
              <Field
                label="Message"
                name="message"
                as="textarea"
                rows={5}
                value={values.message}
                onChange={(v) => setValues((s) => ({ ...s, message: v }))}
                error={errors.message}
              />

              <Button type="submit" variant="primary" disabled={state === "loading"} arrow={state !== "loading"}>
                {state === "loading" ? (
                  <>
                    <Loader2 size={14} className="animate-spin" /> Sending
                  </>
                ) : (
                  "Send"
                )}
              </Button>

              {state === "success" && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-sm text-ink-muted">
                  Message sent. I’ll reply by email.
                </motion.p>
              )}
              {state === "error" && !FORM_ENDPOINT && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-sm text-ink-muted">
                  The form isn’t wired yet — email{" "}
                  <a href={`mailto:${portfolio.email}`} className="text-accent link-line">
                    {portfolio.email}
                  </a>
                  .
                </motion.p>
              )}
              {state === "error" && FORM_ENDPOINT && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-sm text-ink-muted">
                  Couldn’t send that. Try emailing {portfolio.email} directly.
                </motion.p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, value, onChange, error, as = "input", ...rest }) {
  const Tag = as;
  return (
    <div className="mb-8">
      <label htmlFor={name} className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
        {label}
      </label>
      <Tag
        id={name}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="focus-ring w-full border-0 border-b border-edge bg-transparent px-0 py-2 text-sm text-ink placeholder:text-ink-faint"
        {...rest}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs text-ink-muted">
          {error}
        </p>
      )}
    </div>
  );
}
