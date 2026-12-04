import type { Achievement } from "./types";
export const achievements = [
  {
    title: "GovTech Camp Semifinalist",
    date: "October 12, 2026",
    description:
      "Reached the semifinals with team Barys404 in the Hospital Capacity & Admission Queues track.",
    certificate: "/certificates/govtech-camp-semifinalist.pdf",
  },
] as const satisfies readonly Achievement[];
