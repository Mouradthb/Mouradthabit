import { About } from "@/components/About";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ContactSection } from "@/components/ContactSection";
import { EducationList } from "@/components/EducationList";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SkillsGrid } from "@/components/SkillsGrid";

export default function Home() {
  return (
    <div className="min-h-screen bg-[color:var(--color-bg)]">
      <Header />
      <main>
        <RevealOnScroll delay={0}>
          <Hero />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <About />
        </RevealOnScroll>

        <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 rounded-[28px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-8 shadow-sm md:grid-cols-3 md:p-10">
            <AnimatedCounter end={2} suffix="+" label="Années d'expérience" />
            <AnimatedCounter end={4} suffix="+" label="Projets livrés" />
            <AnimatedCounter end={12} suffix="+" label="Technologies maîtrisées" />
            {/*<AnimatedCounter end={500} suffix="+" label="Cafés ☕" duration={3000} />:*/}
          </div>
        </section>

        <RevealOnScroll delay={0.15}>
          <ExperienceTimeline />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <SkillsGrid />
        </RevealOnScroll>

        <RevealOnScroll delay={0.15}>
          <ProjectsGrid />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <EducationList />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <ContactSection />
        </RevealOnScroll>
      </main>
      <Footer />
    </div>
  );
}
