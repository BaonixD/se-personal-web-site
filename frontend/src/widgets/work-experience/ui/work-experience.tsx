import { BlurFade } from "@/shared/ui/blur-fade";
import { FADE_DELAY } from "@/shared/config/motion";
import { WorkExperienceList } from "./work-experience-list";

export function WorkExperienceSection() {
  return (
    <section id="work">
      <div className="flex min-h-0 flex-col gap-y-6">
        <BlurFade delay={FADE_DELAY * 5}>
          <h2 className="text-xl font-bold">Work Experience</h2>
        </BlurFade>
        <BlurFade delay={FADE_DELAY * 6}>
          <WorkExperienceList />
        </BlurFade>
      </div>
    </section>
  );
}
