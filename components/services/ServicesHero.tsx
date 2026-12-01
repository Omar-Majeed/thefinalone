import { FillLink, SolidLink } from "@/components/ui/LinkButtons";
import { ServicesHeroIllustration } from "./ServicesHeroIllustration";

export function ServicesHero() {
  return (
    <section
      aria-label="Services hero"
      className="relative isolate overflow-hidden bg-background-alt"
    >
      <div className="container py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[43fr_57fr] lg:gap-10">
          <div className="relative z-10 text-center lg:text-left">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <span aria-hidden className="h-px w-8 bg-current" />
              Services
            </p>

            <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Building digital solutions that scale with your business
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-foreground/70 sm:text-lg lg:mx-0">
              We design, build and grow software for ambitious teams, from the
              first idea to long after launch.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <SolidLink href="#services-grid">Explore Services</SolidLink>
              <FillLink href="/contact" className="rounded-lg px-6 py-3">
                Let&apos;s Talk
              </FillLink>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[520px] lg:max-w-none">
            <ServicesHeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
