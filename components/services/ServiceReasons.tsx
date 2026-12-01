import Image from "next/image";
import { SERVICE_REASONS } from "@/constants/services-page";
import { TECH_LOGOS } from "@/constants/trust";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServiceReasons() {
  return (
    <section className="bg-white py-12 sm:py-20 lg:py-24">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <SectionHeading title="Easy to start, easy to work with">
            What you can expect from us before you commit to anything.
          </SectionHeading>

          <dl className="grid grid-cols-2 gap-x-5 gap-y-7 sm:gap-x-10 sm:gap-y-10">
            {SERVICE_REASONS.map((reason) => (
              <div key={reason.title} className="border-l-2 border-primary pl-3.5 sm:pl-5">
                <dt className="text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl">
                  {reason.title}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#6B7280] sm:text-base">{reason.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-12 lg:mt-16">
          <h3 className="text-sm font-medium text-[#6B7280]">Technologies we work with</h3>
          <ul className="mt-5 grid grid-cols-4 items-center gap-x-6 gap-y-7 sm:grid-cols-8">
            {TECH_LOGOS.map((tech) => (
              <li key={tech.slug} className="flex justify-center sm:justify-start">
                <Image
                  src={`/tech-logos/${tech.slug}.svg`}
                  alt={tech.name}
                  width={48}
                  height={48}
                  className="h-9 w-auto opacity-60 grayscale transition duration-300 ease-out hover:opacity-100 hover:grayscale-0 sm:h-10"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
