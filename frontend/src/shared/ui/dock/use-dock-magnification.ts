"use client";

import { useSyncExternalStore } from "react";

const query =
  "(min-width: 640px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(query).matches;
}

export function useDockMagnification() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
