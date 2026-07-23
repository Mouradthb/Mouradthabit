import { About } from "@/components/About";
import { ContactSection } from "@/components/ContactSection";
import { EducationList } from "@/components/EducationList";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { SkillsGrid } from "@/components/SkillsGrid";

export default function Home() {
  return (
    <div className="min-h-screen bg-[color:var(--color-bg)]">
      <Header />
      <main>
        <Hero />
        <About />
        <ExperienceTimeline />
        <SkillsGrid />
        <ProjectsGrid />
        <EducationList />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
