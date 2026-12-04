import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import {
  AWSIcon,
  CeleryIcon,
  CloudflareIcon,
  CplusplusIcon,
  DigitalOceanIcon,
  FastAPIIcon,
  FirebaseIcon,
  GitHubActionsIcon,
  GrafanaIcon,
  HuggingFaceIcon,
  K6Icon,
  LangChainIcon,
  LangGraphIcon,
  MetaIcon,
  NginxIcon,
  OpenTelemetryIcon,
  PrometheusIcon,
  PyTorchIcon,
  RabbitMQIcon,
  RedisIcon,
  StripeIcon,
  YandexIcon,
} from "@/components/ui/svgs/brands";

export const DATA = {
  name: "Amzekhan Ilyas",
  firstName: "Ilyas",
  initials: "AI",
  url: "https://personal-portfolio-baonix-dec04.brawny-bell-6576.chatgpt.site",
  location: "Almaty, Kazakhstan",
  locationLink: "https://www.google.com/maps/place/Almaty",
  description:
    "the more you larp, the less you larp",
  summary:
    "SWE ",
  avatarUrl: "/ilyas-avatar.jpeg",
  skills: [
    // AI / ML
    { name: "LangGraph", icon: LangGraphIcon },
    { name: "LangChain", icon: LangChainIcon },
    { name: "Llama 3", icon: MetaIcon },
    { name: "QLoRA Fine-tuning", icon: HuggingFaceIcon },
    { name: "PyTorch", icon: PyTorchIcon },
    { name: "Yandex SpeechKit", icon: YandexIcon },
    // Backend / Data
    { name: "Python", icon: Python },
    { name: "TypeScript", icon: Typescript },
    { name: "FastAPI", icon: FastAPIIcon },
    { name: "PostgreSQL / pgvector", icon: Postgresql },
    { name: "Redis", icon: RedisIcon },
    { name: "Celery", icon: CeleryIcon },
    { name: "RabbitMQ", icon: RabbitMQIcon },
    // Frontend
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Node.js", icon: Nodejs },
    { name: "C++", icon: CplusplusIcon },
    // Infra / Observability
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
    { name: "GitHub Actions", icon: GitHubActionsIcon },
    { name: "Nginx", icon: NginxIcon },
    { name: "Cloudflare R2", icon: CloudflareIcon },
    { name: "Firebase Auth", icon: FirebaseIcon },
    { name: "Stripe", icon: StripeIcon },
    { name: "OpenTelemetry", icon: OpenTelemetryIcon },
    { name: "Prometheus", icon: PrometheusIcon },
    { name: "Grafana", icon: GrafanaIcon },
    { name: "k6", icon: K6Icon },
    { name: "AWS", icon: AWSIcon },
    { name: "DigitalOcean", icon: DigitalOceanIcon },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/BaonixD",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ilyas-amzekhan/",
        icon: Icons.linkedin,
        navbar: true,
      },
      Telegram: {
        name: "Telegram",
        url: "https://t.me/Baonix",
        icon: Icons.telegram,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Sandyq PRO, ТОО",
      title: "Full-Stack Developer",
      logoUrl: "/logos/company-neutral.svg",
      start: "Jun 2026",
      end: "Present",
      description: "Full-time · Remote · Shymkent, Kazakhstan.",
    },
  ],
  education: [
    {
      school: "Kazakh British Technical University",
      href: "https://kbtu.edu.kz",
      degree: "Bachelor of Science in Information Systems",
      logoUrl: "/logos/kbtu.png",
      start: "Sep 2024",
      end: "Jun 2028",
    },
  ],
  sandyqProject: {
    title: "Sandyq",
    subtitle: "Furniture & renovation services",
    description:
      "I developed Sandyq, a mobile service that connects customers with professionals for custom furniture and home renovations. Users can describe their project and budget, explore portfolios and reviews, and find the right specialist.",
    features:
      "Project requests, direct messaging and progress photo reports bring customers and professionals together in one app.",
    icon: "/projects/sandyq/icon.jpg",
    googlePlay: "https://play.google.com/store/apps/details?id=com.su.sandyk&hl=ru",
    appStore: "https://apps.apple.com/kz/app/sandyq/id6786641498",
  },
  featuredProject: {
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
  },
  achievements: [
    {
      title: "GovTech Camp Semifinalist",
      date: "October 12, 2026",
      description:
        "Reached the semifinals with team Barys404 in the Hospital Capacity & Admission Queues track.",
      certificate: "/certificates/govtech-camp-semifinalist.pdf",
    },
  ],
} as const;
