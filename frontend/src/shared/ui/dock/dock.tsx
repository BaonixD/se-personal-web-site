"use client";
import { cn } from "@/shared/lib/class-names";
import {
  motion,
  type MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { createContext, useContext, useRef, type ReactNode } from "react";
import { useDockMagnification } from "./use-dock-magnification";

interface DockProps {
  className?: string;
  children: ReactNode;
  magnification?: number;
  distance?: number;
}

interface DockIconProps {
  className?: string;
  children?: ReactNode;
}

const DEFAULT_MAGNIFICATION = 60;

const DEFAULT_DISTANCE = 100;

const ICON_SIZE_RATIO = 0.5;

const SPRING = { mass: 0.1, stiffness: 150, damping: 12 };

interface DockContextValue {
  mouseX: MotionValue<number>;
  magnification: number;
  distance: number;
  baseSize: number;
  canMagnify: boolean;
}

const DockContext = createContext<DockContextValue | null>(null);

const Dock = ({
  className,
  children,
  magnification = DEFAULT_MAGNIFICATION,
  distance = DEFAULT_DISTANCE,
}: DockProps) => {
  const mouseX = useMotionValue(Infinity);
  const canMagnify = useDockMagnification();
  const baseSize = canMagnify ? 40 : 44;
  return (
    <DockContext.Provider
      value={{ mouseX, magnification, distance, baseSize, canMagnify }}
    >
      <motion.div
        onPointerMove={(event) => {
          if (canMagnify && event.pointerType !== "touch") {
            mouseX.set(event.clientX);
          }
        }}
        onPointerLeave={() => mouseX.set(Infinity)}
        onPointerCancel={() => mouseX.set(Infinity)}
        className={cn(
          "mx-auto w-max h-full flex items-end justify-center overflow-visible rounded-full border",
          className,
        )}
      >
        {children}
      </motion.div>
    </DockContext.Provider>
  );
};

function useDockContext() {
  const context = useContext(DockContext);
  if (!context) {
    throw new Error("DockIcon must be used within a Dock component");
  }
  return context;
}

const DockIcon = ({ className, children }: DockIconProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { mouseX, magnification, distance, baseSize, canMagnify } =
    useDockContext();
  const targetSize = canMagnify ? magnification : baseSize;
  const distanceCalc = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });
  const containerSize = useSpring(
    useTransform(
      distanceCalc,
      [-distance, 0, distance],
      [baseSize, targetSize, baseSize],
    ),
    SPRING,
  );
  const iconSize = useSpring(
    useTransform(
      distanceCalc,
      [-distance, 0, distance],
      [
        baseSize * ICON_SIZE_RATIO,
        targetSize * ICON_SIZE_RATIO,
        baseSize * ICON_SIZE_RATIO,
      ],
    ),
    SPRING,
  );
  return (
    <motion.div
      ref={ref}
      style={{
        width: canMagnify ? containerSize : baseSize,
        height: canMagnify ? containerSize : baseSize,
      }}
      className={cn(
        "relative flex aspect-square items-center justify-center rounded-full shrink-0",
        className,
      )}
    >
      <motion.div
        style={{
          width: canMagnify ? iconSize : baseSize * ICON_SIZE_RATIO,
          height: canMagnify ? iconSize : baseSize * ICON_SIZE_RATIO,
        }}
        className="flex items-center justify-center"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export { Dock, DockIcon };

export type { DockProps, DockIconProps };
