import { education } from "@/data/portfolio";

export function EducationList() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--color-accent)]">Formation</p>
        <h2 className="text-3xl font-semibold text-[color:var(--color-text-primary)] sm:text-4xl">
          Une base technique et scientifique solide
        </h2>
      </div>
      <div className="space-y-4">
        {education.map((item) => (
          <div key={item.school} className="rounded-[20px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-sm">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-[color:var(--color-text-primary)]">{item.school}</h3>
                <p className="text-base text-[color:var(--color-text-secondary)]">{item.degree}</p>
              </div>
              <div className="text-sm text-[color:var(--color-text-muted)]">
                <p>{item.location}</p>
                <p>{item.period}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
