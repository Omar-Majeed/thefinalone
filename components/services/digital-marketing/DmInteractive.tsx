"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  BarChart3,
  Bell,
  Check,
  Clock,
  Home,
  MousePointerClick,
  Smartphone,
  Sparkles,
  Unplug,
} from "lucide-react";
import { DM_CHANNELS, DM_FIT, DM_FIXES, DM_LEAKS, SAMPLE_REPORT } from "@/constants/digital-marketing";
import { cn } from "@/lib/utils";
import { CHANNEL_ICONS } from "./shared";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Cycles through n items while in view, until the visitor takes over. */
function useAutoCycle(n: number, ms: number) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [index, setIndex] = useState(0);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (reduced || !inView || manual) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % n), ms);
    return () => clearInterval(timer);
  }, [reduced, inView, manual, n, ms]);
  const choose = (i: number) => {
    setManual(true);
    setIndex(i);
  };
  return { ref, index, choose, manual };
}

/* ---------------------------------------------------------------- leaks */

const LEAK_ICONS = [Home, Smartphone, Unplug, Clock];
/** Where each leak sits along the pipe (viewBox units) and the stage positions. */
const LEAK_X = [170, 365, 560, 755];
const STAGE_X = [40, 268, 462, 657, 960];

export function LeakPipeline() {
  const reduced = useReducedMotion();
  const { ref, index, choose } = useAutoCycle(DM_LEAKS.leaks.length, 3800);
  const leak = DM_LEAKS.leaks[index];
  const Icon = LEAK_ICONS[index];

  return (
    <div ref={ref}>
      {/* Desktop: a pipe with the four leaks along it. */}
      <div className="hidden md:block">
        <svg viewBox="0 0 1000 160" className="w-full" aria-hidden>
          <style>{`
            @keyframes dm-flow { to { stroke-dashoffset: -36; } }
            @keyframes dm-drip { 0% { transform: translateY(0); opacity: 0; } 15% { opacity: 1; } 100% { transform: translateY(48px); opacity: 0; } }
          `}</style>
          {STAGE_X.map((x, i) => (
            <text key={x} x={x} y="34" textAnchor={i === 0 ? "start" : i === STAGE_X.length - 1 ? "end" : "middle"} className="fill-[#6B7280] text-[15px] font-semibold">
              {DM_LEAKS.stages[i]}
            </text>
          ))}
          <path d="M40,80 L960,80" stroke="#EEF2EE" strokeWidth="30" strokeLinecap="round" />
          <path
            d="M40,80 L960,80"
            stroke="#5ABB4A"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="10 8"
            opacity="0.7"
            className={reduced ? "" : "[animation:dm-flow_1s_linear_infinite]"}
          />
          {STAGE_X.map((x) => (
            <circle key={x} cx={x === 40 ? 55 : x === 960 ? 945 : x} cy="80" r="7" fill="#fff" stroke="#5ABB4A" strokeWidth="3" />
          ))}
          {LEAK_X.map((x, i) => {
            const on = i === index;
            return (
              <g key={x}>
                {/* Drips falling from the crack. */}
                {[0, 1, 2].map((d) => (
                  <circle
                    key={d}
                    cx={x + (d - 1) * 6}
                    cy="98"
                    r={on ? 4 : 3}
                    fill={on ? "#F59E0B" : "#D1D5DB"}
                    style={reduced ? undefined : { animation: `dm-drip ${on ? 1.1 : 2.2}s ease-in ${d * 0.35}s infinite` }}
                  />
                ))}
                <path d={`M${x - 8},70 l5,8 -4,5 7,9`} stroke={on ? "#F59E0B" : "#C4C9C3"} strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </g>
            );
          })}
        </svg>
        <div className="relative -mt-3 h-14">
          {LEAK_X.map((x, i) => (
            <button
              key={x}
              type="button"
              onClick={() => choose(i)}
              aria-pressed={i === index}
              aria-label={`Leak ${i + 1}: ${DM_LEAKS.leaks[i].title}`}
              className={cn(
                "absolute flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-2 text-sm font-bold transition-all duration-300",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                i === index ? "scale-110 border-amber-400 bg-amber-400 text-white shadow-[0_10px_24px_-10px_rgba(245,158,11,0.8)]" : "border-[#E5E7EB] bg-white text-[#6B7280] hover:border-amber-300 hover:text-foreground",
              )}
              style={{ left: `${(x / 1000) * 100}%` }}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Phones: the four leaks as a list. */}
      <div className="grid grid-cols-4 gap-2 md:hidden">
        {DM_LEAKS.leaks.map((l, i) => {
          const LIcon = LEAK_ICONS[i];
          return (
            <button
              key={l.title}
              type="button"
              onClick={() => choose(i)}
              aria-pressed={i === index}
              aria-label={`Leak ${i + 1}: ${l.title}`}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-xl border py-3 text-xs font-bold transition-all duration-300",
                i === index ? "border-amber-400 bg-amber-50 text-amber-700" : "border-[#E5E7EB] bg-white text-[#6B7280]",
              )}
            >
              <LIcon className="h-4 w-4" aria-hidden />
              {i + 1}
            </button>
          );
        })}
      </div>

      <div className="mt-6 min-h-[190px] rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_30px_70px_-45px_rgba(17,24,39,0.35)] sm:min-h-[150px] sm:p-8" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            className="flex flex-col gap-5 sm:flex-row sm:items-center"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
              <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-600">
                Leak {index + 1} of {DM_LEAKS.leaks.length}
              </p>
              <p className="mt-1 text-xl font-bold tracking-tight text-foreground sm:text-2xl">{leak.title}</p>
              <p className="mt-1.5 text-base leading-relaxed text-[#6B7280]">{leak.cost}</p>
            </div>
            <a
              href={`#dm-fix-${index}`}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-600"
            >
              See the fix
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- the fix, told on scroll */

/** Four small screens: ad, landing page, enquiry and report. `active` lights one up. */
export function JourneyVisual({ active }: { active: number }) {
  const reduced = useReducedMotion();
  const card = (i: number) =>
    cn(
      "rounded-2xl border bg-white p-4 transition-all duration-500 sm:p-5",
      active === i
        ? "-translate-y-1 scale-[1.02] border-primary/60 opacity-100 shadow-[0_28px_60px_-28px_rgba(90,187,74,0.65)]"
        : "border-[#E5E7EB] opacity-60 shadow-[0_18px_40px_-28px_rgba(17,24,39,0.25)]",
    );
  const step = (i: number, label: string) => (
    <p className={cn("flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-500", active === i ? "text-primary" : "text-[#9CA3AF]")}>
      <span className={cn("flex h-5 w-5 items-center justify-center rounded-md text-[10px] transition-colors duration-500", active === i ? "bg-primary text-white" : "bg-[#F3F4F6] text-[#6B7280]")}>
        {i + 1}
      </span>
      {label}
    </p>
  );

  return (
    <div className="grid grid-cols-2 items-start gap-3 sm:gap-4" aria-hidden>
      <div className="grid min-w-0 grid-cols-1 gap-3 sm:gap-4">
        <div className={card(0)}>
          {step(0, "Ad")}
          <div className="mt-3 rounded-xl bg-[#FAFAFA] p-3">
            <p className="truncate text-[10px] text-[#6B7280]">
              <span className="font-bold text-foreground">Sponsored</span> · yourbusiness.com.au
            </p>
            <p className="mt-1 text-sm font-semibold leading-snug text-[#1a0dab]">Same-day service across Sydney. Book online</p>
            <p className="mt-1 text-[11px] leading-snug text-[#6B7280]">Upfront quotes. Licensed and insured.</p>
          </div>
        </div>
        <div className={card(2)}>
          {step(2, "Enquiry")}
          <div className="mt-3 flex items-start gap-2.5 rounded-xl bg-[#FAFAFA] p-3">
            <span className="relative mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Bell className="h-3.5 w-3.5" />
              {active === 2 && !reduced && <span className="absolute -right-0.5 -top-0.5 h-2 w-2 animate-ping rounded-full bg-primary" />}
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold text-foreground">New enquiry</span>
              <span className="block truncate text-[11px] text-[#6B7280]">Via Google Ads · tracked</span>
            </span>
          </div>
        </div>
      </div>
      <div className="mt-10 grid min-w-0 grid-cols-1 gap-3 sm:gap-4">
        <div className={card(1)}>
          {step(1, "Landing page")}
          <div className="mt-3 overflow-hidden rounded-xl border border-[#EEF0F2]">
            <div className="flex gap-1 border-b border-[#EEF0F2] bg-[#FAFAFA] px-2 py-1.5">
              {[0, 1, 2].map((d) => (
                <span key={d} className="h-1.5 w-1.5 rounded-full bg-[#D1D5DB]" />
              ))}
            </div>
            <div className="space-y-1.5 p-3">
              <span className="block h-2 w-4/5 rounded bg-foreground/80" />
              <span className="block h-1.5 w-3/5 rounded bg-[#E5E7EB]" />
              <span className="mt-2 flex h-5 w-16 items-center justify-center rounded bg-primary">
                <MousePointerClick className="h-3 w-3 text-white" />
              </span>
            </div>
          </div>
        </div>
        <div className={card(3)}>
          {step(3, "Report")}
          <div className="mt-3 rounded-xl bg-[#FAFAFA] p-3">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
              <BarChart3 className="h-3.5 w-3.5 text-primary" />
              Enquiries by channel
            </p>
            <div className="mt-2.5 flex h-10 items-end gap-1.5">
              {[40, 65, 50, 85, 70, 95].map((h, i) => (
                <span key={i} className="flex-1 rounded-t bg-primary/70 transition-all duration-700" style={{ height: active === 3 || reduced ? `${h}%` : "18%" }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * The visual stays pinned while the four fixes scroll past; whichever fix is
 * in the middle of the screen lights up its stage.
 */
export function FixStory() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <ol className="lg:py-[18vh]">
        {DM_FIXES.steps.map((step, i) => (
          <li
            key={step.title}
            id={`dm-fix-${i}`}
            data-index={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="scroll-mt-28 py-6 lg:flex lg:min-h-[52vh] lg:flex-col lg:justify-center lg:py-0"
          >
            <p className={cn("flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-500", active === i ? "text-primary" : "text-[#9CA3AF]")}>
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold transition-colors duration-500",
                  active === i ? "bg-primary text-white" : "bg-primary/10 text-primary",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {step.stage}
            </p>
            <h3
              className={cn(
                "mt-2 text-2xl font-bold tracking-tight transition-colors duration-500 sm:text-3xl lg:text-[2.25rem] lg:leading-[1.15]",
                active === i ? "text-foreground" : "text-foreground/35",
              )}
            >
              {step.title}
            </h3>
            <p className={cn("mt-3 max-w-md text-base leading-relaxed transition-colors duration-500 sm:text-lg", active === i ? "text-[#6B7280]" : "text-[#6B7280]/50")}>
              {step.detail}
            </p>
          </li>
        ))}
      </ol>
      <div className="order-first lg:order-none">
        <div className="lg:sticky lg:top-[calc(50vh-200px)]">
          <JourneyVisual active={active} />
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- channels, with the picker built in */

export function ChannelExplorer() {
  const reduced = useReducedMotion();
  const [id, setId] = useState(DM_CHANNELS[0].id);
  const [goal, setGoal] = useState<string | null>(null);
  const [searching, setSearching] = useState<string | null>(null);
  const plan = goal && searching ? DM_FIT.plans[`${goal}:${searching}`] : null;
  const channel = DM_CHANNELS.find((c) => c.id === id) ?? DM_CHANNELS[0];

  // When the two answers are in, open the channel we would start with.
  useEffect(() => {
    if (plan) setId(plan.channels[0]);
  }, [plan]);

  // Arriving from the service list at the top (#dm-ch-<id>) opens that service
  // and brings the whole explorer into view, list and details together.
  const explorer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fromHash = () => {
      const match = window.location.hash.match(/^#dm-ch-(.+)$/);
      if (!match || !DM_CHANNELS.some((c) => c.id === match[1])) return;
      setId(match[1]);
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => explorer.current?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" }));
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const select = (on: boolean) =>
    cn(
      "rounded-full border px-3.5 py-2 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
      on ? "border-primary bg-primary text-white" : "border-[#E5E7EB] bg-white text-foreground hover:border-primary/50",
    );

  return (
    <div>
      {/* The picker: two quick answers highlight where to start. */}
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6">
        <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sparkles className="h-4 w-4 text-primary" aria-hidden />
          Not sure where to start? Two quick answers:
        </p>
        <div className="mt-4 grid gap-4 lg:grid-cols-[3fr_2fr] lg:gap-8">
          <div role="group" aria-label="What do you want more of?">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B7280]">I want more…</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {DM_FIT.goals.map((g) => (
                <button key={g.id} type="button" aria-pressed={goal === g.id} onClick={() => setGoal(g.id)} className={select(goal === g.id)}>
                  {g.label}
                </button>
              ))}
            </div>
          </div>
          <div role="group" aria-label="Do people already search for what you sell?">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B7280]">Do people search for it?</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {DM_FIT.searching.map((s) => (
                <button key={s.id} type="button" aria-pressed={searching === s.id} onClick={() => setSearching(s.id)} className={select(searching === s.id)}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <AnimatePresence initial={false}>
          {plan && (
            <motion.p
              key={`${goal}:${searching}`}
              initial={reduced ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="overflow-hidden"
              aria-live="polite"
            >
              <span className="mt-4 block rounded-xl bg-primary/[0.07] px-4 py-3 text-sm leading-relaxed text-foreground sm:text-[15px]">
                <span className="font-semibold text-primary-700">Where we would start: </span>
                {plan.why}
              </span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div ref={explorer} className="mt-5 grid scroll-mt-32 gap-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-8">
        <div role="tablist" aria-label="Marketing channels" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
          {DM_CHANNELS.map((c) => {
            const on = c.id === id;
            const rank = plan ? plan.channels.indexOf(c.id) : -1;
            const Icon = CHANNEL_ICONS[c.id];
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={on}
                aria-controls="dm-channel-panel"
                onClick={() => setId(c.id)}
                className={cn(
                  "flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all duration-300 lg:py-3.5 lg:text-base",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  on ? "border-primary bg-white text-foreground shadow-[0_0_0_3px_rgba(90,187,74,0.15)]" : "border-[#E5E7EB] bg-white/70 text-[#4B5563] hover:border-primary/50 hover:text-foreground",
                  plan && rank === -1 && !on && "opacity-50",
                )}
              >
                {Icon && <Icon className={cn("h-4 w-4 shrink-0 transition-colors duration-300", on ? "text-primary" : "text-[#9CA3AF]")} strokeWidth={2} aria-hidden />}
                {c.name}
                {rank >= 0 && (
                  <span className={cn("ml-auto rounded-full px-2 py-0.5 text-[11px] font-bold", rank === 0 ? "bg-primary text-white" : "bg-primary/10 text-primary-700")}>
                    {rank === 0 ? "Start here" : `Then ${rank + 1}`}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div id="dm-channel-panel" role="tabpanel" className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_30px_70px_-45px_rgba(17,24,39,0.35)] sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={channel.id}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem]">{channel.name}</h3>
              <p className="mt-2 text-base leading-relaxed text-[#6B7280] sm:text-lg">{channel.summary}</p>
              <p className="mt-5 rounded-xl bg-[#FAFAFA] px-4 py-3 text-sm leading-relaxed text-foreground">
                <span className="font-semibold">Best for: </span>
                {channel.bestFor}
              </p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B7280]">What&apos;s included</p>
                  <ul className="mt-3 space-y-2.5">
                    {channel.includes.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm text-foreground sm:text-[15px]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B7280]">What we measure</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {channel.measure.map((m) => (
                      <li key={m} className="rounded-full border border-[#E5E7EB] bg-[#FAFAFA] px-3 py-1.5 text-sm font-medium text-foreground">
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- sample report */

function Counter({ value, prefix = "" }: { value: number; prefix?: string }) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (reduced) {
      setShown(value);
      return;
    }
    const start = performance.now();
    const begin = from.current;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 700);
      setShown(Math.round(begin + (value - begin) * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
      else from.current = value;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, reduced]);
  return (
    <>
      {prefix}
      {shown.toLocaleString("en-AU")}
    </>
  );
}

export function SampleReport() {
  const [range, setRange] = useState<keyof typeof SAMPLE_REPORT.ranges>("month");
  const data = SAMPLE_REPORT.ranges[range];
  const max = Math.max(...data.bars);

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_30px_70px_-45px_rgba(17,24,39,0.35)] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">Sample report · illustrative figures</p>
        <div className="flex rounded-lg border border-[#E5E7EB] p-0.5" role="group" aria-label="Report period">
          {(Object.keys(SAMPLE_REPORT.ranges) as (keyof typeof SAMPLE_REPORT.ranges)[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={range === key}
              onClick={() => setRange(key)}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                range === key ? "bg-foreground text-white" : "text-[#6B7280] hover:text-foreground",
              )}
            >
              {SAMPLE_REPORT.ranges[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-4">
        {[
          { label: "Enquiries", node: <Counter value={data.enquiries} /> },
          { label: "Cost per enquiry", node: <Counter value={data.costPer} prefix="$" /> },
          { label: "Ad spend", node: <Counter value={data.spend} prefix="$" /> },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-xl bg-[#FAFAFA] p-3 sm:p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B7280] sm:text-xs">{kpi.label}</p>
            <p className="mt-1.5 text-xl font-bold tracking-tight text-foreground tabular-nums sm:text-3xl">{kpi.node}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="rounded-xl bg-[#FAFAFA] p-4">
          <p className="text-xs font-semibold text-foreground">Enquiries over time</p>
          <div className="mt-4 flex h-28 items-end gap-2">
            {data.bars.map((b, i) => (
              <motion.span
                key={`${range}-${i}`}
                className="flex-1 rounded-t-md bg-primary"
                initial={{ height: 0 }}
                animate={{ height: `${(b / max) * 100}%` }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
              />
            ))}
          </div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-[#6B7280]">
              <th className="pb-2 font-semibold">Channel</th>
              <th className="pb-2 text-right font-semibold">Enquiries</th>
              <th className="pb-2 text-right font-semibold">Cost each</th>
            </tr>
          </thead>
          <tbody>
            {data.channels.map((c) => (
              <tr key={c.name} className="border-t border-[#F0F0F0]">
                <td className="py-2.5 font-medium text-foreground">{c.name}</td>
                <td className="py-2.5 text-right tabular-nums text-foreground">{c.enquiries}</td>
                <td className="py-2.5 text-right tabular-nums text-[#6B7280]">{c.cost ? `$${c.cost}` : "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- FAQ */

/**
 * One answer open at a time, opening smoothly. Every answer stays in the page
 * (only its height changes), so search engines still read them all.
 */
export function FaqAccordion({ items, className }: { items: { question: string; answer: string }[]; className?: string }) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className={cn("divide-y divide-[#E5E7EB] rounded-2xl border border-[#E5E7EB] bg-white", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question} className="px-5 sm:px-6">
            <h3>
              <button
                type="button"
                id={`dm-faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`dm-faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-foreground transition-colors duration-300 hover:text-primary-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-[17px]"
              >
                {item.question}
                <span
                  aria-hidden
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg leading-none transition-all duration-300",
                    isOpen ? "rotate-45 bg-primary text-white" : "bg-primary/10 text-primary",
                  )}
                >
                  +
                </span>
              </button>
            </h3>
            <motion.div
              id={`dm-faq-a-${i}`}
              role="region"
              aria-labelledby={`dm-faq-q-${i}`}
              initial={false}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={reduced ? { duration: 0 } : { height: { duration: 0.4, ease: EASE }, opacity: { duration: 0.25, delay: isOpen ? 0.1 : 0 } }}
              className="overflow-hidden"
            >
              <p className="pb-5 pr-10 text-sm leading-relaxed text-[#6B7280] sm:text-[15px]">{item.answer}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
