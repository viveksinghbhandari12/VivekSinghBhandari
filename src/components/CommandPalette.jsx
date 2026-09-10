import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  Award,
  Briefcase,
  Code2,
  FileText,
  Home,
  Mail,
  Moon,
  Sparkles,
  User,
} from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function CommandPalette({ toggleTheme }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(0);

  const commands = useMemo(
    () => [
      { id: "home", label: "Go to Home", icon: Home, run: () => scrollTo("home") },
      { id: "about", label: "Go to About", icon: User, run: () => scrollTo("about") },
      { id: "skills", label: "Go to Skills", icon: Code2, run: () => scrollTo("skills") },
      { id: "projects", label: "Go to Projects", icon: Briefcase, run: () => scrollTo("projects") },
      { id: "certificates", label: "Go to Certificates", icon: Award, run: () => scrollTo("certificates") },
      { id: "github", label: "Open GitHub", icon: FaGithub, run: () => window.open(portfolio.github, "_blank") },
      { id: "linkedin", label: "Open LinkedIn", icon: FaLinkedin, run: () => window.open(portfolio.linkedin, "_blank") },
      {
        id: "resume",
        label: "Download resume",
        icon: FileText,
        run: () => portfolio.resume && window.open(portfolio.resume, "_blank"),
      },
      { id: "contact", label: "Contact me", icon: Mail, run: () => scrollTo("contact") },
      { id: "theme", label: "Toggle theme", icon: Moon, run: () => toggleTheme() },
    ],
    [toggleTheme]
  );

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    function onKeyDown(e) {
      const isMeta = e.metaKey || e.ctrlKey;
      if (isMeta && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setHighlighted(0);
    }
  }, [open]);

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  function handleKey(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlighted((h) => Math.min(h + 1, filtered.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlighted((h) => Math.max(h - 1, 0));
    }
    if (e.key === "Enter" && filtered[highlighted]) {
      filtered[highlighted].run();
      setOpen(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[15vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-edge-strong bg-elevated shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-edge px-4 py-3">
              <Sparkles size={16} className="text-accent" />
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHighlighted(0);
                }}
                onKeyDown={handleKey}
                placeholder="Type a command…"
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
              />
              <kbd className="rounded border border-edge px-1.5 py-0.5 font-mono text-[10px] text-ink-faint">esc</kbd>
            </div>
            <ul className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-ink-faint">No matching commands.</li>
              )}
              {filtered.map((cmd, i) => (
                <li key={cmd.id}>
                  <button
                    onMouseEnter={() => setHighlighted(i)}
                    onClick={() => {
                      cmd.run();
                      setOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      highlighted === i ? "bg-elevated-2 text-ink" : "text-ink-muted"
                    }`}
                  >
                    <cmd.icon size={15} />
                    {cmd.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
