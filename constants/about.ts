import type { LucideIcon } from "lucide-react";
import { Code2, GitBranch, Layers, MousePointer2, Search, Zap } from "lucide-react";
import { METRICS } from "./metrics";

/** About page copy. Wording carried over unchanged from the previous design. */

export const ABOUT_HERO = {
  eyebrow: "About Us",
  title: "We Build Digital Systems That Move Businesses Forward.",
  intro:
    "We combine engineering, strategy, and modern design to create scalable digital experiences that help brands grow — sustainably and without compromise.",
  stats: [
    { value: `${METRICS.projectsDelivered}+`, label: "Projects delivered" },
    { value: `${METRICS.yearsOfCraft}+`, label: "Years of craft" },
    { value: `${METRICS.clientRetentionPct}%`, label: "Client retention" },
  ],
};

export const WHO_WE_ARE = {
  title: "We engineer modern digital experiences built for scale, performance, and long-term growth.",
  paragraphs: [
    "We are a focused digital agency that works at the intersection of engineering precision and creative strategy. Every project we take on is treated as a long-term system — not a one-time deliverable.",
    "Our team brings together product engineers, designers, and growth strategists who care deeply about the craft. We build things that work reliably, look exceptional, and grow with your business.",
  ],
};

export const MINDSET = {
  title: "Built around systems, performance, and growth",
  principles: [
    {
      title: "Systems First",
      description:
        "We design with the full system in mind — not just the current feature. Every decision considers what comes next.",
    },
    {
      title: "Performance Obsessed",
      description:
        "Speed is not an afterthought. We optimise at every layer — code, assets, infrastructure, and interaction.",
    },
    {
      title: "Design With Purpose",
      description:
        "Every visual decision serves a function. We do not add complexity for its own sake — clarity always wins.",
    },
    {
      title: "Built To Scale",
      description:
        "Architecture decisions made at the start determine how far you can grow. We make them count.",
    },
    {
      title: "Results Over Noise",
      description:
        "We measure success by outcomes, not output. Traffic, conversions, retention — not just deliverables.",
    },
  ],
};

export const PHILOSOPHY = {
  lines: ["Clean architecture.", "Fast interfaces.", "Scalable systems.", "Real results."],
  closing:
    "These are not aspirations. They are the standards we hold every piece of work to — from the first line of code to the final deployment.",
};

export const APART: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Fast Execution",
    description:
      "Strategies go live within days, not months. We move quickly without cutting corners — because speed is a feature.",
    icon: Zap,
  },
  {
    title: "Modern Stack",
    description:
      "Next.js, TypeScript, Tailwind, Node — tools chosen for longevity and developer velocity, not hype.",
    icon: Code2,
  },
  {
    title: "SEO-Aware",
    description:
      "Every site we build is structured to rank. Performance, semantics, and metadata — handled from day one.",
    icon: Search,
  },
  {
    title: "API-First",
    description:
      "We architect backends as clean, documented APIs from the start — so integrations are never an afterthought.",
    icon: GitBranch,
  },
  {
    title: "Scalable Systems",
    description:
      "Architecture built to grow. What works for 1,000 users should work for 100,000 — with only configuration changes.",
    icon: Layers,
  },
  {
    title: "Conversion-Focused UI",
    description:
      "Design decisions are informed by UX research and conversion data — not just aesthetics.",
    icon: MousePointer2,
  },
];

export const PROOF = [
  { value: `${METRICS.projectsDelivered}+`, label: "Projects delivered", sub: "Across web, mobile, and marketing" },
  { value: `${METRICS.lighthousePerfTargetPct}%`, label: "Performance focus", sub: "Target Lighthouse score on every build" },
  { value: `${METRICS.yearsOfCraft}+`, label: "Years of craft", sub: `Building digital products since ${METRICS.yearsSince}` },
  { value: `${METRICS.clientRetentionPct}%`, label: "Client retention rate", sub: "Clients who return for the next project" },
];

export const TECH = [
  { name: "Next.js", category: "Framework" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Node.js", category: "Runtime" },
  { name: "Python", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS", category: "Cloud" },
  { name: "React Native", category: "Mobile" },
  { name: "Framer Motion", category: "Animation" },
  { name: "Prisma", category: "ORM" },
  { name: "Redis", category: "Cache" },
];

export const DELIVERY = [
  {
    title: "Discovery",
    detail:
      "We immerse ourselves in your business, goals, and constraints. No assumptions — only listening, questioning, and mapping.",
  },
  {
    title: "Strategy",
    detail:
      "A clear plan with defined milestones, technology choices, and success metrics before a single line of code is written.",
  },
  {
    title: "Design",
    detail:
      "Interfaces shaped around your users — tested, iterated, and validated before the build phase begins.",
  },
  {
    title: "Development",
    detail:
      "Focused engineering sprints with full visibility. You see progress weekly, not just at the end.",
  },
  {
    title: "Optimisation",
    detail:
      "Performance audits, accessibility checks, SEO validation, and load testing before anything goes live.",
  },
  {
    title: "Launch",
    detail:
      "Coordinated deployment with monitoring in place from minute one. We stay close through the critical first weeks.",
  },
];

export const ABOUT_CTA = {
  title: "Let's build something that actually stands out",
  text:
    "We build modern digital experiences designed to scale, convert, and perform. Tell us about your project — we'll be in touch within one business day.",
};
