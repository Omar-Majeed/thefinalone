"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type Heading = { id: string; text: string };

/** Contents list: sticky on large screens, collapsible above the post on small ones. */
export function PostToc({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState(headings[0]?.id);

  useEffect(() => {
    // The active section is the last heading that has passed under the header.
    const onScroll = () => {
      let current = headings[0]?.id;
      for (const { id } of headings) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top < 140) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [headings]);

  const list = (
    <ul className="space-y-1">
      {headings.map(({ id, text }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            className={cn(
              "block rounded-lg px-3 py-2 text-sm leading-snug transition-colors duration-300",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              active === id
                ? "bg-primary/10 font-semibold text-foreground"
                : "text-[#6B7280] hover:text-primary",
            )}
          >
            {text}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <nav aria-label="On this page" className="sticky top-24 hidden self-start max-h-[calc(100vh-8rem)] overflow-y-auto [scrollbar-color:#D1D5DB_transparent] [scrollbar-width:thin] lg:block">
        <p className="mb-3 px-3 text-sm font-semibold text-foreground">On this page</p>
        {list}
      </nav>

      <details className="group rounded-xl border border-[#E5E7EB] bg-background-alt lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between rounded-xl px-4 text-sm font-semibold text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary [&::-webkit-details-marker]:hidden">
          On this page
          <ChevronDown
            className="h-4 w-4 text-primary transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
            aria-hidden
          />
        </summary>
        <nav aria-label="On this page" className="px-1 pb-3">
          {list}
        </nav>
      </details>
    </>
  );
}
