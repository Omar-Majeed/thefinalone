"use client";

import { useEffect, useRef, useState } from "react";
import { motion, motionValue, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";
import { LayersScene, PrinciplesScene, ProcessScene } from "./AboutScenes";

/** Full progress, for visitors who turn motion off: everything shows at once. */
const stillProgress = motionValue(1);

/* ---------------------------------------------------------------- numbers */

/**
 * Counts up when scrolled into view. The real value is in the server HTML,
 * so crawlers and no-JS readers never see a zero.
 */
export function LiveNumber({ value, className }: { value: string; className?: string }) {
  const match = value.match(/^([\d.]+)(.*)$/);
  const target = match ? Number(match[1]) : NaN;
  const decimals = match?.[1].includes(".") ? match[1].split(".")[1].length : 0;
  const suffix = match?.[2] ?? "";
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    if (reduced || Number.isNaN(target)) return;
    if (!inView) {
      setShown(0);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1400);
      setShown(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, target]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {shown === null || Number.isNaN(target) ? value : `${shown.toFixed(decimals)}${suffix}`}
    </span>
  );
}

/* ---------------------------------------------------------------- hero */

/** Dot grid that lights up in green around the pointer. */
export function SpotlightSurface({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    ref.current!.style.setProperty("--x", `${event.clientX - box.left}px`);
    ref.current!.style.setProperty("--y", `${event.clientY - box.top}px`);
    ref.current!.style.setProperty("--o", "1");
  };
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => ref.current?.style.setProperty("--o", "0")}
      className={cn("relative isolate overflow-clip", className)}
      style={{ "--x": "70%", "--y": "40%", "--o": "0" } as React.CSSProperties}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage: "radial-gradient(rgba(17,24,39,0.12) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-500"
        style={{
          opacity: "var(--o)",
          backgroundImage: "radial-gradient(rgba(90,187,74,0.9) 1.2px, transparent 1.2px)",
          backgroundSize: "26px 26px",
          maskImage: "radial-gradient(260px circle at var(--x) var(--y), black, transparent)",
          WebkitMaskImage: "radial-gradient(260px circle at var(--x) var(--y), black, transparent)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-500"
        style={{
          opacity: "var(--o)",
          background: "radial-gradient(420px circle at var(--x) var(--y), rgba(90,187,74,0.10), transparent 70%)",
        }}
      />
      {children}
    </div>
  );
}

/** The current time where the team is, ticking every second. */
export function LiveClock({ timeZone, className }: { timeZone: string; className?: string }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const parts = now
    ? new Intl.DateTimeFormat("en-AU", { timeZone, hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true })
        .formatToParts(now)
        .reduce<Record<string, string>>((acc, p) => ({ ...acc, [p.type]: p.value }), {})
    : null;
  return (
    <span className={cn("tabular-nums", className)} suppressHydrationWarning>
      {parts ? (
        <>
          {parts.hour}:{parts.minute}
          <span className="text-[0.6em] text-[#6B7280]">:{parts.second}</span>{" "}
          <span className="text-[0.5em] font-semibold uppercase text-[#6B7280]">{parts.dayPeriod}</span>
        </>
      ) : (
        "--:--"
      )}
    </span>
  );
}

/* ---------------------------------------------------------------- auto-playing selector */

/**
 * Cycles through items on its own, shows progress, pauses while the pointer
 * is over it, and lets the visitor pick any item. Static for reduced motion.
 */
function useAutoPlay(count: number, holdMs: number) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.15 });
  const playing = !paused && !reduced && visible;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % count), holdMs);
    return () => clearTimeout(timer);
  }, [active, playing, count, holdMs]);

  return { active, setActive, playing, ref, hover: { onPointerEnter: () => setPaused(true), onPointerLeave: () => setPaused(false) } };
}

function Progress({ running, holdMs, activeKey }: { running: boolean; holdMs: number; activeKey: number }) {
  return (
    <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden bg-[#E5E7EB]">
      <motion.span
        key={`${activeKey}-${running}`}
        className="block h-full origin-left bg-primary"
        initial={{ scaleX: running ? 0 : 1 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: running ? holdMs / 1000 : 0, ease: "linear" }}
      />
    </span>
  );
}

export function PrincipleExplorer({ items }: { items: { title: string; description: string }[] }) {
  const HOLD = 4500;
  const { active, setActive, playing, ref, hover } = useAutoPlay(items.length, HOLD);
  const item = items[active];

  return (
    <div ref={ref} {...hover} className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-14">
      <div role="tablist" aria-label="Our principles" className="flex flex-col">
        {items.map((principle, i) => (
          <button
            key={principle.title}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "relative flex items-center gap-4 py-4 text-left transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              i === active ? "text-foreground" : "text-[#9CA3AF] hover:text-foreground",
            )}
          >
            <span className={cn("text-sm font-bold tabular-nums", i === active ? "text-primary" : "")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-lg font-semibold tracking-tight sm:text-xl">{principle.title}</span>
            {i === active ? (
              <Progress running={playing} holdMs={HOLD} activeKey={active} />
            ) : (
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-[#E5E7EB]" />
            )}
          </button>
        ))}
      </div>

      <div role="tabpanel" aria-live="polite">
        <PrinciplesScene active={active} />
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-center"
        >
          <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{item.title}</h3>
          <p className="mx-auto mt-2 max-w-lg text-pretty text-base leading-relaxed text-[#6B7280] sm:text-lg">
            {item.description}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export function ProcessPlayer({ steps }: { steps: { title: string; detail: string }[] }) {
  const HOLD = 4000;
  const { active, setActive, playing, ref, hover } = useAutoPlay(steps.length, HOLD);
  const step = steps[active];

  return (
    <div ref={ref} {...hover} className="mt-10 lg:mt-14">
      <div role="tablist" aria-label="Delivery stages" className="grid grid-cols-3 gap-x-4 sm:grid-cols-6">
        {steps.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "relative pb-4 pt-3 text-left transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              i === active ? "text-foreground" : "text-[#9CA3AF] hover:text-foreground",
            )}
          >
            <span className={cn("block text-sm font-bold tabular-nums", i <= active && "text-primary")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="mt-1 block text-sm font-semibold sm:text-base">{s.title}</span>
            {i === active ? (
              <Progress running={playing} holdMs={HOLD} activeKey={active} />
            ) : (
              <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-0.5", i < active ? "bg-primary" : "bg-[#E5E7EB]")} />
            )}
          </button>
        ))}
      </div>
      <div role="tabpanel" aria-live="polite" className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="mx-auto w-full max-w-lg">
          <ProcessScene active={active} />
        </div>
        <motion.div key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <span className="text-6xl font-bold leading-none tracking-tighter text-primary sm:text-7xl">
            {String(active + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{step.title}</h3>
          <p className="mt-2 max-w-lg text-base leading-relaxed text-[#6B7280] sm:text-lg">{step.detail}</p>
        </motion.div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- philosophy */

function ScrollLine({ text, progress, range, accent }: { text: string; progress: MotionValue<number>; range: [number, number]; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className={cn("block", accent && "text-primary")}>
      {text}
    </motion.span>
  );
}

/** Each line comes into full colour, and its layer drops into the stack, as you scroll. */
export function ScrollLines({ lines, closing }: { lines: string[]; closing: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const step = 1 / lines.length;
  const ranges = lines.map((_, i) => [i * step, (i + 1) * step] as [number, number]);
  const progress = reduced ? stillProgress : scrollYProgress;
  return (
    <div ref={ref} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="text-4xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          {lines.map((line, i) => (
            <ScrollLine key={line} text={line} progress={progress} range={ranges[i]} accent={i === 1} />
          ))}
        </p>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-[#6B7280] sm:text-lg">{closing}</p>
      </div>
      <div className="mx-auto w-full max-w-md">
        <LayersScene progress={progress} ranges={ranges} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- scroll reveals */

const OFFSETS = { up: { y: 40 }, left: { x: -60 }, right: { x: 60 } } as const;

/** Slides its content in once, the first time it scrolls into view. */
export function Reveal({
  children,
  from = "up",
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  from?: keyof typeof OFFSETS;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...OFFSETS[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------------------------------------------------------- spotlight cards */

/** A grid whose cells glow and outline in green under the pointer. */
export function SpotlightCell({ children, className, index = 0 }: { children: React.ReactNode; className?: string; index?: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduced = useReducedMotion();
  const onMove = (event: React.PointerEvent<HTMLLIElement>) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    ref.current!.style.setProperty("--x", `${event.clientX - box.left}px`);
    ref.current!.style.setProperty("--y", `${event.clientY - box.top}px`);
  };
  return (
    <motion.li
      ref={ref}
      onPointerMove={onMove}
      initial={reduced ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative overflow-hidden bg-white",
        "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100",
        "before:bg-[radial-gradient(320px_circle_at_var(--x)_var(--y),rgba(90,187,74,0.12),transparent_65%)]",
        className,
      )}
    >
      {children}
    </motion.li>
  );
}

/* ---------------------------------------------------------------- technology marquee */

export function TechMarquee({ items }: { items: { name: string; category: string }[] }) {
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)];
  return (
    <div className="group/marquee mt-10 space-y-4 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      {rows.map((row, r) => (
        <div key={r} className="flex overflow-hidden">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className={cn(
                "flex shrink-0 gap-4 pr-4 motion-safe:animate-[about-marquee_38s_linear_infinite] group-hover/marquee:[animation-play-state:paused]",
                r === 1 && "motion-safe:[animation-direction:reverse]",
              )}
            >
              {row.map((tech) => (
                <li
                  key={tech.name}
                  className="flex items-baseline gap-3 rounded-full border border-[#E5E7EB] bg-white px-5 py-3 transition-colors duration-300 hover:border-primary/50"
                >
                  <span className="whitespace-nowrap text-base font-semibold text-foreground">{tech.name}</span>
                  <span className="whitespace-nowrap text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                    {tech.category}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
      <style>{`@keyframes about-marquee { from { transform: translateX(0) } to { transform: translateX(-100%) } }`}</style>
    </div>
  );
}
