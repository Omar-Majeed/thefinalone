import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";

import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { AuthorAvatar } from "@/components/blog/AuthorAvatar";
import { ContactLive, TrackedLink } from "@/components/contact/ContactLive";
import { EnquiryWizard } from "@/components/contact/EnquiryWizard";
import { Reveal, SpotlightSurface } from "@/components/about/AboutInteractive";
import { ENQUIRY } from "@/constants/contact";
import { PORTFOLIO_PROJECTS } from "@/constants/portfolio";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Us | Let's Build Together",
  description:
    "Start a conversation about your next project. We review every message personally and respond within one business day.",
  alternates: canonical("/contact"),
};

const CHANNELS = [
  { icon: Mail, title: "Email us", detail: ENQUIRY.email, href: `mailto:${ENQUIRY.email}`, event: "email_click" },
  { icon: Phone, title: "Call us", detail: ENQUIRY.phoneDisplay, href: ENQUIRY.phoneHref, event: "phone_click" },
  { icon: MessageCircle, title: "WhatsApp", detail: "Message us now", href: ENQUIRY.whatsappHref, event: "whatsapp_click" },
];

const NEXT_STEPS = [
  { title: "We reply", detail: `A real person reads your message and replies within ${ENQUIRY.replyPromise}.` },
  { title: "We talk", detail: "A short call to understand your goals, users and constraints." },
  { title: "You get a plan", detail: "A clear scope, approach and quote, before anything is built." },
];

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground">
      <Breadcrumb path="/contact" />
      <SpotlightSurface className="bg-background-alt">
        <div className="container grid gap-10 pb-16 pt-8 sm:pt-12 lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-14 lg:pb-20 lg:pt-14">
          {/* The form comes first on phones; on large screens it sits on the right and stays in view. */}
          <Reveal delay={0.1} className="lg:sticky lg:top-28 lg:order-2">
            <EnquiryWizard />
          </Reveal>

          <div className="lg:order-1">
            <Reveal>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <span aria-hidden className="h-px w-8 bg-current" />
                Get in touch
              </p>
              <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
                Let&apos;s build something that actually performs
              </h1>
              <p className="mt-5 text-pretty text-base leading-relaxed text-foreground/70 sm:text-lg">
                Tell us about your project. We review every message personally and reply within{" "}
                {ENQUIRY.replyPromise}.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-8">
              <ContactLive />
            </Reveal>

            <ul className="mt-4 grid gap-3">
              {CHANNELS.map(({ icon: Icon, title, detail, href, event }, i) => (
                <li key={title}>
                  <Reveal from="left" delay={0.15 + i * 0.08}>
                    <TrackedLink
                      href={href}
                      event={event}
                      className="group flex items-center gap-4 rounded-2xl border border-[#E5E7EB] bg-white px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[0_18px_40px_-20px_rgba(17,24,39,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-foreground">{title}</span>
                        <span className="block truncate text-sm text-[#6B7280]">{detail}</span>
                      </span>
                      <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                    </TrackedLink>
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal delay={0.1} className="mt-8">
              <figure className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6">
                <blockquote className="text-base leading-relaxed text-foreground">
                  &ldquo;Every enquiry comes straight to me. I read it myself, and you&apos;ll hear back within{" "}
                  {ENQUIRY.replyPromise}.&rdquo;
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <AuthorAvatar name="Muhammad Omar" />
                  <span>
                    <span className="block text-sm font-semibold text-foreground">Muhammad Omar</span>
                    <span className="block text-sm text-[#6B7280]">Co-Founder &amp; CEO, Axenity</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>

          </div>
        </div>

        {/* Full-width band, so neither column runs on alone below the form. */}
        <div className="container pb-16 lg:pb-24">
          <div className="grid gap-10 border-t border-[#E5E7EB] pt-12 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:pt-16">
            <Reveal>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">What happens next</h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#6B7280]">
                No sales scripts and no obligation. Just a clear answer on how we would build it.
              </p>
            </Reveal>
            <ol className="grid gap-4 sm:grid-cols-3">
              {NEXT_STEPS.map((step, i) => (
                <li key={step.title}>
                  <Reveal delay={0.1 + i * 0.1} className="h-full">
                    <div className="h-full rounded-2xl border border-[#E5E7EB] bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[0_18px_40px_-20px_rgba(17,24,39,0.2)] sm:p-6">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-4 font-semibold text-foreground">{step.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">{step.detail}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <Reveal delay={0.1} className="mt-12 flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 lg:flex-row lg:items-center lg:gap-8">
            <h2 className="shrink-0 text-sm font-semibold uppercase tracking-[0.14em] text-[#6B7280]">Recent clients</h2>
            <ul className="flex flex-wrap gap-2">
              {PORTFOLIO_PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex min-h-9 items-center rounded-full border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 text-sm font-semibold text-foreground transition-colors duration-300 hover:border-primary hover:bg-white hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {project.clientName}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </SpotlightSurface>
      <Footer />
    </main>
  );
}
