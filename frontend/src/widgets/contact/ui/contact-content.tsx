import Link from "next/link";
import { socialLinks } from "@/entities/profile";

export function ContactContent() {
  const telegram = socialLinks.find((link) => link.icon === "telegram");
  if (!telegram) return null;
  return (
    <div className="border rounded-xl p-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-primary-foreground text-sm font-medium">
          Contact
        </span>
      </div>
      <div
        aria-hidden="true"
        className="coordinate-grid absolute inset-0 h-1/2 rounded-xl overflow-hidden"
      />
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          Get in Touch
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          Want to chat? Just shoot me a dm{" "}
          <Link
            href={telegram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            on Telegram
          </Link>{" "}
          and I&apos;ll respond whenever I can. I will ignore all soliciting.
        </p>
      </div>
    </div>
  );
}
