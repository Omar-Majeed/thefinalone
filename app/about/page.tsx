import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { canonical } from "@/lib/seo";
import {
  AboutCTA,
  AboutHero,
  HowWeThink,
  MetricsSection,
  Philosophy,
  ProcessTimeline,
  TechStack,
  TheTeam,
  WhatSetsUsApart,
  WhoWeAre,
} from "@/components/about/AboutSections";

export const metadata: Metadata = {
  title: "About Us | Digital Agency",
  description:
    "We combine engineering, strategy, and modern design to create scalable digital experiences that help brands grow sustainably.",
  alternates: canonical("/about"),
};

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      <Breadcrumb path="/about" />
      <AboutHero />
      <WhoWeAre />
      <TheTeam />
      <HowWeThink />
      <Philosophy />
      <WhatSetsUsApart />
      <MetricsSection />
      <TechStack />
      <ProcessTimeline />
      <AboutCTA />
      <Footer />
    </main>
  );
}
