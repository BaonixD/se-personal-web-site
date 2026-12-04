"use client";
import type { HTMLAttributes } from "react";
import { useEffect, useRef } from "react";
import { cn } from "@/shared/lib/class-names";

type FlickeringGridProps = HTMLAttributes<HTMLDivElement> & {
  squareSize?: number;
  gridGap?: number;
  flickerChance?: number;
  color?: string;
  width?: number;
  height?: number;
  maxOpacity?: number;
};

function resolveCanvasColor(color: string, container: HTMLElement) {
  const sample = document.createElement("span");
  sample.style.color = color;
  sample.style.visibility = "hidden";
  container.appendChild(sample);
  const resolved = getComputedStyle(sample).color;
  sample.remove();
  const context = document.createElement("canvas").getContext("2d");
  if (!context) return [0, 0, 0];
  context.fillStyle = resolved;
  context.fillRect(0, 0, 1, 1);
  return Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3);
}

export function FlickeringGrid({
  squareSize = 4,
  gridGap = 6,
  flickerChance = 0.3,
  color = "var(--foreground)",
  width,
  height,
  maxOpacity = 0.3,
  className,
  ...props
}: FlickeringGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !container || !context) return;
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let frame = 0;
    let previousTime = 0;
    let visible = false;
    let columns = 0;
    let rows = 0;
    let opacities = new Float32Array();
    let rgb = resolveCanvasColor(color, container);
    const spacing = squareSize + gridGap;
    function draw() {
      if (!context || !canvas) return;
      context.clearRect(0, 0, canvas.width, canvas.height);
      for (let column = 0; column < columns; column += 1) {
        for (let row = 0; row < rows; row += 1) {
          context.fillStyle = `rgba(${rgb.join(",")},${opacities[column * rows + row]})`;
          context.fillRect(
            column * spacing,
            row * spacing,
            squareSize,
            squareSize,
          );
        }
      }
    }
    function animate(time: number) {
      const elapsed = previousTime
        ? Math.min((time - previousTime) / 1000, 0.1)
        : 0;
      previousTime = time;
      for (let index = 0; index < opacities.length; index += 1) {
        if (Math.random() < flickerChance * elapsed)
          opacities[index] = Math.random() * maxOpacity;
      }
      draw();
      frame = requestAnimationFrame(animate);
    }
    function updateAnimation() {
      cancelAnimationFrame(frame);
      previousTime = 0;
      if (
        visible &&
        !motionPreference.matches &&
        document.visibilityState !== "hidden"
      )
        frame = requestAnimationFrame(animate);
      else draw();
    }
    function resize() {
      if (!canvas || !container || !context) return;
      const canvasWidth = width ?? container.clientWidth;
      const canvasHeight = height ?? container.clientHeight;
      const pixelRatio = window.devicePixelRatio || 1;
      canvas.width = Math.round(canvasWidth * pixelRatio);
      canvas.height = Math.round(canvasHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      columns = Math.floor(canvasWidth / spacing);
      rows = Math.floor(canvasHeight / spacing);
      opacities = Float32Array.from(
        { length: columns * rows },
        () => Math.random() * maxOpacity,
      );
      draw();
    }
    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateAnimation();
    });
    const themeObserver = new MutationObserver(() => {
      rgb = resolveCanvasColor(color, container);
      draw();
    });
    resize();
    resizeObserver.observe(container);
    intersectionObserver.observe(canvas);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    motionPreference.addEventListener("change", updateAnimation);
    document.addEventListener("visibilitychange", updateAnimation);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      motionPreference.removeEventListener("change", updateAnimation);
      document.removeEventListener("visibilitychange", updateAnimation);
    };
  }, [color, flickerChance, gridGap, height, maxOpacity, squareSize, width]);
  return (
    <div
      ref={containerRef}
      className={cn("h-full w-full", className)}
      {...props}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none h-full w-full"
      />
    </div>
  );
}
