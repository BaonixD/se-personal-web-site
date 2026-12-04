import { BlurFade } from "@/shared/ui/blur-fade";
import { FADE_DELAY } from "@/shared/config/motion";
import { profile } from "@/entities/profile";
import { BlurFadeText } from "@/shared/ui/blur-fade";
import { Avatar, AvatarImage, AvatarFallback } from "@/shared/ui/avatar";

export function HeroSection() {
  return (
    <section id="hero">
      <div className="mx-auto w-full max-w-2xl space-y-8">
        <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
          <div className="gap-2 flex flex-col order-2 md:order-1">
            <BlurFadeText
              delay={FADE_DELAY}
              className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
              yOffset={8}
              text={`Hi, I'm ${profile.firstName}`}
            />
            <BlurFadeText
              className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl"
              delay={FADE_DELAY}
              text={profile.description}
            />
          </div>
          <BlurFade delay={FADE_DELAY} className="order-1 md:order-2">
            <Avatar className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-primary/10">
              <AvatarImage alt={profile.name} src={profile.avatarUrl} />
              <AvatarFallback>{profile.initials}</AvatarFallback>
            </Avatar>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
