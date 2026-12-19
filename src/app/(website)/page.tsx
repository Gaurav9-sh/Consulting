import type { Metadata } from "next";
import {
  getActiveClients,
  getPublishedProjects,
  getPublishedServices,
  getPublishedTestimonials,
  getSiteSettings,
} from "@/lib/data-service";
import { HeroSection } from "@/components/home/HeroSection";
import { ClientsMarquee } from "@/components/home/ClientsMarquee";
import { ExpertiseAndAudience } from "@/components/home/ExpertiseAndAudience";
import { ServicesPillarsSection } from "@/components/home/ServicesPillarsSection";
import { PortfolioSection } from "@/components/home/PortfolioSection";
import { IdeologyAndStatsSection } from "@/components/home/IdeologyAndStatsSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { TestimonialsCarousel } from "@/components/home/TestimonialsCarousel";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: settings.seoDefaults.metaTitle,
    description: settings.seoDefaults.metaDescription,
    alternates: { canonical: "/" },
    openGraph: {
      title: settings.seoDefaults.metaTitle,
      description: settings.seoDefaults.metaDescription,
      images: settings.seoDefaults.ogImage
        ? [{ url: settings.seoDefaults.ogImage }]
        : undefined,
    },
  };
}

export default async function HomePage() {
  const [settings, clients, services, projects, testimonials] =
    await Promise.all([
      getSiteSettings(),
      getActiveClients(),
      getPublishedServices(),
      getPublishedProjects(),
      getPublishedTestimonials(),
    ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: settings.companyName,
    description: settings.seoDefaults.metaDescription,
    telephone: settings.phone,
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection
        hero={settings.heroContent}
        clientCountLabel={settings.clientCountLabel}
      />
      <ClientsMarquee
        clients={clients}
        clientCountLabel={settings.clientCountLabel}
      />
      <ExpertiseAndAudience expertise={settings.expertiseContent} />
      <ServicesPillarsSection services={services} />
      <PortfolioSection projects={projects} />
      <IdeologyAndStatsSection statistics={settings.statistics} />
      <WhyChooseUsSection />
      <TestimonialsCarousel testimonials={testimonials} />
      <ContactCtaSection settings={settings} source="homepage" />
    </>
  );
}
