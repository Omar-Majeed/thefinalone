import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin } from "lucide-react";
import type { PortfolioProject } from "@/constants/portfolio";
import { cn } from "@/lib/utils";

/** Compact row on phones, full card from the small breakpoint up. */
export function ProjectCard({
  project,
  label = project.categories[0],
}: {
  project: PortfolioProject;
  label?: string;
}) {
  const isMobile = project.screenshot.orientation === "mobile";

  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className="group/card flex h-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-white transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_40px_-20px_rgba(17,24,39,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:flex-col"
    >
      <span
        className={cn(
          "relative block w-28 shrink-0 overflow-hidden sm:aspect-[16/10] sm:w-full",
          isMobile ? "bg-[#f5c442]" : "bg-[#E5E7EB]",
        )}
      >
        {isMobile ? (
          <span className="absolute inset-x-0 top-4 mx-auto block w-16 overflow-hidden rounded-xl border-4 border-foreground sm:top-5 sm:w-[38%] sm:rounded-[20px]">
            <Image
              src={project.screenshot.src}
              alt={project.screenshot.alt}
              width={750}
              height={1624}
              sizes="160px"
              className="block h-auto w-full"
            />
          </span>
        ) : (
          <Image
            src={project.screenshot.src}
            alt={project.screenshot.alt}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 220px"
            className="object-cover object-[30%_top] transition-transform duration-500 group-hover/card:scale-[1.04] sm:object-top"
          />
        )}
      </span>

      <span className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          {label}
        </span>
        <span className="mt-1 text-base font-semibold tracking-tight text-foreground sm:mt-2 sm:text-xl">
          {project.clientName}
        </span>
        <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#6B7280] sm:text-sm">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
          {project.location}
        </span>

        <span className="mt-2 text-sm leading-relaxed text-[#6B7280] sm:hidden">
          {project.highlights[0].title}, {project.highlights[1].title.toLowerCase()}
        </span>
        <span className="mt-5 hidden space-y-2.5 sm:block">
          {project.highlights.map((item) => (
            <span key={item.title} className="flex items-start gap-2.5 text-sm text-[#4B5563]">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} aria-hidden />
              {item.title}
            </span>
          ))}
        </span>

        <span className="mt-auto hidden items-center gap-1.5 pt-6 text-sm font-semibold text-primary sm:inline-flex">
          View project
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover/card:translate-x-1"
            strokeWidth={2}
            aria-hidden
          />
        </span>
      </span>
    </Link>
  );
}
