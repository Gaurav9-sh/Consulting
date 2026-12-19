import type { Metadata } from "next";
import { getPublishedProjects, getPublishedServices } from "@/lib/data-service";
import { ServicePillarView } from "@/components/services/ServicePillarView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Build Services — Launch Your F&B Brand",
  description:
    "Start a new food and beverage business from scratch with business modeling, menu engineering, SOPs, culinary R&D, kitchen planning, and branding.",
  alternates: { canonical: "/services/build" },
};

export default async function BuildServicesPage() {
  const [services, projects] = await Promise.all([
    getPublishedServices("Build"),
    getPublishedProjects({ limit: 3 }),
  ]);

  return (
    <ServicePillarView
      category="Build"
      headline="Launch a System-Driven Food Brand From Day Zero."
      subtitle="Start a new food and beverage business from scratch with validated unit economics, chef-independent recipes, ergonomic kitchens, and magnetic branding."
      intro="Great restaurants fail most often during pre-opening decisions—wrong real estate sizing, bloated menus, undocumented recipes, and high chef reliance. Our Build practice engineers every foundational layer before you open."
      heroImage="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80"
      problems={[
        "Over-capitalized kitchen builds that stretch payback past 36 months",
        "Inconsistent food taste caused by unwritten chef-dependent recipes",
        "Complex menus that slow down rush-hour ticket speeds and bloat wastage",
        "Unverified vendor networks causing sudden ingredient stockouts or cost spikes",
      ]}
      methodology={[
        {
          step: "01",
          title: "Concept & Financial Validation",
          description:
            "Define target format, catchment demographics, CAPEX budget, and store P&L thresholds.",
        },
        {
          step: "02",
          title: "Culinary R&D & Kitchen CAD",
          description:
            "Lock gram-accurate recipes, food cost targets, equipment BOQs, and ergonomic MEP kitchen drawings.",
        },
        {
          step: "03",
          title: "SOPs, Hiring & Launch Readiness",
          description:
            "Train kitchen and FOH crews through live service simulations before grand opening.",
        },
      ]}
      benefits={[
        "Launch on budget with clear CAPEX & working-capital discipline",
        "Chef-independent standardized recipes ready for outlet #2 from day one",
        "Optimized food cost (26%–32%) and streamlined crew productivity",
        "Turnkey brand identity, packaging, and opening launch calendar",
      ]}
      services={services}
      projects={projects}
    />
  );
}
