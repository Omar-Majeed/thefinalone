"use client";

import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { ENQUIRY } from "@/constants/contact";
import { cn } from "@/lib/utils";

type SydneyTime = { hour: string; minute: string; second: string; dayPeriod: string; open: boolean };

function sydneyNow(date: Date): SydneyTime {
  const parts = new Intl.DateTimeFormat("en-AU", {
    timeZone: ENQUIRY.hours.timeZone,
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    weekday: "short",
  })
    .formatToParts(date)
    .reduce<Record<string, string>>((acc, p) => ({ ...acc, [p.type]: p.value }), {});
  const hour24 = Number(
    new Intl.DateTimeFormat("en-AU", { timeZone: ENQUIRY.hours.timeZone, hour: "numeric", hourCycle: "h23" }).format(date),
  );
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
  const open =
    (ENQUIRY.hours.days as readonly number[]).includes(day) && hour24 >= ENQUIRY.hours.open && hour24 < ENQUIRY.hours.close;
  return { hour: parts.hour, minute: parts.minute, second: parts.second, dayPeriod: parts.dayPeriod ?? "", open };
}

/** Sydney time, ticking, with whether we are in business hours right now. */
export function ContactLive() {
  const [now, setNow] = useState<SydneyTime | null>(null);
  useEffect(() => {
    setNow(sydneyNow(new Date()));
    const timer = setInterval(() => setNow(sydneyNow(new Date())), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white px-5 py-4 shadow-[0_20px_45px_-30px_rgba(17,24,39,0.3)] sm:px-6 sm:py-5">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
        <span className="relative flex h-2.5 w-2.5">
          {now?.open && <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 motion-safe:animate-ping" />}
          <span className={cn("relative inline-flex h-2.5 w-2.5 rounded-full", now?.open ? "bg-primary" : "bg-[#9CA3AF]")} />
        </span>
        {now ? (now.open ? "Available now" : "Out of hours · we reply next business day") : "Local time"}
      </p>
      <p className="mt-1.5 text-4xl font-bold tracking-tight text-foreground tabular-nums" suppressHydrationWarning>
        {now ? (
          <>
            {now.hour}:{now.minute}
            <span className="text-xl font-semibold text-[#6B7280]">:{now.second}</span>{" "}
            <span className="text-xl font-semibold uppercase text-[#6B7280]">{now.dayPeriod}</span>
          </>
        ) : (
          "--:--"
        )}
      </p>
      <p className="mt-1 text-sm text-[#6B7280]">Harris Park, NSW · {ENQUIRY.hours.label}</p>
    </div>
  );
}

/** Contact link that records which channel people choose. */
export function TrackedLink({
  href,
  event,
  className,
  children,
}: {
  href: string;
  event: string;
  className?: string;
  children: React.ReactNode;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      onClick={() => track(event, { location: "contact_page" })}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
