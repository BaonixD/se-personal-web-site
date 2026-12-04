"use client";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/shared/lib/class-names";

type BlurFadeTextProps = {
  text: string;
  className?: string;
  delay?: number;
  yOffset?: number;
};

export function BlurFadeText({
  text,
  className,
  delay = 0,
  yOffset = 8,
}: BlurFadeTextProps) {
  const reducedMotion = useReducedMotion();
  return (
    <div className="flex">
      <motion.span
        initial={
          reducedMotion
            ? false
            : { y: -yOffset, opacity: 0, filter: "blur(8px)" }
        }
        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
        transition={{
          duration: reducedMotion ? 0 : 0.4,
          delay: reducedMotion ? 0 : delay,
          ease: "easeOut",
        }}
        className={cn("inline-block", className)}
      >
        {text}
      </motion.span>
    </div>
  );
}
