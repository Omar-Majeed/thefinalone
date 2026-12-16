import { ArrowRight, Check, Search } from "lucide-react";

import { Reveal } from "@/components/about/AboutInteractive";
import { FillLink, SolidLink } from "@/components/ui/LinkButtons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DM_AUDIT, DM_CHANNELS, DM_FAQ_EXTRA, DM_FIXES, DM_HERO, DM_LEAKS, PILOT, PILOT_TERMS } from "@/constants/digital-marketing";
import type { ServiceContent } from "@/constants/service-content";
import { cn } from "@/lib/utils";
import { PipelineVisual, RotatingWord } from "./DmHero";
import { ChannelExplorer, FaqAccordion, FixStory, LeakPipeline, SampleReport } from "./DmInteractive";
import { AUDIT_HREF, CHANNEL_ICONS, channelHash } from "./shared";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
      <span aria-hidden className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

function Section({ id, alt, className, children }: { id?: string; alt?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-16 sm:py-20 lg:py-24", alt ? "bg-background-alt" : "bg-background", className)}>
      <div className="container">{children}</div>
    </section>
  );
}

/* ---------------------------------------------------------------- hero */

/** Soft green light drifting behind the hero. */
function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <style>{`
        @keyframes dm-drift { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,-30px) scale(1.08); } }
        @keyframes dm-drift-b { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-50px,30px) scale(1.12); } }
      `}</style>
      <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-primary/[0.14] blur-[110px] motion-safe:[animation:dm-drift_18s_ease-in-out_infinite]" />
      <div className="absolute -bottom-40 right-[-8%] h-[640px] w-[640px] rounded-full bg-[#A7E39B]/35 blur-[120px] motion-safe:[animation:dm-drift-b_22s_ease-in-out_infinite]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background-alt" />
    </div>
  );
}

export function DmHero({ intro }: { intro?: string }) {
  return (
    <section aria-label="Digital marketing" className="relative isolate overflow-hidden bg-background-alt">
      <HeroBackdrop />
      <div className="container grid items-center gap-12 pb-10 pt-14 sm:pt-16 lg:grid-cols-[47fr_53fr] lg:gap-12 lg:pb-12 lg:pt-20">
        <Reveal className="text-center lg:text-left">
          <Eyebrow>{DM_HERO.eyebrow}</Eyebrow>
          <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem]">
            <span className="block text-balance">Turn ad spend into</span>
            <RotatingWord />
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-foreground/70 sm:text-lg lg:mx-0">
            {intro ?? DM_HERO.intro}
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <SolidLink href={AUDIT_HREF} className="whitespace-nowrap px-7 py-3.5 sm:text-base">
              Get a free audit
              <ArrowRight className="h-4 w-4" aria-hidden />
            </SolidLink>
            <FillLink href="#dm-leaks" className="whitespace-nowrap rounded-lg px-6 py-3.5 sm:text-base">
              Find the leaks
            </FillLink>
          </div>
          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-foreground/70 lg:justify-start">
            {DM_HERO.assurances.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-primary" strokeWidth={2.5} aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal from="right" delay={0.15} className="mx-auto w-full max-w-[640px]">
          <PipelineVisual />
        </Reveal>
      </div>

      {/* Everything sold under Digital Marketing, at a glance. Each opens its details further down. */}
      <div className="container pb-12 lg:pb-16">
        <Reveal delay={0.25}>
          <nav aria-label="Digital marketing services" className="rounded-2xl border border-[#E5E7EB] bg-white/80 p-4 shadow-[0_20px_45px_-35px_rgba(17,24,39,0.35)] backdrop-blur sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B7280]">What we run</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
              {DM_CHANNELS.map((channel) => {
                const Icon = CHANNEL_ICONS[channel.id];
                return (
                  <li key={channel.id}>
                    <a
                      href={channelHash(channel.id)}
                      className="group flex h-full items-center gap-2.5 rounded-xl border border-[#EEF0F2] bg-white px-3 py-2.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[0_12px_24px_-16px_rgba(90,187,74,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:flex-col lg:items-start lg:gap-2 lg:py-3"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                        <Icon className="h-4 w-4" strokeWidth={2} aria-hidden />
                      </span>
                      <span className="leading-snug">{channel.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 1. the problem */

export function Leaks() {
  return (
    <Section id="dm-leaks">
      <Reveal>
        <Eyebrow>The problem</Eyebrow>
        <SectionHeading title={DM_LEAKS.title} className="mt-4">
          {DM_LEAKS.intro}
        </SectionHeading>
      </Reveal>
      <Reveal delay={0.1} className="mt-10 lg:mt-12">
        <LeakPipeline />
      </Reveal>
    </Section>
  );
}

/* ---------------------------------------------------------------- 2. the fix */

export function Fixes() {
  return (
    <Section alt className="lg:pb-8">
      <Reveal>
        <Eyebrow>The fix</Eyebrow>
        <SectionHeading title={DM_FIXES.title} className="mt-4">
          {DM_FIXES.intro}
        </SectionHeading>
      </Reveal>
      <div className="mt-10 lg:mt-0">
        <FixStory />
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- 3. channels */

export function Channels() {
  return (
    <Section id="dm-channels">
      <Reveal>
        <Eyebrow>What we run</Eyebrow>
        <SectionHeading title="Every channel, tied to one goal" className="mt-4">
          Eight services, one team, one goal: more enquiries. Tell us what you want and we&apos;ll show you where to start.
        </SectionHeading>
      </Reveal>
      <Reveal delay={0.1} className="mt-10">
        <ChannelExplorer />
      </Reveal>
    </Section>
  );
}

/* ---------------------------------------------------------------- 4. pilot and report */

export function Pilot() {
  return (
    <Section id="dm-pilot" alt>
      <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <Reveal>
            <Eyebrow>How we start</Eyebrow>
            <SectionHeading title={PILOT.title} className="mt-4">
              {PILOT.intro}
            </SectionHeading>
          </Reveal>
          <ol className="mt-8 space-y-5">
            {PILOT.steps.map((step, i) => (
              <li key={step.title}>
                <Reveal from="left" delay={0.06 * i} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="flex flex-wrap items-baseline gap-x-2">
                      <span className="font-semibold text-foreground">{step.title}</span>
                      <span className="text-xs font-semibold text-[#9CA3AF]">{step.when}</span>
                    </span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-[#6B7280]">{step.detail}</span>
                  </span>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:pt-4">
          <Reveal from="right" delay={0.1}>
            <SampleReport />
          </Reveal>
          <Reveal delay={0.15} className="mt-5">
            <ul className="grid grid-cols-2 gap-3">
              {PILOT_TERMS.map((term) => (
                <li key={term.title} className="rounded-xl border border-[#E5E7EB] bg-white p-4">
                  <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Check className="h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} aria-hidden />
                    {term.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B7280] sm:text-sm">{term.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- 5. questions, with the work strip */

export function DmFaq({ questions }: { questions: ServiceContent["questions"] }) {
  // Four questions a buyer actually asks: cost, speed, ownership, and which platform.
  const all = [DM_FAQ_EXTRA[0], DM_FAQ_EXTRA[1], DM_FAQ_EXTRA[2], ...questions.filter((q) => q.question.startsWith("Should we use"))];
  return (
    <Section>
      <Reveal>
        <Eyebrow>Questions</Eyebrow>
        <SectionHeading title="Before you spend a dollar" className="mt-4" />
      </Reveal>
      {/* Both boxes share a top and a bottom edge; the audit card stretches to match the questions. */}
      <div className="mt-10 grid gap-6 lg:grid-cols-[5fr_7fr] lg:items-stretch lg:gap-8">
        <Reveal delay={0.1} className="h-full">
          <div className="flex h-full flex-col rounded-2xl border border-primary/30 bg-primary/[0.05] p-6 sm:p-7">
            <p className="flex items-center gap-2 text-base font-semibold text-foreground">
              <Search className="h-4 w-4 text-primary" aria-hidden />
              {DM_AUDIT.title}
            </p>
            <ul className="mt-5 space-y-3">
              {DM_AUDIT.items.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-foreground sm:text-[15px]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            {/* Pushes the button to the bottom, but never closer than 1.75rem to the list. */}
            <div aria-hidden className="min-h-7 flex-1" />
            <SolidLink href={AUDIT_HREF} className="self-start whitespace-nowrap">
              {DM_AUDIT.cta}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </SolidLink>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="h-full">
          <FaqAccordion items={all} className="h-full" />
        </Reveal>
      </div>
    </Section>
  );
}
