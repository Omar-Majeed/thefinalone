import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Database,
  Globe,
  Megaphone,
  Palette,
  Search,
  Server,
  Smartphone,
} from "lucide-react";

export type ServiceItem = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

/** Single source for service names and links. Navigation and footer read this too. */
export const SERVICE = {
  web: {
    title: "Web Development",
    description: "Marketing sites, platforms and web apps built for speed and security.",
    href: "/services/web-development",
    icon: Globe,
  },
  backend: {
    title: "Backend & API Development",
    description: "Secure APIs and systems that support complex workflows and growth.",
    href: "/services/backend-api-development",
    icon: Server,
  },
  mobile: {
    title: "Mobile App Development",
    description: "iOS and Android apps with a stable, maintainable foundation.",
    href: "/services/mobile-app-development",
    icon: Smartphone,
  },
  design: {
    title: "UI/UX Design",
    description: "Interfaces, design systems and user journeys people find easy to use.",
    href: "/services/ui-ux-design",
    icon: Palette,
  },
  ai: {
    title: "AI Integration",
    description: "Practical AI features and automations that reduce manual effort.",
    href: "/services/ai-integration",
    icon: Bot,
  },
  scraping: {
    title: "Web Scraping",
    description: "Reliable pipelines that turn public web data into business insight.",
    href: "/services/web-scraping",
    icon: Database,
  },
  seo: {
    title: "SEO",
    description: "Technical SEO, structure and speed that help people find you.",
    href: "/services/seo",
    icon: Search,
  },
  marketing: {
    title: "Digital Marketing",
    description: "Campaigns, landing pages and analytics that bring qualified enquiries.",
    href: "/services/digital-marketing",
    icon: Megaphone,
  },
} as const satisfies Record<string, ServiceItem>;

export type ServiceGroup = {
  id: "build" | "design-ai" | "grow";
  title: string;
  summary: string;
  services: ServiceItem[];
};

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "build",
    title: "Build",
    summary: "Websites, apps and the systems behind them.",
    services: [SERVICE.web, SERVICE.backend, SERVICE.mobile],
  },
  {
    id: "design-ai",
    title: "Design & AI",
    summary: "Better experiences, smarter workflows and useful data.",
    services: [SERVICE.design, SERVICE.ai, SERVICE.scraping],
  },
  {
    id: "grow",
    title: "Grow",
    summary: "Get found, then turn that attention into customers.",
    services: [SERVICE.seo, SERVICE.marketing],
  },
];

/** All eight services in page order, for menus and the footer. */
export const SERVICE_LINKS = SERVICE_GROUPS.flatMap((group) =>
  group.services.map(({ title, href }) => ({ label: title, href })),
);

export type ServiceGoal = {
  id: string;
  label: string;
  advice: string;
  services: ServiceItem[];
};

export const SERVICE_GOALS: ServiceGoal[] = [
  {
    id: "website",
    label: "I need a new website",
    advice:
      "Plan the design and the build together, so the site looks right and performs well from day one.",
    services: [SERVICE.web, SERVICE.design],
  },
  {
    id: "app",
    label: "I'm planning an app",
    advice:
      "Start with how people will use it, then build the app and the system that powers it side by side.",
    services: [SERVICE.mobile, SERVICE.backend],
  },
  {
    id: "system",
    label: "My system can't keep up",
    advice:
      "Find what is holding it back first. Often the backend needs work before the screens do.",
    services: [SERVICE.backend, SERVICE.web],
  },
  {
    id: "manual",
    label: "I want to cut manual work",
    advice:
      "Pick one repetitive task, automate it well, and connect it to the tools you already use.",
    services: [SERVICE.ai, SERVICE.backend],
  },
  {
    id: "customers",
    label: "I need more customers",
    advice:
      "SEO builds lasting visibility and marketing brings demand sooner. They work best together.",
    services: [SERVICE.seo, SERVICE.marketing],
  },
  {
    id: "data",
    label: "I need data from the web",
    advice:
      "Collect the data reliably first, then use AI to sort it, summarise it or act on it.",
    services: [SERVICE.scraping, SERVICE.ai],
  },
];

/** Promises already published on the contact page. Keep the two in step. */
export const SERVICE_REASONS = [
  {
    title: "A reply within one business day",
    detail: "We review every message personally.",
  },
  {
    title: "A free audit to start",
    detail: "Included with every first call.",
  },
  {
    title: "No sales scripts",
    detail: "Just a real conversation about what you need.",
  },
  {
    title: "No lock-in",
    detail: "Flexible engagement models that fit how you work.",
  },
];

export const SERVICE_FAQS = [
  {
    question: "How much will my project cost?",
    answer:
      "It depends on the scope. Tell us what you need to achieve and we will recommend an approach and quote for it. Every first call includes a free audit.",
  },
  {
    question: "How long does a project take?",
    answer:
      "That depends on size and complexity. We define the scope during discovery, then plan the architecture and delivery before development starts.",
  },
  {
    question: "Can I start with just one service?",
    answer:
      "Yes. Each service works on its own and you can add others later. Our engagement models are flexible, with no lock-in.",
  },
  {
    question: "How will I know how the work is going?",
    answer:
      "We build in focused iterations with continuous review, so you see real progress throughout the project.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We stay engaged after deployment, with monitoring and optimisation to keep your platform fast, secure and reliable.",
  },
];
