import { navLinks, portfolio } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-edge py-10">
      <div className="container-wide flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl italic text-ink">{portfolio.shortName}</p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
            © {new Date().getFullYear()} · {portfolio.role}
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="focus-ring font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
