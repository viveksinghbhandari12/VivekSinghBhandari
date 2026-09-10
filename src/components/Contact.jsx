import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Mail, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { portfolio } from "../data/portfolio";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || "";

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | loading | success | error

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
      // No backend/service configured — be honest about it instead of
      // pretending the message was sent.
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
    <section id="contact" className="py-24 md:py-32">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <SectionHeading
              title="Let's build something together."
              description="Have a role, a project, or just a question about something I've built? I read everything that comes through here."
            />
            <div className="flex flex-col gap-4">
              <ContactLink href={`mailto:${portfolio.email}`} icon={Mail} label={portfolio.email} />
              <ContactLink href={portfolio.github} icon={FaGithub} label="GitHub" />
              <ContactLink href={portfolio.linkedin} icon={FaLinkedin} label="LinkedIn" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-edge bg-elevated p-6 md:p-8">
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

              <Button type="submit" variant="primary" className="mt-2 w-full" disabled={state === "loading"}>
                {state === "loading" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    <Send size={15} /> Send message
                  </>
                )}
              </Button>

              {state === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-sm text-cyan"
                >
                  Message sent — thanks for reaching out. I'll reply by email soon.
                </motion.p>
              )}
              {state === "error" && !FORM_ENDPOINT && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-sm text-ink-muted"
                >
                  This form isn't wired to a backend yet — please reach out directly at{" "}
                  <a href={`mailto:${portfolio.email}`} className="font-medium text-accent hover:underline">
                    {portfolio.email}
                  </a>
                  .
                </motion.p>
              )}
              {state === "error" && FORM_ENDPOINT && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-sm text-red-400"
                >
                  Something went wrong sending your message. Try emailing {portfolio.email} directly.
                </motion.p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactLink({ href, icon: Icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="focus-ring group flex items-center gap-3 rounded-xl border border-edge bg-elevated px-5 py-4 text-ink-muted transition-colors hover:border-accent/50 hover:text-ink"
    >
      <Icon size={18} className="text-accent" />
      <span className="text-sm">{label}</span>
    </a>
  );
}

function Field({ label, name, value, onChange, error, as = "input", ...rest }) {
  const Tag = as;
  return (
    <div className="mb-5">
      <label htmlFor={name} className="mb-2 block text-sm text-ink-muted">
        {label}
      </label>
      <Tag
        id={name}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="focus-ring w-full rounded-lg border border-edge bg-bg px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint"
        {...rest}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
