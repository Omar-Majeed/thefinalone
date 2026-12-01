import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICE_GROUPS } from "@/constants/services-page";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceGroupArt } from "./ServicesHeroIllustration";

export function ServiceGroups() {
  return (
    <section id="services-grid" className="scroll-mt-16 bg-white py-12 sm:py-20 lg:py-24">
      <div className="container">
        <SectionHeading title="Services tailored to the stage your business is in">
          Whether you need a focused build, a design refresh, or a smarter growth
          engine, we assemble the right service mix around your goals.
        </SectionHeading>

        <div className="mt-8 space-y-8 lg:mt-14 lg:space-y-0">
          {SERVICE_GROUPS.map((group) => (
            <div
              key={group.id}
              className="grid gap-2 lg:grid-cols-[4fr_8fr] lg:gap-12 lg:border-t lg:border-[#E5E7EB] lg:py-9"
            >
              <div className="flex items-center gap-5 lg:gap-6">
                <div className="w-24 shrink-0 rounded-xl bg-primary/10 p-2.5 lg:w-40 lg:p-4">
                  <ServiceGroupArt group={group.id} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {group.title}
                  </h3>
                  <p className="mt-1 max-w-[32ch] text-sm leading-relaxed text-[#6B7280] sm:text-base">
                    {group.summary}
                  </p>
                </div>
              </div>

              <ul className="divide-y divide-[#E5E7EB] self-center">
                {group.services.map(({ title, description, href, icon: Icon }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group/row -mx-3 flex items-center gap-4 rounded-lg px-3 py-2.5 transition-all duration-300 ease-out hover:bg-background-alt focus:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-5 sm:py-4"
                    >
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors duration-300 group-hover/row:bg-primary group-hover/row:text-white">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                          {title}
                        </span>
                        <span className="mt-0.5 hidden text-base leading-relaxed text-[#6B7280] sm:block">
                          {description}
                        </span>
                      </span>
                      <ArrowRight
                        className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-hover/row:translate-x-1"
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
    </section>
  );
}
