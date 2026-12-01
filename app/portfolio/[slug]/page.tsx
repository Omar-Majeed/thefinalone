import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, MapPin } from "lucide-react";

import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { DeviceFrame } from "@/components/portfolio/DeviceFrame";
import { FinalCTA } from "@/components/portfolio/FinalCTA";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { FillLink } from "@/components/ui/LinkButtons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepList } from "@/components/ui/StepList";
import { canonical } from "@/lib/seo";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/constants/portfolio";
import { SITE_CONFIG } from "@/constants/site";

interface Params {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.productName} — Case Study`,
    description: project.shortDescription,
    alternates: canonical(`/portfolio/${slug}`),
  };
}

/**
 * Emits a CreativeWork node identifying this case study, plus a nested
 * Service node linking to the primary capability from the site-wide
 * Organization graph in app/layout.tsx.
 */
function projectSchema(project: PortfolioProject) {
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  const url = `${base}/portfolio/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#case-study`,
    name: project.productName,
    headline: project.shortDescription,
    description: project.built,
    creator: { "@id": `${base}/#organization` },
    dateCreated: project.year,
    inLanguage: "en-AU",
    keywords: project.categories.join(", "),
    about: {
      "@type": "Service",
      name: project.categories[0],
      provider: { "@id": `${base}/#organization` },
      areaServed: { "@type": "Country", name: "Australia" },
    },
    image: `${base}${project.screenshot.src}`,
    url,
  };
}

export default async function PortfolioDetailPage({ params }: Params) {
  const { slug } = await params;
  const index = PORTFOLIO_PROJECTS.findIndex((p) => p.slug === slug);
  const project = PORTFOLIO_PROJECTS[index];
  if (!project) notFound();

  // The next three in order, so every case study leads somewhere different.
  const otherProjects = [1, 2, 3].map(
    (step) => PORTFOLIO_PROJECTS[(index + step) % PORTFOLIO_PROJECTS.length],
  );
  const details = [
    { label: "Services", items: project.categories },
    { label: "Built with", items: project.techStack },
    { label: "Industry", items: [project.industry] },
    { label: "Year", items: [project.year] },
  ];

  return (
    <main className="bg-background text-foreground">
      <Breadcrumb path={`/portfolio/${slug}`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema(project)) }}
      />

      <section className="bg-background-alt pb-14 pt-8 sm:pb-20 lg:pb-24">
        <div className="container">
          <Link
            href="/portfolio"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#6B7280] transition-colors duration-300 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All projects
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <span aria-hidden className="h-px w-8 bg-current" />
                {project.categories[0]}
              </p>
              <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
                {project.clientName}
              </h1>
              <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-[#6B7280]">
                <MapPin className="h-4 w-4" aria-hidden />
                {project.location}
              </p>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-foreground/70 sm:text-lg">
                {project.shortDescription}
              </p>
              <ul className="mt-7 space-y-3">
                {project.highlights.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-base text-[#6B7280]">
                      <span className="font-semibold text-foreground">{item.title}:</span>{" "}
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <DeviceFrame project={project} priority sizes="(min-width: 1024px) 640px, 100vw" />
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-20 lg:py-24">
        <div className="container grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">The need</h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#6B7280] sm:text-lg">
              {project.need}
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">What we built</h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#6B7280] sm:text-lg">
              {project.built}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background-alt py-12 sm:py-20 lg:py-24">
        <div className="container">
          <SectionHeading title="How it works" />
          <StepList steps={project.howItWorks} className="mt-8 lg:mt-12" />
        </div>
      </section>

      <section className="bg-white py-12 sm:py-20 lg:py-24">
        <div className="container grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <div>
            <SectionHeading title="What went live" />
            <ul className="mt-8 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {project.keyFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3 py-4">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-primary"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                  <span className="text-base text-[#4B5563]">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <dl className="space-y-6 self-start rounded-xl border border-[#E5E7EB] bg-background-alt p-6 sm:p-8">
            {details.map(({ label, items }) => (
              <div key={label}>
                <dt className="text-base font-semibold text-foreground">{label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                  {items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-background-alt py-12 sm:py-20 lg:py-24">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading title="More of our work" />
            <FillLink href="/portfolio" className="rounded-full px-6 py-2.5">
              All projects
            </FillLink>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:mt-10 lg:grid-cols-3">
            {otherProjects.map((other) => (
              <ProjectCard key={other.slug} project={other} />
            ))}
          </div>
        </div>
      </section>

      <FinalCTA className="bg-white" />
      <Footer />
    </main>
  );
}
