import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Moon, Sun, Search } from "lucide-react";
import { navLinks, portfolio } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(["home", ...navLinks.map((l) => l.href.slice(1))]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-edge bg-bg/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="container-wide flex h-16 items-center justify-between">
        <a href="#home" className="focus-ring font-mono text-[11px] uppercase tracking-[0.22em] text-ink">
          {portfolio.initials}
          <span className="text-accent"> /</span>
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`focus-ring relative font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    isActive ? "text-ink" : "text-ink-faint hover:text-ink"
                  }`}
                >
                  <span className="mr-2 text-ink-faint">{link.index}</span>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-0 -bottom-1 h-px bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }))
            }
            aria-label="Open command palette"
            className="focus-ring hidden items-center gap-2 border border-edge bg-elevated/60 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint transition-colors hover:border-edge-strong hover:text-ink sm:inline-flex"
          >
            <Search size={12} />
            <span>Jump</span>
            <kbd className="border-l border-edge pl-2 text-[9px] text-ink-muted">⌘K</kbd>
          </button>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="focus-ring inline-flex h-10 w-10 items-center justify-center text-ink lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-edge bg-bg lg:hidden"
          >
            <ul className="container-wide flex flex-col py-6">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="focus-ring flex items-baseline justify-between border-b border-edge py-4 text-ink"
                  >
                    <span className="font-display text-3xl italic">{link.label}</span>
                    <span className="font-mono text-[11px] text-ink-faint">{link.index}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === "dark";
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      aria-pressed={!isDark}
      className="focus-ring inline-flex h-9 w-9 items-center justify-center text-ink-muted transition-colors hover:text-ink"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="flex"
        >
          {isDark ? <Moon size={16} /> : <Sun size={16} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
