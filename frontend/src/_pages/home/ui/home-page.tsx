import { HeroSection } from "@/widgets/hero";
import { AboutSection } from "@/widgets/about";
import { WorkExperienceSection } from "@/widgets/work-experience";
import { EducationSection } from "@/widgets/education";
import { SkillsSection } from "@/widgets/skills";
import { ProjectsSection } from "@/widgets/projects";
import { AchievementsSection } from "@/widgets/achievements";
import { ContactSection } from "@/widgets/contact";

export function HomePage() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <HeroSection />
      <AboutSection />
      <WorkExperienceSection />
      <EducationSection />
      <SkillsSection />
      <ProjectsSection />
      <AchievementsSection />
      <ContactSection />
    </main>
  );
}
