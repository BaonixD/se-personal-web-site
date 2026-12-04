"use client";
import type { ReactNode } from "react";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

type BlurFadeProps = {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  yOffset?: number;
  inView?: boolean;
  blur?: string;
};

export function BlurFade({
  children,
  className,
  duration = 0.4,
  delay = 0,
  yOffset = 6,
  inView = false,
  blur = "6px",
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, margin: "-50px" });
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      initial={
        reducedMotion
          ? false
          : { y: -yOffset, opacity: 0, filter: "blur(" + blur + ")" }
      }
      animate={
        !inView || visible
          ? { y: 0, opacity: 1, filter: "blur(0px)" }
          : { y: -yOffset, opacity: 0, filter: "blur(" + blur + ")" }
      }
      transition={{
        delay: reducedMotion ? 0 : 0.04 + delay,
        duration: reducedMotion ? 0 : duration,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
