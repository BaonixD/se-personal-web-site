import { BlurFade } from "@/shared/ui/blur-fade";
import { FADE_DELAY } from "@/shared/config/motion";
import { profile } from "@/entities/profile";

export function AboutSection() {
  return (
    <section id="about">
      <div className="flex min-h-0 flex-col gap-y-4">
        <BlurFade delay={FADE_DELAY * 3}>
          <h2 className="text-xl font-bold">About</h2>
        </BlurFade>
        <BlurFade delay={FADE_DELAY * 4}>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>{profile.summary}</p>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
