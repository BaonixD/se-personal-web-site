import Image from "next/image";
import type { SandyqProject } from "../model/types";
import { buttonVariants } from "@/shared/ui/button";
import { Apple, Play } from "lucide-react";

export function SandyqProjectCard({ project }: { project: SandyqProject }) {
  return (
    <article
      id="sandyq"
      className="overflow-hidden rounded-xl border border-border bg-card"
    >
      <div className="flex flex-col gap-5 p-6">
        <div className="flex items-center gap-4">
          <Image
            src={project.icon}
            alt="Sandyq app icon"
            width={56}
            height={56}
            className="size-14 shrink-0 rounded-xl border border-border object-contain"
          />
          <div className="min-w-0">
            <h3 className="text-2xl font-semibold tracking-tight">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {project.subtitle}
            </p>
          </div>
        </div>
        <p className="text-base leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <p className="text-base leading-relaxed text-muted-foreground">
          {project.features}
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={project.googlePlay}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: "outline",
              className: "gap-2",
            })}
          >
            <Play className="size-4" aria-hidden="true" />
            Google Play
          </a>
          <a
            href={project.appStore}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: "outline",
              className: "gap-2",
            })}
          >
            <Apple className="size-4" aria-hidden="true" />
            App Store
          </a>
        </div>
      </div>
    </article>
  );
}
