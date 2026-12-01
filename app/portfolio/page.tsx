import type { Metadata } from "next";

import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { canonical } from "@/lib/seo";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { FeaturedShowcase } from "@/components/portfolio/FeaturedShowcase";
import { HorizontalExplorer } from "@/components/portfolio/HorizontalExplorer";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import { PORTFOLIO_PROJECTS } from "@/constants/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Real client work Axenity has shipped — restaurants, trade services, marriage celebrancy, auto service with an internal AI booking agent, and a mobile-first PWA. Every project is live in production.",
  alternates: canonical("/portfolio"),
};

export default function PortfolioPage() {
  const featured = PORTFOLIO_PROJECTS.find((p) => p.slug === "tyre-express");

  return (
    <main className="bg-background">
      <Breadcrumb path="/portfolio" />
      <PortfolioHero projects={PORTFOLIO_PROJECTS} />
      {featured && <FeaturedShowcase project={featured} />}
      <HorizontalExplorer projects={PORTFOLIO_PROJECTS} />
      <FinalCTA className="bg-white" />
      <Footer />
    </main>
  );
}
