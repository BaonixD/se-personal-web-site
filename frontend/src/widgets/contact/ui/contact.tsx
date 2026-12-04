import { BlurFade } from "@/shared/ui/blur-fade";
import { FADE_DELAY } from "@/shared/config/motion";
import { ContactContent } from "./contact-content";

export function ContactSection() {
  return (
    <section id="contact">
      <BlurFade delay={FADE_DELAY * 16}>
        <ContactContent />
      </BlurFade>
    </section>
  );
}
