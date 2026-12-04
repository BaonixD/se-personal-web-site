import { DATA } from "@/data/resume";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { FileText } from "lucide-react";
import SandyqProject from "@/components/section/sandyq-project";

export default function ProjectsSection() {
    return (
        <div>
            <div className="flex min-h-0 flex-col gap-y-8">
                <div className="flex flex-col gap-y-4 items-center justify-center">
                    <div className="flex items-center w-full">
                        <div
                            className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent"

                        />
                        <div className="border bg-primary z-10 rounded-xl px-4 py-1">
                            <span className="text-primary-foreground text-sm font-medium">My Projects</span>
                        </div>
                        <div
                            className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent"

                        />
                    </div>
                    <div className="flex flex-col gap-y-3 items-center justify-center">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Check out my latest work</h2>

                    </div>
                </div>
                <article className="overflow-hidden rounded-xl border border-border bg-card">
                    <figure>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={DATA.featuredProject.photo}
                            alt={DATA.featuredProject.photoAlt}
                            width={1280}
                            height={1054}
                            loading="lazy"
                            className="block h-auto w-full"
                        />
                        <figcaption className="px-6 pt-3 text-sm text-muted-foreground">
                            {DATA.featuredProject.photoCaption}
                        </figcaption>
                    </figure>
                    <div className="flex flex-col gap-4 p-6">
                        <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-accent text-accent-foreground">GovTech Camp · Semifinalist</Badge>
                            <span className="text-sm text-muted-foreground">{DATA.featuredProject.date} · {DATA.featuredProject.team}</span>
                        </div>
                        <h3 className="text-2xl font-semibold tracking-tight">{DATA.featuredProject.title}</h3>
                        <p className="text-base leading-relaxed text-muted-foreground">{DATA.featuredProject.description}</p>
                        <div className="flex flex-wrap gap-2">
                            {DATA.featuredProject.technologies.map((technology) => (
                                <Badge key={technology} variant="outline" className="text-sm font-medium">{technology}</Badge>
                            ))}
                        </div>
                        <a
                            href={DATA.featuredProject.certificate}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={buttonVariants({ variant: "outline", className: "w-fit gap-2" })}
                        >
                            <FileText className="size-4" aria-hidden="true" />
                            View certificate
                        </a>
                    </div>
                </article>
                <SandyqProject />
            </div>
        </div>
    );
}
