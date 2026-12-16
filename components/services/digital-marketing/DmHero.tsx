"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Bell, Check, MousePointerClick, Search, Users, Video } from "lucide-react";
import { DM_HERO } from "@/constants/digital-marketing";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* ---------------------------------------------------------------- rotating word */

/** The headline's last line cycles through outcomes. The server renders the first, so search engines read a normal sentence. */
export function RotatingWord() {
  const reduced = useReducedMotion();
  const words = DM_HERO.words;
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => setI((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(timer);
  }, [reduced, words.length]);

  return (
    // Its own line: each word is aligned on its own, so a short word never leaves a gap.
    <span className="grid overflow-hidden pb-[0.12em] text-primary">
      <AnimatePresence initial={false}>
        <motion.span
          key={words[i]}
          className="col-start-1 row-start-1"
          initial={reduced ? false : { y: "80%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-80%", opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ---------------------------------------------------------------- pipeline */

const STAGE = { w: 560, h: 460 };
const SOURCE_ICONS = { google: Search, meta: Users, video: Video } as const;
const SOURCE_Y = [90, 230, 370];

/**
 * Ads stream into a landing page, and enquiries arrive on the right.
 * Drawn on a fixed 560 x 460 stage and scaled to fit, so it looks the same at every width.
 */
export function PipelineVisual() {
  const reduced = useReducedMotion();
  const frame = useRef<HTMLDivElement>(null);
  const inView = useInView(frame, { amount: 0.25 });
  const [scale, setScale] = useState(1);
  const [tick, setTick] = useState(0);

  useIsoLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    const measure = () => setScale(el.clientWidth / STAGE.w);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !inView) return;
    const timer = setInterval(() => setTick((t) => t + 1), 2600);
    return () => clearInterval(timer);
  }, [reduced, inView]);

  const all = DM_HERO.enquiries;
  const shown = [0, 1, 2].map((k) => ({ key: tick - k, item: all[(((tick - k) % all.length) + all.length) % all.length] }));
  const animate = !reduced && inView;

  return (
    <div ref={frame} className="relative w-full" style={{ aspectRatio: `${STAGE.w} / ${STAGE.h}` }} role="img" aria-label="Illustration: ads from Google and Meta lead to a landing page, which sends you enquiries">
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: STAGE.w, height: STAGE.h, transform: `scale(${scale})` }}>
        {/* Flow lines and the dots travelling along them. */}
        <svg className="absolute inset-0" width={STAGE.w} height={STAGE.h} viewBox={`0 0 ${STAGE.w} ${STAGE.h}`} aria-hidden>
          <defs>
            <filter id="dm-glow" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {SOURCE_Y.map((y, i) => (
            <path key={i} id={`dm-in-${i}`} d={`M148,${y} C176,${y} 164,230 190,230`} fill="none" stroke="#D7E9D2" strokeWidth="2" strokeDasharray="4 5" />
          ))}
          <path id="dm-out" d="M350,318 C370,318 365,150 385,150" fill="none" stroke="#D7E9D2" strokeWidth="2" strokeDasharray="4 5" />
          {animate &&
            SOURCE_Y.map((_, i) =>
              [0, 1].map((k) => (
                <circle key={`${i}-${k}`} r="4" fill="#5ABB4A" filter="url(#dm-glow)">
                  <animateMotion dur="1.8s" begin={`${i * 0.55 + k * 0.9}s`} repeatCount="indefinite">
                    <mpath href={`#dm-in-${i}`} />
                  </animateMotion>
                </circle>
              )),
            )}
          {animate && (
            <circle r="5" fill="#5ABB4A" filter="url(#dm-glow)">
              <animateMotion dur="2.6s" repeatCount="indefinite" keyPoints="0;0;1" keyTimes="0;0.55;1" calcMode="linear">
                <mpath href="#dm-out" />
              </animateMotion>
            </circle>
          )}
        </svg>

        {/* Ad sources */}
        {DM_HERO.sources.map((source, i) => {
          const Icon = SOURCE_ICONS[source.id];
          return (
            <div
              key={source.id}
              className="absolute flex items-center gap-2 rounded-2xl border border-[#E5E7EB] bg-white px-2.5 shadow-[0_14px_30px_-20px_rgba(17,24,39,0.35)]"
              style={{ left: 0, top: SOURCE_Y[i] - 32, width: 148, height: 64 }}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-4 w-4" strokeWidth={2} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[12px] font-semibold text-foreground">{source.label}</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#6B7280]">
                  <span className="relative flex h-1.5 w-1.5">
                    {animate && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />}
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                  </span>
                  {source.status}
                </span>
              </span>
            </div>
          );
        })}

        {/* Landing page */}
        <div
          className="absolute overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_30px_60px_-30px_rgba(17,24,39,0.45)]"
          style={{ left: 190, top: 95, width: 160, height: 270 }}
        >
          <div className="flex items-center gap-1 border-b border-[#EEF0F2] bg-[#FAFAFA] px-2.5 py-2">
            {[0, 1, 2].map((d) => (
              <span key={d} className="h-1.5 w-1.5 rounded-full bg-[#D1D5DB]" />
            ))}
            <span className="ml-1.5 h-2.5 flex-1 rounded-full bg-[#EEF0F2]" />
          </div>
          <div className="p-3">
            <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-primary">Landing page</span>
            <span className="mt-1.5 block text-[13px] font-bold leading-tight text-foreground">Same-day service. Upfront quotes.</span>
            <span className="mt-2 block h-14 rounded-lg bg-gradient-to-br from-primary/25 via-primary/10 to-white" />
            <span className="mt-2.5 block h-6 rounded-md border border-[#E5E7EB] bg-[#FAFAFA]" />
            <span className="mt-1.5 block h-6 rounded-md border border-[#E5E7EB] bg-[#FAFAFA]" />
            <motion.span
              key={tick}
              className="mt-2.5 flex h-8 items-center justify-center gap-1.5 rounded-md bg-primary text-[11px] font-semibold text-white"
              initial={animate ? { scale: 0.92 } : false}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 12, delay: 0.15 }}
            >
              <MousePointerClick className="h-3 w-3" aria-hidden />
              Get a quote
            </motion.span>
          </div>
        </div>

        {/* Enquiries */}
        <div
          className="absolute overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white/90 p-3 shadow-[0_30px_60px_-30px_rgba(17,24,39,0.45)] backdrop-blur"
          style={{ left: 385, top: 60, width: 175, height: 340 }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold text-foreground">Enquiries</span>
            <span className="rounded-full bg-[#F3F4F6] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#6B7280]">Demo</span>
          </div>
          <div className="mt-2.5 rounded-xl bg-primary/[0.08] px-3 py-2.5">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-primary-700">Today</span>
            <span className="block text-3xl font-bold tracking-tight text-foreground tabular-nums">{12 + tick}</span>
          </div>
          <ul className="relative mt-2.5 space-y-2">
            <AnimatePresence initial={false} mode="popLayout">
              {shown.map(({ key, item }, n) => (
                <motion.li
                  key={key}
                  layout={!reduced}
                  initial={reduced ? false : { opacity: 0, x: 24, scale: 0.96 }}
                  animate={{ opacity: n === 2 ? 0.55 : 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className={cn(
                    "flex items-start gap-2 rounded-xl border p-2",
                    n === 0 ? "border-primary/40 bg-white shadow-[0_10px_24px_-16px_rgba(90,187,74,0.8)]" : "border-[#EEF0F2] bg-white",
                  )}
                >
                  <span className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg", n === 0 ? "bg-primary text-white" : "bg-[#F3F4F6] text-[#6B7280]")}>
                    {n === 0 ? <Bell className="h-3 w-3" aria-hidden /> : <Check className="h-3 w-3" aria-hidden />}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[11px] font-semibold text-foreground">{item.what}</span>
                    <span className="block truncate text-[10px] text-[#6B7280]">{item.source}</span>
                  </span>
                  <span className="ml-auto shrink-0 pt-0.5 text-[9px] font-medium text-[#9CA3AF]">
                    {n === 0 ? "now" : `${n * 3}m`}
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </div>
  );
}
