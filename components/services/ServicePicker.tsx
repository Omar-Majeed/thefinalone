"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICE_GOALS } from "@/constants/services-page";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Every panel is in the HTML, so search engines and no-JS readers get them all. */
export function ServicePicker() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    const last = SERVICE_GOALS.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="bg-background-alt py-12 sm:py-20 lg:py-24">
      <div className="container">
        <SectionHeading title="Not sure which service you need?">
          Pick what you want to achieve and we will point you to the right place.
        </SectionHeading>

        <div className="mt-8 grid gap-6 lg:mt-12 lg:grid-cols-[5fr_7fr] lg:gap-10">
          <div
            role="tablist"
            aria-label="What do you want to achieve?"
            onKeyDown={onKeyDown}
            className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1 lg:content-start"
          >
            {SERVICE_GOALS.map((goal, i) => (
              <button
                key={goal.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`goal-tab-${goal.id}`}
                aria-controls={`goal-panel-${goal.id}`}
                aria-selected={i === active}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  "min-h-11 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all duration-300 ease-out lg:px-5 lg:py-3.5",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                  i === active
                    ? "border-primary bg-primary text-white shadow-[0_10px_24px_-12px_rgba(90,187,74,0.55)]"
                    : "border-[#E5E7EB] bg-white text-foreground hover:-translate-y-0.5 hover:border-primary/40",
                )}
              >
                {goal.label}
              </button>
            ))}
          </div>

          {/* All panels share one grid cell, so switching never moves the page. */}
          <div className="grid">
            {SERVICE_GOALS.map((goal, i) => (
              <div
                key={goal.id}
                role="tabpanel"
                id={`goal-panel-${goal.id}`}
                aria-labelledby={`goal-tab-${goal.id}`}
                className={cn(
                  "col-start-1 row-start-1 flex flex-col rounded-xl border border-[#E5E7EB] bg-white p-6 transition-opacity duration-300 motion-reduce:transition-none sm:p-8 lg:p-10",
                  i === active ? "opacity-100" : "invisible opacity-0",
                )}
              >
                <p className="mb-6 max-w-[46ch] text-pretty text-lg font-medium leading-relaxed text-foreground lg:text-xl lg:leading-relaxed">
                  {goal.advice}
                </p>
                <ul className="mt-auto divide-y divide-[#E5E7EB] border-t border-[#E5E7EB]">
                  {goal.services.map(({ title, href, icon: Icon }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="group/link flex min-h-11 items-center gap-3 rounded-lg py-3.5 font-semibold text-primary transition-colors duration-300 hover:text-primary-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden />
                        {title}
                        <ArrowRight
                          className="ml-auto h-5 w-5 transition-transform duration-300 group-hover/link:translate-x-1"
                          strokeWidth={2}
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
