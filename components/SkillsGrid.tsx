import { skills } from "@/data/portfolio";

const skillGroups = [
  { title: "Langages", items: skills.languages },
  { title: "Frameworks", items: skills.frameworks },
  { title: "Outils", items: skills.tools },
  { title: "Soft skills", items: skills.softSkills },
];

export function SkillsGrid() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--color-accent)]">Compétences</p>
        <h2 className="text-3xl font-semibold text-[color:var(--color-text-primary)] sm:text-4xl">
          Un stack polyvalent au service de l’automatisation et des produits numériques
        </h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {skillGroups.map((group) => (
          <div key={group.title} className="rounded-[20px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-[color:var(--color-text-primary)]">{group.title}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="rounded-full bg-[color:var(--color-accent-soft)] px-3 py-2 text-sm font-medium text-[color:var(--color-accent)]">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
