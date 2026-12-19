import type { Metadata } from "next";
import { getPublishedProjects, getPublishedServices } from "@/lib/data-service";
import { ServicePillarView } from "@/components/services/ServicePillarView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sustain Services — Operational Excellence & Profitability",
  description:
    "Maintain operational excellence and long-term profitability with P&L analysis, menu optimization, monthly staff handholding, and retraining.",
  alternates: { canonical: "/services/sustain" },
};

export default async function SustainServicesPage() {
  const [services, projects] = await Promise.all([
    getPublishedServices("Sustain"),
    getPublishedProjects({ limit: 3 }),
  ]);

  return (
    <ServicePillarView
      category="Sustain"
      headline="Protect Margins, Eliminate Leakage & Sustain Peak Standards."
      subtitle="Maintain operational excellence and long-term profitability through forensic P&L diagnostics, menu refreshes, monthly handholding, and staff retraining."
      intro="Even thriving outlets experience quiet margin erosion over time—food cost drift, staff turnover, aging menus, and operational shortcuts. Our Sustain retainer keeps your outlets sharp, profitable, and audit-ready."
      heroImage="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80"
      problems={[
        "Strong top-line sales failing to translate into healthy monthly cash flow",
        "Rising food cost variance due to unmonitored portioning or pilferage",
        "Taste and hospitality inconsistency caused by continuous staff attrition",
        "Slow kitchen turnaround eroding weekend dine-in turns and delivery scores",
      ]}
      methodology={[
        {
          step: "01",
          title: "Forensic P&L & Floor Audit",
          description:
            "Compare theoretical vs. actual food costs, labor productivity, and live peak-hour workflows.",
        },
        {
          step: "02",
          title: "Menu & Station Recalibration",
          description:
            "Prune slow SKUs, optimize pricing against inflation, and rebalance kitchen stations.",
        },
        {
          step: "03",
          title: "Monthly Handholding & Retraining",
          description:
            "Conduct recurring mystery checks, staff refresher bootcamps, and KPI reviews.",
        },
      ]}
      benefits={[
        "Recover 3%–7% lost store EBITDA within the first 90 days",
        "Consistent food quality and 4.5★+ guest review scores",
        "Lower staff friction and faster peak-hour order dispatch",
        "Zero founder burnout from constant daily firefighting",
      ]}
      services={services}
      projects={projects}
    />
  );
}
