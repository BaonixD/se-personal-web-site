import Image from "next/image";
import { FileText } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { buttonVariants } from "@/shared/ui/button";
import type { MedflowProject } from "../model/types";

export function MedflowProjectCard({ project }: { project: MedflowProject }) {
  return (
    <article className="overflow-hidden rounded-xl border border-border bg-card">
      <figure>
        <Image
          src={project.photo}
          alt={project.photoAlt}
          width={1280}
          height={1054}
          loading="lazy"
          className="block h-auto w-full"
        />
        <figcaption className="px-6 pt-3 text-sm text-muted-foreground">
          {project.photoCaption}
        </figcaption>
      </figure>
      <div className="flex flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="bg-accent text-accent-foreground">
            GovTech Camp · Semifinalist
          </Badge>
          <span className="text-sm text-muted-foreground">
            {project.date} · {project.team}
          </span>
        </div>
        <h3 className="text-2xl font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="text-base leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <Badge
              key={technology}
              variant="outline"
              className="text-sm font-medium"
            >
              {technology}
            </Badge>
          ))}
        </div>
        <a
          href={project.certificate}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({
            variant: "outline",
            className: "w-fit gap-2",
          })}
        >
          <FileText className="size-4" aria-hidden="true" />
          View certificate
        </a>
      </div>
    </article>
  );
}
