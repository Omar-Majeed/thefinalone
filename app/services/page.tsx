import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ServiceSchema } from "@/components/ServiceSchema";
import { canonical } from "@/lib/seo";
import { CTASection } from "@/components/services/CTASection";
import { ServiceGroups } from "@/components/services/ServiceGroups";
import { ServicePicker } from "@/components/services/ServicePicker";
import { ServiceReasons } from "@/components/services/ServiceReasons";
import { ServicesFaq } from "@/components/services/ServicesFaq";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServicesProcess } from "@/components/services/ServicesProcess";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore the digital services we offer, from product design and engineering to marketing, SEO, and AI integration.",
  alternates: canonical("/services"),
};

export default function ServicesPage() {
  return (
    <main className="bg-background text-foreground">
      <Breadcrumb path="/services" />
      <ServiceSchema
        name="Digital Services"
        serviceType="Digital Services"
        description="Explore the digital services we offer, from product design and engineering to marketing, SEO, and AI integration."
        path="/services"
      />
      <ServicesHero />
      <ServiceGroups />
      <ServicePicker />
      <ServiceReasons />
      <ServicesProcess />
      <ServicesFaq />
      <CTASection />
      <Footer />
    </main>
  );
}
