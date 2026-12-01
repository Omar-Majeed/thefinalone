import Link from "next/link";
import { Plus } from "lucide-react";
import { SERVICE_FAQS } from "@/constants/services-page";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesFaq() {
  return (
    <section className="bg-white py-12 sm:py-20 lg:py-24">
      <div className="container grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <SectionHeading title="Questions we hear before we start">
          Something else on your mind?{" "}
          <Link
            href="/contact"
            className="rounded-sm font-semibold text-primary transition-colors duration-300 hover:text-primary-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Ask us directly
          </Link>
          .
        </SectionHeading>

        <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
          {SERVICE_FAQS.map((faq, i) => (
            <details key={faq.question} open={i === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-5 text-lg font-semibold tracking-tight text-foreground transition-colors duration-300 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-xl [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus
                  className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  strokeWidth={2}
                  aria-hidden
                />
              </summary>
              <p className="max-w-[62ch] pb-6 pr-8 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
