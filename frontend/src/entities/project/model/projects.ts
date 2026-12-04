import type { MedflowProject, SandyqProject } from "./types";
export const medflowProject = {
  title: "MedFlow AI",
  event: "GovTech Camp",
  date: "October 2026",
  team: "Barys404",
  description:
    "MedFlow AI is a prototype designed to help hospitals anticipate demand and plan resources. Our team trained a CatBoost model on historical data to forecast future hospital workload. I developed the FastAPI backend. Barys404 advanced to the GovTech Camp semifinals in the Hospital Capacity & Admission Queues track. We also took part in Digital Bridge in Astana.",
  technologies: ["Python", "FastAPI", "CatBoost", "Forecasting"],
  photo: "/projects/barys404-digital-bridge.jpeg",
  photoAlt: "The Barys404 team at Digital Bridge in Astana",
  photoCaption: "Our team at Digital Bridge, Astana.",
  certificate: "/certificates/govtech-camp-semifinalist.pdf",
} as const satisfies MedflowProject;
export const sandyqProject = {
  title: "Sandyq",
  subtitle: "Furniture & renovation services",
  description:
    "I developed Sandyq, a mobile service that connects customers with professionals for custom furniture and home renovations. Users can describe their project and budget, explore portfolios and reviews, and find the right specialist.",
  features:
    "Project requests, direct messaging and progress photo reports bring customers and professionals together in one app.",
  icon: "/projects/sandyq/icon.jpg",
  googlePlay:
    "https://play.google.com/store/apps/details?id=com.su.sandyk&hl=ru",
  appStore: "https://apps.apple.com/kz/app/sandyq/id6786641498",
} as const satisfies SandyqProject;
