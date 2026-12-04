import { BlurFade } from "@/shared/ui/blur-fade";
import { FADE_DELAY } from "@/shared/config/motion";
import { achievements, AchievementCard } from "@/entities/achievement";

export function AchievementsSection() {
  return (
    <section id="achievements">
      <BlurFade delay={FADE_DELAY * 15}>
        <div className="flex flex-col gap-6">
          <h2 className="text-xl font-bold">Achievements</h2>
          {achievements.map((achievement) => (
            <AchievementCard
              key={achievement.title}
              achievement={achievement}
            />
          ))}
        </div>
      </BlurFade>
    </section>
  );
}
