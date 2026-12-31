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
      { id: "projects", label: "Go to Work", icon: Briefcase, run: () => scrollTo("projects") },
      { id: "about", label: "Go to About", icon: User, run: () => scrollTo("about") },
      { id: "skills", label: "Go to Skills", icon: Code2, run: () => scrollTo("skills") },
      {
        id: "work-experience",
        label: "Go to Experience (Heptley)",
        icon: Briefcase,
        run: () => scrollTo("work-experience"),
      },
      { id: "certificates", label: "Go to Notes", icon: Award, run: () => scrollTo("certificates") },
      {
        id: "github-section",
        label: "Go to GitHub Activity",
        icon: FaGithub,
        run: () => scrollTo("github"),
      },
      { id: "github", label: "Open GitHub Profile", icon: FaGithub, run: () => window.open(portfolio.github, "_blank") },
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
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[18vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button type="button" className="absolute inset-0 bg-black/55" aria-label="Close command palette" onClick={() => setOpen(false)} />
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="relative z-10 w-full max-w-lg overflow-hidden border border-edge bg-bg"
          >
            <div className="flex items-center gap-3 border-b border-edge px-4 py-3">
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHighlighted(0);
                }}
                onKeyDown={handleKey}
                placeholder="Jump to…"
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
              />
              <kbd className="font-mono text-[10px] text-ink-faint">esc</kbd>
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
                    className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm ${
                      highlighted === i ? "bg-elevated-2 text-ink" : "text-ink-muted"
                    }`}
                  >
                    <cmd.icon size={14} />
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
