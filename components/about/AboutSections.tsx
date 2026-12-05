import { ArrowRight } from "lucide-react";
import {
  ABOUT_CTA,
  ABOUT_HERO,
  APART,
  DELIVERY,
  MINDSET,
  PHILOSOPHY,
  PROOF,
  TECH,
  WHO_WE_ARE,
} from "@/constants/about";
import { AUTHORS } from "@/constants/blog";
import { FOOTER_CONTACT } from "@/constants/footer";
import { RESPONSE_TIME } from "@/constants/metrics";
import { AuthorAvatar } from "@/components/blog/AuthorAvatar";
import { FillLink, SolidLink } from "@/components/ui/LinkButtons";
import { cn } from "@/lib/utils";
import {
  LiveClock,
  LiveNumber,
  PrincipleExplorer,
  Reveal,
  ProcessPlayer,
  ScrollLines,
  SpotlightCell,
  SpotlightSurface,
  TechMarquee,
} from "./AboutInteractive";
import { ForwardScene, GrowthScene, TeamScene } from "./AboutScenes";

const H2 =
  "text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]";
const BODY = "text-base leading-relaxed text-[#6B7280] sm:text-lg";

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
    <section id={id} className={cn("scroll-mt-16 overflow-hidden py-16 sm:py-20 lg:py-28", alt ? "bg-background-alt" : "bg-white", className)}>
      <div className="container">{children}</div>
    </section>
  );
}

function Header({ eyebrow, title, intro, center }: { eyebrow: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className={cn("mt-5", H2)}>{title}</h2>
      {intro && <p className={cn("mt-4", BODY)}>{intro}</p>}
    </div>
  );
}

export function AboutHero() {
  return (
    <SpotlightSurface className="bg-background-alt">
      <section className="pb-16 pt-14 sm:pt-20 lg:pb-24 lg:pt-20">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
          <Reveal>
            <Eyebrow>{ABOUT_HERO.eyebrow}</Eyebrow>
            <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {ABOUT_HERO.title}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-foreground/70 sm:text-lg">
              {ABOUT_HERO.intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <SolidLink href="/contact">Let&apos;s Work Together</SolidLink>
              <FillLink href="#about-mindset" className="rounded-lg px-6 py-3">
                How we think
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden />
              </FillLink>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 divide-x divide-[#E5E7EB] border-t border-[#E5E7EB] pt-5">
              {ABOUT_HERO.stats.map((stat) => (
                <div key={stat.label} className="px-4 first:pl-0">
                  <dd className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    <LiveNumber value={stat.value} />
                  </dd>
                  <dt className="mt-1 text-xs font-medium text-[#6B7280]">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal from="right" delay={0.15} className="relative mx-auto w-full max-w-xl">
            <ForwardScene />
            <div className="mx-auto mt-2 w-fit rounded-xl sm:absolute sm:bottom-2 sm:right-0 sm:mt-0 border border-[#E5E7EB] bg-white/95 px-5 py-4 shadow-[0_20px_45px_-28px_rgba(17,24,39,0.35)] backdrop-blur">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                Live from {FOOTER_CONTACT.location.split(",")[0]}
              </p>
              <LiveClock timeZone="Australia/Sydney" className="mt-1 block text-3xl font-bold tracking-tight text-foreground" />
              <p className="text-xs text-[#6B7280]">Reply within {RESPONSE_TIME.prose}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </SpotlightSurface>
  );
}

export function WhoWeAre() {
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal from="left" className="order-2 mx-auto w-full max-w-lg lg:order-1">
          <TeamScene />
        </Reveal>
        <Reveal from="right" className="order-1 lg:order-2">
          <Eyebrow>Who We Are</Eyebrow>
          <h2 className={cn("mt-5", H2)}>{WHO_WE_ARE.title}</h2>
          {WHO_WE_ARE.paragraphs.map((paragraph) => (
            <p key={paragraph} className={cn("mt-5", BODY)}>
              {paragraph}
            </p>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}

export function TheTeam() {
  const people = [AUTHORS["muhammad-omar"]];
  return (
    <Section alt className="lg:py-20">
      <div className="grid items-center gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <Reveal>
          <Header eyebrow="Our People" title="The people you'll work with" />
        </Reveal>
        <Reveal from="right" delay={0.1}>
        <ul className="grid gap-5">
          {people.map((person) => (
            <li
              key={person.id}
              className="flex flex-col gap-5 rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(17,24,39,0.18)] sm:flex-row sm:items-center sm:p-8"
            >
              <AuthorAvatar name={person.name} className="h-20 w-20 text-2xl" />
              <div>
                <p className="text-2xl font-bold tracking-tight text-foreground">{person.name}</p>
                <p className="mt-1 text-sm font-semibold text-primary">{person.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#6B7280] sm:text-base">{person.bio}</p>
              </div>
            </li>
          ))}
        </ul>
        </Reveal>
      </div>
    </Section>
  );
}

export function HowWeThink() {
  return (
    <Section id="about-mindset">
      <Reveal>
        <Header eyebrow="Our Mindset" title={MINDSET.title} />
      </Reveal>
      <Reveal delay={0.1}>
        <PrincipleExplorer items={MINDSET.principles} />
      </Reveal>
    </Section>
  );
}

export function Philosophy() {
  return (
    <Section alt>
      <Reveal>
        <Eyebrow>Our Philosophy</Eyebrow>
      </Reveal>
      <div className="mt-6">
        <ScrollLines lines={PHILOSOPHY.lines} closing={PHILOSOPHY.closing} />
      </div>
    </Section>
  );
}

export function WhatSetsUsApart() {
  return (
    <Section>
      <Reveal>
        <Header eyebrow="Why Us" title="What sets us apart" />
      </Reveal>
      <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#E5E7EB] sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {APART.map(({ title, description, icon: Icon }, i) => (
          <SpotlightCell key={title} index={i} className="p-6 sm:p-8">
            <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
              <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            </span>
            <h3 className="relative mt-5 text-lg font-semibold tracking-tight text-foreground sm:text-xl">{title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-[#6B7280] sm:text-base">{description}</p>
          </SpotlightCell>
        ))}
      </ul>
    </Section>
  );
}

export function MetricsSection() {
  return (
    <Section alt>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal from="left">
          <Header eyebrow="The Proof" title="Numbers we stand behind" />
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10">
            {PROOF.map((item) => (
              <div key={item.label} className="border-t border-foreground/15 pt-5">
                <dd className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  <LiveNumber value={item.value} />
                </dd>
                <dt className="mt-2 text-sm font-semibold text-foreground">{item.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#6B7280]">{item.sub}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal from="right" delay={0.15} className="mx-auto w-full max-w-lg">
          <GrowthScene />
        </Reveal>
      </div>
    </Section>
  );
}

export function TechStack() {
  return (
    <Section>
      <Reveal>
        <Header eyebrow="Our Arsenal" title="Technologies we work with" center />
      </Reveal>
      <Reveal delay={0.1}>
        <TechMarquee items={TECH} />
      </Reveal>
    </Section>
  );
}

export function ProcessTimeline() {
  return (
    <Section alt>
      <Reveal>
        <Header eyebrow="How We Deliver" title="A process built for clarity and quality" />
      </Reveal>
      <Reveal delay={0.1}>
        <ProcessPlayer steps={DELIVERY} />
      </Reveal>
    </Section>
  );
}

export function AboutCTA() {
  return (
    <section id="about-cta" aria-label="Start a conversation" className="bg-white py-16 sm:py-20 lg:py-24">
      <Reveal className="container flex flex-col items-center text-center">
        <Eyebrow>Start a Conversation</Eyebrow>
        <h2 className={cn("mt-5 max-w-3xl", H2)}>{ABOUT_CTA.title}</h2>
        <p className={cn("mt-5 max-w-2xl text-balance", BODY)}>{ABOUT_CTA.text}</p>
        <SolidLink href="/contact" className="mt-8 px-7 py-3.5 sm:text-base">
          Start Your Project
          <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden />
        </SolidLink>
      </Reveal>
    </section>
  );
}
