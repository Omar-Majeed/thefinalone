"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { PORTFOLIO_CATEGORIES } from "@/constants/portfolio";
import type { PortfolioCategory, PortfolioProject } from "@/constants/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./ProjectCard";

export function HorizontalExplorer({ projects }: { projects: PortfolioProject[] }) {
  const [active, setActive] = useState<PortfolioCategory>("All");
  const reducedMotion = useReducedMotion();
  // A category every project shares would filter nothing, so it is left out.
  const filters = PORTFOLIO_CATEGORIES.filter((category) => {
    if (category === "All") return true;
    const count = projects.filter((p) => p.categories.includes(category)).length;
    return count > 0 && count < projects.length;
  });
  const filtered =
    active === "All" ? projects : projects.filter((project) => project.categories.includes(active));

  return (
    <section id="all-projects" className="scroll-mt-16 bg-background-alt py-12 sm:py-20 lg:py-24">
      <div className="container">
        <SectionHeading title="Find a little of your next project in ours.">
          Different industries, different ambitions. Take a closer look at what we built and how it
          works.
        </SectionHeading>

        <div className="mt-8 flex flex-col gap-4 lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter projects by service"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {filters.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={active === category}
                aria-controls="portfolio-results"
                onClick={() => setActive(category)}
                className={cn(
                  "min-h-11 shrink-0 rounded-xl border px-4 text-sm font-semibold transition-all duration-300 ease-out",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                  active === category
                    ? "border-primary bg-primary text-white shadow-[0_10px_24px_-12px_rgba(90,187,74,0.55)]"
                    : "border-[#E5E7EB] bg-white text-foreground hover:-translate-y-0.5 hover:border-primary/40",
                )}
              >
                {category === "All" ? "All projects" : category}
              </button>
            ))}
          </div>
          <p
            className="shrink-0 text-sm text-[#6B7280]"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          </p>
        </div>

        <div
          id="portfolio-results"
          className="relative mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:mt-8 lg:grid-cols-3"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.slug}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.24 }}
                className="min-w-0"
              >
                <ProjectCard project={project} label={active === "All" ? undefined : active} />
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
