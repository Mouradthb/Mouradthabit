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
          <div className="group w-full max-w-md overflow-hidden rounded-[28px] transition duration-300 hover:-translate-y-1 hover:scale-[1.02]">
            <Image
              src="/mourad-photo-v2.png"
              alt="Portrait de Mourad Thabit"
              width={720}
              height={900}
              className="h-auto w-full rounded-[28px] object-cover transition duration-300 group-hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
