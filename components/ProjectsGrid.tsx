import Link from "next/link";
import { projects } from "@/data/portfolio";

export function ProjectsGrid() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--color-accent)]">Projets</p>
          <h2 className="text-3xl font-semibold text-[color:var(--color-text-primary)] sm:text-4xl">
            Des projets de productisation, d’automatisation et d’impact réel
          </h2>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="flex h-full flex-col rounded-[20px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xl font-semibold text-[color:var(--color-text-primary)]">{project.title}</h3>
              {project.isPrivate ? (
                <span className="rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-bg-alt)] px-3 py-1 text-xs font-medium text-[color:var(--color-text-secondary)]">
                  Projet client / code privé
                </span>
              ) : (
                <span className="rounded-full bg-[color:var(--color-accent-soft)] px-3 py-1 text-xs font-semibold text-[color:var(--color-accent)]">
                  Public
                </span>
              )}
            </div>

            <p className="mt-4 flex-1 text-base leading-7 text-[color:var(--color-text-secondary)]">{project.description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tag) => (
                <span key={tag} className="rounded-full bg-[color:var(--color-accent-soft)] px-3 py-1 text-sm font-medium text-[color:var(--color-accent)]">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3">
              {project.isPrivate ? (
                <span className="text-sm font-medium text-[color:var(--color-text-muted)]">Aucun repo public disponible</span>
              ) : (
                project.githubUrl && (
                  <Link href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-border)] px-3 py-2 text-sm font-medium text-[color:var(--color-text-secondary)] transition hover:border-[color:var(--color-accent)] hover:text-[color:var(--color-accent)]">
                    <span aria-hidden="true">↗</span>
                    Voir GitHub
                  </Link>
                )
              )}
              {project.demoUrl && (
                <Link href={project.demoUrl} target="_blank" rel="noreferrer" className="text-sm font-medium text-[color:var(--color-accent)] transition hover:text-[color:var(--color-accent-hover)]">
                  Voir la démo
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
