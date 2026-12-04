import type { ReactNode } from "react";
import { NavigationDock } from "@/widgets/navigation";
import { FlickeringGrid } from "@/shared/ui/flickering-grid";
import { cn } from "@/shared/lib/class-names";
import { AppProviders } from "../providers/app-providers";
import { geist, geistMono } from "../config/fonts";

export function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative",
          geist.variable,
          geistMono.variable,
        )}
      >
        <AppProviders>
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[100px] overflow-hidden z-0"
          >
            <FlickeringGrid
              className="h-full w-full"
              squareSize={2}
              gridGap={2}
              style={{
                maskImage: "linear-gradient(to bottom, black, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black, transparent)",
              }}
            />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto pt-12 sm:pt-24 pb-[calc(7rem+env(safe-area-inset-bottom,0px))] px-6">
            {children}
          </div>
          <NavigationDock />
        </AppProviders>
      </body>
    </html>
  );
}
