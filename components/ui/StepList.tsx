import { cn } from "@/lib/utils";

export type Step = { title: string; detail: string; points?: string[] };

/** Numbered steps, using the same badges as the home page process section. */
export function StepList({ steps, className }: { steps: Step[]; className?: string }) {
  return (
    <ol
      className={cn(
        "grid gap-7 lg:gap-10",
        steps.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "lg:grid-cols-3",
        className,
      )}
    >
      {steps.map((step, i) => (
        <li key={step.title} className="flex gap-4 lg:block">
          <span
            aria-hidden
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="lg:mt-5">
            <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              {step.title}
            </h3>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-[#6B7280] sm:text-base">
              {step.detail}
            </p>
            {step.points && (
              <ul className="mt-4 hidden space-y-1.5 text-sm font-medium text-foreground lg:block">
                {step.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
