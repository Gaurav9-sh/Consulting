import type { Metadata } from "next";
import { getPublishedProjects, getPublishedServices } from "@/lib/data-service";
import { ServicePillarView } from "@/components/services/ServicePillarView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Scale Services — Franchise & Multi-City Expansion",
  description:
    "Grow restaurant chains and expand into new markets with Go-To-Market strategy, financial modeling, unit economics, and franchise development.",
  alternates: { canonical: "/services/scale" },
};

export default async function ScaleServicesPage() {
  const [services, projects] = await Promise.all([
    getPublishedServices("Scale"),
    getPublishedProjects({ featured: true, limit: 3 }),
  ]);

  return (
    <ServicePillarView
      category="Scale"
      headline="Scale Flagship Success Into a Multi-City Franchise Empire."
      subtitle="Grow restaurant chains and expand into new domestic and international markets with investor-grade unit economics and win-win franchise frameworks."
      intro="Expanding from one busy restaurant to 20, 50, or 100 outlets requires an entirely different playbook—centralized commissaries, balanced FOFO/FOCO economics, partner vetting, and territory sequencing."
      heroImage="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80"
      problems={[
        "Corporate margins shrinking as new outlets add supply and oversight complexity",
        "Franchise partners struggling with slow ROI due to flawed fee structures",
        "Quality drift and brand dilution across distant cities",
        "Unstructured city expansion stretching logistics and management thin",
      ]}
      methodology={[
        {
          step: "01",
          title: "Unit Economics Stress-Test",
          description:
            "Benchmark store-level EBITDA, payback timelines, and channel profitability before replication.",
        },
        {
          step: "02",
          title: "Franchise & GTM Structuring",
          description:
            "Build FOFO/FOCO financial models, Franchise Information Memorandums, and cluster maps.",
        },
        {
          step: "03",
          title: "Partner Onboarding & Launch",
          description:
            "Deploy site-selection rubrics, launch calendars, and franchise audit scorecards.",
        },
      ]}
      benefits={[
        "Compelling 16–24 month franchise partner payback proposition",
        "Asset-light royalty and central-supply revenue streams",
        "Repeatable 45-day store launch blueprint across cities",
        "Institutional investor-ready multi-unit financial models",
      ]}
      services={services}
      projects={projects}
    />
  );
}
