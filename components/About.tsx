import Image from "next/image";
import { profile } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--color-accent)]">À propos</p>
          <h2 className="text-3xl font-semibold text-[color:var(--color-text-primary)] sm:text-4xl">
            Je transforme des besoins complexes en solutions simples, utiles et durables.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[color:var(--color-text-secondary)]">
            {profile.summary}
          </p>
          <p className="mt-6 text-lg leading-8 text-[color:var(--color-text-secondary)]">
            Mon approche mêle stratégie produit, développement web, automatisation et design d’expérience pour créer des outils facilement adoptés par les équipes et les utilisateurs.
          </p>
        </div>
        <div className="flex justify-center">
          <div className="w-full max-w-md rounded-[28px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-3 shadow-md">
            <Image
              src="/mourad-photo.jpg"
              alt="Portrait de Mourad Thabit"
              width={720}
              height={900}
              className="h-auto w-full rounded-[22px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
