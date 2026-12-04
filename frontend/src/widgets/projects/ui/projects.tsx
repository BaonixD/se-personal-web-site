import { BlurFade } from "@/shared/ui/blur-fade";
import { FADE_DELAY } from "@/shared/config/motion";
import { ProjectsContent } from "./projects-content";

export function ProjectsSection() {
  return (
    <section id="projects">
      <BlurFade delay={FADE_DELAY * 11}>
        <ProjectsContent />
      </BlurFade>
    </section>
  );
}
