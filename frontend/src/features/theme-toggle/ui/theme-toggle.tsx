"use client";
import type { ReactNode } from "react";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/class-names";

type ThemeToggleProps = {
  className?: string;
  children?: ReactNode;
};

export function ThemeToggle({ className, children }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      aria-label="Toggle color theme"
      type="button"
      variant="link"
      size="icon"
      className={cn(className)}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      {children ?? (
        <>
          <SunIcon className="h-full w-full" />
          <MoonIcon className="hidden h-full w-full" />
        </>
      )}
    </Button>
  );
}
