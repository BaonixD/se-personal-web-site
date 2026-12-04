import Link from "next/link";
import { HomeIcon } from "lucide-react";
import { SunIcon } from "@radix-ui/react-icons";
import { socialLinks } from "@/entities/profile";
import { ThemeToggle } from "@/features/theme-toggle";
import { Dock, DockIcon } from "@/shared/ui/dock";
import { Separator } from "@/shared/ui/separator";
import { SocialIcon } from "@/shared/ui/icons";

const iconClassName =
  "rounded-3xl cursor-pointer size-full bg-background p-0 text-muted-foreground hover:text-primary hover:bg-accent hover:border-primary/25 backdrop-blur-3xl border border-border transition-colors";

const linkClassName =
  "shrink-0 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [touch-action:manipulation] [-webkit-tap-highlight-color:transparent]";

export function NavigationDock() {
  return (
    <nav
      aria-label="Quick links"
      className="pointer-events-none fixed inset-x-0 z-30 px-[12px]"
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 12px)" }}
    >
      <Dock className="z-50 pointer-events-auto relative h-[64px] sm:h-14 p-[8px] w-fit max-w-full mx-auto flex gap-[6px] sm:gap-2 border bg-card/90 backdrop-blur-3xl shadow-[0_0_10px_3px] shadow-primary/5">
        <Link href="/" aria-label="Home" className={linkClassName}>
          <DockIcon className={iconClassName}>
            <HomeIcon className="size-full rounded-sm overflow-hidden object-contain" />
          </DockIcon>
        </Link>
        <Separator
          orientation="vertical"
          className="h-2/3 m-auto w-px bg-border"
        />
        {socialLinks.map((link) => (
          <a
            key={link.icon}
            href={link.href}
            aria-label={link.label}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            <DockIcon className={iconClassName}>
              <SocialIcon
                name={link.icon}
                className="size-full rounded-sm overflow-hidden object-contain"
              />
            </DockIcon>
          </a>
        ))}
        <Separator
          orientation="vertical"
          className="h-2/3 m-auto w-px bg-border"
        />
        <ThemeToggle className={linkClassName + " h-auto w-auto p-0"}>
          <DockIcon className={iconClassName}>
            <SunIcon className="size-full" aria-hidden="true" />
          </DockIcon>
        </ThemeToggle>
      </Dock>
    </nav>
  );
}
