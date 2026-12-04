import { BlurFade } from "@/shared/ui/blur-fade";
import { FADE_DELAY } from "@/shared/config/motion";
import { skills } from "@/entities/profile";
import { SkillIcon } from "@/shared/ui/icons";

export function SkillsSection() {
  return (
    <section id="skills">
      <div className="flex min-h-0 flex-col gap-y-4">
        <BlurFade delay={FADE_DELAY * 9}>
          <h2 className="text-xl font-bold">Skills</h2>
        </BlurFade>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, id) => (
            <BlurFade key={skill.name} delay={FADE_DELAY * 10 + id * 0.05}>
              <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-4 flex items-center gap-2">
                <SkillIcon
                  name={skill.icon}
                  className="size-4 rounded overflow-hidden object-contain"
                />
                <span className="text-foreground text-sm font-medium">
                  {skill.name}
                </span>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
