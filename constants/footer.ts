import { SERVICE_LINKS } from "./services-page";

export type FooterLink = { label: string; href: string };

export const FOOTER_NAV: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export const FOOTER_SERVICES: FooterLink[] = SERVICE_LINKS;

export const FOOTER_CONTACT = {
  email: "contact@axenity.com",
  phone: "0410090600",
  location: "Harris Park, NSW Australia",
} as const;

export const FOOTER_SOCIALS: { label: string; href: string }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
  { label: "X", href: "https://x.com" },
];

export const FOOTER_LEGAL: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export const FOOTER_COPY = {
  tagline: "Building scalable digital solutions for modern businesses.",
} as const;
