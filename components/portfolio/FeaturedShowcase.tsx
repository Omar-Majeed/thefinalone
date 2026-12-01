import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import type { PortfolioProject } from "@/constants/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepList } from "@/components/ui/StepList";
import { DeviceFrame } from "./DeviceFrame";

export function FeaturedShowcase({ project }: { project: PortfolioProject }) {
  return (
    <section id="featured-work" className="scroll-mt-16 bg-white py-12 sm:py-20 lg:py-24">
      <div className="container">
        <SectionHeading
          title={
            <>
              Different challenges.
              <br />
              The same attention to detail.
            </>
          }
        >
          Every project connects a business need to a working solution. This one pairs an online
          store with an AI agent that handles bookings.
        </SectionHeading>

        <article className="mt-8 overflow-hidden rounded-xl border border-[#E5E7EB] bg-background-alt lg:mt-12">
          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-12 lg:p-10">
            <DeviceFrame project={project} sizes="(min-width: 1024px) 640px, 100vw" />

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                Website + AI automation
              </p>
              <h3 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {project.clientName}
              </h3>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-[#6B7280]">
                <MapPin className="h-4 w-4" aria-hidden />
                {project.location}
              </p>
              <dl className="mt-6 space-y-5">
                <div>
                  <dt className="text-base font-semibold text-foreground">The need</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                    {project.need}
                  </dd>
                </div>
                <div>
                  <dt className="text-base font-semibold text-foreground">What we built</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                    {project.built}
                  </dd>
                </div>
              </dl>
              <Link
                href={`/portfolio/${project.slug}`}
                className="group/link mt-7 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary transition-colors duration-300 hover:text-primary-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Read case study
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                  strokeWidth={2}
                  aria-hidden
                />
              </Link>
            </div>
          </div>

          <div className="border-t border-[#E5E7EB] bg-white p-5 sm:p-8 lg:p-10">
            <StepList steps={project.howItWorks} />
          </div>
        </article>
      </div>
    </section>
  );
}
