"use client";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/shared/lib/class-names";

type LogoImageProps = {
  src: string;
  alt: string;
  className?: string;
};

export function LogoImage({ src, alt, className }: LogoImageProps) {
  const [failed, setFailed] = useState(false);
  const classes = cn(
    "size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none",
    className,
  );
  if (!src || failed)
    return <div aria-hidden="true" className={cn(classes, "bg-muted")} />;
  return (
    <Image
      src={src}
      alt={alt}
      width={40}
      height={40}
      className={classes}
      onError={() => setFailed(true)}
    />
  );
}
