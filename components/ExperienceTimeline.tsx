import { experiences } from "@/data/portfolio";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--color-accent)]">Expérience</p>
        <h2 className="text-3xl font-semibold text-[color:var(--color-text-primary)] sm:text-4xl">
          Une trajectoire orientée produit, automation et livraison digitale
        </h2>
      </div>

      <div className="relative space-y-8 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-[color:var(--color-border)] md:before:left-6">
        {experiences.map((item, index) => (
          <article key={item.company + index} className="relative pl-12 md:pl-16">
            <span className="absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-[color:var(--color-accent)] bg-[color:var(--color-accent-soft)] text-sm font-semibold text-[color:var(--color-accent)] md:left-2">
              {index + 1}
            </span>
            <div className="rounded-[20px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-sm">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-[color:var(--color-text-primary)]">{item.role}</h3>
                  <p className="text-base font-medium text-[color:var(--color-accent)]">{item.company}</p>
                </div>
                <p className="text-sm font-medium text-[color:var(--color-text-secondary)]">{item.period}</p>
              </div>
              <ul className="mt-5 space-y-3 text-[color:var(--color-text-secondary)]">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[color:var(--color-accent)]" />
                    <span className="leading-7">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
