import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ServiceSchema } from "@/components/ServiceSchema";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { serviceMetadata } from "@/lib/seo";
import { SERVICE_CONTENT } from "@/constants/service-content";
import { Channels, DmFaq, DmHero, Fixes, Leaks, Pilot } from "@/components/services/digital-marketing/DmSections";
import { AUDIT_HREF } from "@/components/services/digital-marketing/shared";

const content = SERVICE_CONTENT["digital-marketing"];

export const metadata: Metadata = serviceMetadata("/services/digital-marketing", content);

export default function DigitalMarketingPage() {
  return (
    <main className="bg-background text-foreground">
      <Breadcrumb path="/services/digital-marketing" />
      <ServiceSchema
        name={content.title}
        serviceType="Digital Marketing"
        description={content.description}
        path="/services/digital-marketing"
      />
      <DmHero />
      <Leaks />
      <Fixes />
      <Channels />
      <Pilot />
      <DmFaq questions={content.questions} />
      <ClosingCta
        title="Start with a free marketing audit"
        href={AUDIT_HREF}
        label="Get a free audit"
      >
        We review your ads, website and tracking, then show you where the next enquiry should come from. No obligation.
      </ClosingCta>
      <Footer />
    </main>
  );
}
