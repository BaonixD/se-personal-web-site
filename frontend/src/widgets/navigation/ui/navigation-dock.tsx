import type { ReactNode } from "react";
import Link from "next/link";
import { HomeIcon } from "lucide-react";
import { socialLinks } from "@/entities/profile";
import { ThemeToggle } from "@/features/theme-toggle";
import { Dock, DockIcon } from "@/shared/ui/dock";
import { Separator } from "@/shared/ui/separator";
import { SocialIcon } from "@/shared/ui/icons";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from "@/shared/ui/tooltip";

const iconClassName =
  "rounded-3xl cursor-pointer size-full bg-background p-0 text-muted-foreground hover:text-primary hover:bg-accent hover:border-primary/25 backdrop-blur-3xl border border-border transition-colors";

function DockTooltip({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent
        side="top"
        sideOffset={8}
        className="rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"
      >
        <p>{label}</p>
        <TooltipArrow className="fill-primary" />
      </TooltipContent>
    </Tooltip>
  );
}

export function NavigationDock() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30">
      <Dock className="z-50 pointer-events-auto relative h-14 p-2 w-fit mx-auto flex gap-2 border bg-card/90 backdrop-blur-3xl shadow-[0_0_10px_3px] shadow-primary/5">
        <DockTooltip label="Home">
          <Link href="/" aria-label="Home">
            <DockIcon className={iconClassName}>
              <HomeIcon className="size-full rounded-sm overflow-hidden object-contain" />
            </DockIcon>
          </Link>
        </DockTooltip>
        <Separator
          orientation="vertical"
          className="h-2/3 m-auto w-px bg-border"
        />
        {socialLinks.map((link) => (
          <DockTooltip key={link.icon} label={link.label}>
            <a
              href={link.href}
              aria-label={link.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              <DockIcon className={iconClassName}>
                <SocialIcon
                  name={link.icon}
                  className="size-full rounded-sm overflow-hidden object-contain"
                />
              </DockIcon>
            </a>
          </DockTooltip>
        ))}
        <Separator
          orientation="vertical"
          className="h-2/3 m-auto w-px bg-border"
        />
        <DockTooltip label="Theme">
          <DockIcon className={iconClassName}>
            <ThemeToggle className="size-full cursor-pointer" />
          </DockIcon>
        </DockTooltip>
      </Dock>
    </div>
  );
}
