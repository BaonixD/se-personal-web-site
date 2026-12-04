import { Award, FileText } from "lucide-react";
import { buttonVariants } from "@/shared/ui/button";
import type { Achievement } from "../model/types";

export function AchievementCard({ achievement }: { achievement: Achievement }) {
  return (
    <article className="flex items-start gap-4 rounded-xl border border-border p-5 sm:p-6">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
        <Award className="size-5" aria-hidden="true" />
      </span>
      <div className="flex min-w-0 flex-col gap-3">
        <div>
          <h3 className="font-semibold">{achievement.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {achievement.date}
          </p>
        </div>
        <p className="text-base leading-relaxed text-muted-foreground">
          {achievement.description}
        </p>
        <a
          href={achievement.certificate}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({
            variant: "link",
            className: "h-auto w-fit gap-2 p-0",
          })}
        >
          <FileText className="size-4" aria-hidden="true" />
          View certificate
        </a>
      </div>
    </article>
  );
}
