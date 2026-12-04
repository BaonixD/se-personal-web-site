import type {
  Profile,
  SocialLink,
  WorkExperience,
  Education,
  Skill,
} from "./types";
export const profile = {
  name: "Amzekhan Ilyas",
  firstName: "Ilyas",
  initials: "AI",
  url: "https://personal-portfolio-baonix-dec04.brawny-bell-6576.chatgpt.site",
  description: "the more you larp, the less you larp",
  summary: "SWE ",
  avatarUrl: "/ilyas-avatar.jpeg",
} as const satisfies Profile;
export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/BaonixD",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ilyas-amzekhan/",
    icon: "linkedin",
  },
  {
    label: "Telegram",
    href: "https://t.me/Baonix",
    icon: "telegram",
  },
] as const satisfies readonly SocialLink[];
export const workExperience = [
  {
    company: "Sandyq PRO, ТОО",
    title: "Full-Stack Developer",
    logoUrl: "/logos/company-neutral.svg",
    start: "Jun 2026",
    end: "Present",
    description: "Full-time · Remote · Shymkent, Kazakhstan.",
  },
] as const satisfies readonly WorkExperience[];
export const education = [
  {
    school: "Kazakh British Technical University",
    href: "https://kbtu.edu.kz",
    degree: "Bachelor of Science in Information Systems",
    logoUrl: "/logos/kbtu.png",
    start: "Sep 2024",
    end: "Jun 2028",
  },
] as const satisfies readonly Education[];
export const skills = [
  {
    name: "LangGraph",
    icon: "LangGraphIcon",
  },
  {
    name: "LangChain",
    icon: "LangChainIcon",
  },
  {
    name: "Llama 3",
    icon: "MetaIcon",
  },
  {
    name: "QLoRA Fine-tuning",
    icon: "HuggingFaceIcon",
  },
  {
    name: "PyTorch",
    icon: "PyTorchIcon",
  },
  {
    name: "Yandex SpeechKit",
    icon: "YandexIcon",
  },
  {
    name: "Python",
    icon: "Python",
  },
  {
    name: "TypeScript",
    icon: "Typescript",
  },
  {
    name: "FastAPI",
    icon: "FastAPIIcon",
  },
  {
    name: "PostgreSQL / pgvector",
    icon: "Postgresql",
  },
  {
    name: "Redis",
    icon: "RedisIcon",
  },
  {
    name: "Celery",
    icon: "CeleryIcon",
  },
  {
    name: "RabbitMQ",
    icon: "RabbitMQIcon",
  },
  {
    name: "React",
    icon: "ReactLight",
  },
  {
    name: "Next.js",
    icon: "NextjsIconDark",
  },
  {
    name: "Node.js",
    icon: "Nodejs",
  },
  {
    name: "C++",
    icon: "CplusplusIcon",
  },
  {
    name: "Docker",
    icon: "Docker",
  },
  {
    name: "Kubernetes",
    icon: "Kubernetes",
  },
  {
    name: "GitHub Actions",
    icon: "GitHubActionsIcon",
  },
  {
    name: "Nginx",
    icon: "NginxIcon",
  },
  {
    name: "Cloudflare R2",
    icon: "CloudflareIcon",
  },
  {
    name: "Firebase Auth",
    icon: "FirebaseIcon",
  },
  {
    name: "Stripe",
    icon: "StripeIcon",
  },
  {
    name: "OpenTelemetry",
    icon: "OpenTelemetryIcon",
  },
  {
    name: "Prometheus",
    icon: "PrometheusIcon",
  },
  {
    name: "Grafana",
    icon: "GrafanaIcon",
  },
  {
    name: "k6",
    icon: "K6Icon",
  },
  {
    name: "AWS",
    icon: "AWSIcon",
  },
  {
    name: "DigitalOcean",
    icon: "DigitalOceanIcon",
  },
] as const satisfies readonly Skill[];
