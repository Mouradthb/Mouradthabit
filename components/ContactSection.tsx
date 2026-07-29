import Link from "next/link";
import { profile } from "@/data/portfolio";

const contactLinks = [
  { label: profile.email, href: `mailto:${profile.email}`, icon: "✉" },
  { label: profile.phone, href: `tel:${profile.phone}`, icon: "☎" },
  { label: "LinkedIn", href: profile.linkedin, icon: "in" },
  { label: "GitHub", href: profile.github, icon: "GH" },
  /*{ label: profile.portfolio, href: profile.portfolio, icon: "↗" },*/
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24"
    >
      <div className="rounded-[28px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-8 shadow-md sm:p-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--color-accent)]">
          Contact
        </p>

        <h2 className="text-3xl font-semibold text-[color:var(--color-text-primary)] sm:text-4xl">
          Discutons d’un prochain projet ou d’une automatisation à créer.
        </h2>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row">
          {contactLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="
                flex flex-1 items-center gap-3
                rounded-[20px]
                border border-[color:var(--color-border)]
                px-5 py-4
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[color:var(--color-accent)]
                hover:shadow-md
              "
            >
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[color:var(--color-accent-soft)] text-sm font-semibold text-[color:var(--color-accent)]">
                {item.icon}
              </span>

              <span className="truncate text-sm font-medium text-[color:var(--color-text-secondary)]">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
