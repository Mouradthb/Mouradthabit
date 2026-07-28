import Link from "next/link";
import Image from "next/image";
import { profile } from "@/data/portfolio";
import styles from "./Hero.module.css";
import { TypewriterHeading } from "./TypewriterHeading";

export function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:gap-12 lg:px-10 lg:py-24">
      <div className="flex flex-col justify-center">
        <p className={`${styles.animateFadeInUp} mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[color:var(--color-accent-soft)] bg-[color:var(--color-accent-soft)] px-3 py-1 text-sm font-medium text-[color:var(--color-accent)]`}>
          Hey <span className={styles.doubleUnderline}>Friend</span> I'am Mourad THABIT{" "}
          <Image
            draggable={false}
            role="img"
            alt="👋"
            src="/hellob.svg"
            width={16}
            height={16}
            style={{ height: "1em", width: "1em", display: "inline-block", verticalAlign: "-0.1em" }}
          />
        </p>
        <TypewriterHeading
          as="h1"
          text="Product Builder — Workflow Automation &amp; SaaS Solutions"
          className={`${styles.animateFadeInUp} max-w-3xl text-4xl font-semibold leading-tight text-[color:var(--color-text-primary)] sm:text-5xl lg:text-6xl`}
        />
        <p className={`${styles.animateFadeInUp} mt-6 max-w-2xl text-lg leading-8 text-[color:var(--color-text-secondary)]`}>
          Je conçois et déploie des solutions digitales concrètes, depuis l&apos;analyse métier jusqu&apos;aux produits prêts à l&apos;usage, avec une approche centrée utilisateur et orientée impact.
        </p>
        <div className={`${styles.animateFadeInUp} mt-8 flex flex-col gap-3 sm:flex-row`}>
          <Link href="#projects" className="inline-flex items-center justify-center rounded-full bg-[color:var(--color-accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--color-accent-hover)] hover:scale-[1.02]">
            Voir mes projets
          </Link>
          <Link href="#contact" className="inline-flex items-center justify-center rounded-full border border-[color:var(--color-border)] px-6 py-3 text-sm font-semibold text-[color:var(--color-text-primary)] transition hover:border-[color:var(--color-accent)] hover:text-[color:var(--color-accent)]">
            Me contacter
          </Link>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div className={`${styles.photoOrb} ${styles.photoOrbFloat} group relative w-full max-w-sm overflow-hidden rounded-[32px]`}>
          {/* Halo lumineux */}
          <div className={styles.glow} />
          
          {/* 4 orbites avec blobs */}
          <div className={styles.orbitTrack}>
            <span className={styles.blob} />
          </div>
          <div className={styles.orbitTrack}>
            <span className={styles.blob} />
          </div>
          <div className={styles.orbitTrack}>
            <span className={styles.blob} />
          </div>
          <div className={styles.orbitTrack}>
            <span className={styles.blob} />
          </div>
          
          {/* Particules scintillantes */}
          <span className={styles.particle} />
          <span className={styles.particle} />
          <span className={styles.particle} />
          <span className={styles.particle} />
          <span className={styles.particle} />
          <span className={styles.particle} />
          
          {/* Photo */}
          <div className={`${styles.photoInner} relative`}>
            <Image
              src="/mourad-photo-hero.png"
              alt={profile.name}
              width={720}
              height={900}
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
