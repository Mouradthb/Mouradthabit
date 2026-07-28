import Link from "next/link";
import { profile } from "@/data/portfolio";

const navItems = [
  { label: "À propos", href: "#about" },
  { label: "Compétences", href: "#skills" },
  { label: "Projets", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--color-border)]/80 bg-[color:var(--color-bg)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        <Link href="#top" className="flex items-center gap-3">
          <img src="/MTLG.png" alt="Mourad Thabit logo" className="h-20 w-auto" />
          {/*<span className="text-lg font-semibold tracking-tight text-[color:var(--color-text-primary)]">
            {profile.name}
          </span>*/}
        </Link>
        <nav aria-label="Menu principal" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-[color:var(--color-text-secondary)] transition hover:text-[color:var(--color-accent)]">
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href="/cv-mourad-thabit.pdf"
          download
          className="inline-flex items-center justify-center rounded-full bg-[color:var(--color-accent)] px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-[color:var(--color-accent-hover)] hover:scale-[1.02]"
        >
          Télécharger mon CV
        </a>
      </div>
    </header>
  );
}
