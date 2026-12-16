import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SolidLink } from "./LinkButtons";
import { SectionHeading } from "./SectionHeading";

/** Last section before the footer. Light on purpose, so it never blends into it. */
export function ClosingCta({
  title,
  children,
  className,
  href = "/contact",
  label = "Let's Talk",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section
      aria-label="Start a conversation"
      className={cn("bg-background-alt py-16 sm:py-20 lg:py-24", className)}
    >
      <div className="container flex flex-col items-center gap-8 text-center">
        <SectionHeading title={title} className="[&>p]:mx-auto [&>p]:text-balance">
          {children}
        </SectionHeading>
        <SolidLink href={href} className="px-7 py-3.5 sm:text-base">
          {label}
          <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden />
        </SolidLink>
      </div>
    </section>
  );
}
