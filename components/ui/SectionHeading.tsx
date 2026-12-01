import { cn } from "@/lib/utils";

/** One heading scale for section headings on the services and portfolio pages. */
export function SectionHeading({
  title,
  children,
  className,
}: {
  title: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
        {title}
      </h2>
      {children && (
        <p className="mt-4 max-w-[58ch] text-pretty text-base text-[#6B7280] sm:text-lg">
          {children}
        </p>
      )}
    </div>
  );
}
