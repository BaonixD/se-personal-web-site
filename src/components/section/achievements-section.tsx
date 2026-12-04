import { DATA } from "@/data/resume";
import { buttonVariants } from "@/components/ui/button";
import { Award, FileText } from "lucide-react";

export default function AchievementsSection() {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold">Achievements</h2>
      {DATA.achievements.map((achievement) => (
        <article key={achievement.title} className="flex items-start gap-4 rounded-xl border border-border p-5 sm:p-6">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <Award className="size-5" aria-hidden="true" />
          </span>
          <div className="flex min-w-0 flex-col gap-3">
            <div>
              <h3 className="font-semibold">{achievement.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{achievement.date}</p>
            </div>
            <p className="text-base leading-relaxed text-muted-foreground">{achievement.description}</p>
            <a href={achievement.certificate} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "link", className: "h-auto w-fit gap-2 p-0" })}>
              <FileText className="size-4" aria-hidden="true" />
              View certificate
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
