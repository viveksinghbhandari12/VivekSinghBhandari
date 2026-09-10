import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { navLinks, portfolio } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-edge py-12">
      <div className="container-page">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <p className="font-display text-lg text-ink">{portfolio.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{portfolio.summary}</p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm sm:flex sm:gap-12">
            <nav className="flex flex-col gap-2">
              {navLinks.slice(0, 4).map((l) => (
                <a key={l.href} href={l.href} className="focus-ring text-ink-muted hover:text-ink">
                  {l.label}
                </a>
              ))}
            </nav>
            <nav className="flex flex-col gap-2">
              {navLinks.slice(4).map((l) => (
                <a key={l.href} href={l.href} className="focus-ring text-ink-muted hover:text-ink">
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex gap-4">
            <a href={portfolio.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="focus-ring text-ink-muted hover:text-ink">
              <FaGithub size={18} />
            </a>
            <a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="focus-ring text-ink-muted hover:text-ink">
              <FaLinkedin size={18} />
            </a>
            <a href={`mailto:${portfolio.email}`} aria-label="Email" className="focus-ring text-ink-muted hover:text-ink">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-edge pt-6 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {portfolio.name}. All rights reserved.</p>
          <p>Built with React, Framer Motion &amp; ☕</p>
        </div>
      </div>
    </footer>
  );
}
