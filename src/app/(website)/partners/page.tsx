import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe, MapPin } from "lucide-react";
import {
  getActiveClients,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/data-service";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Partners — India & International Franchise Expansion",
  description:
    "Partner with Solis Hospitality for FOFO, FOCO, and Master Franchise expansion across India, UAE, UK, North America, and APAC.",
  alternates: { canonical: "/partners" },
};

export default async function PartnersPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string }>;
}) {
  const { region } = await searchParams;
  const activeRegion =
    region === "international" ? "international" : "india";

  const [clients, projects, settings] = await Promise.all([
    getActiveClients(),
    getPublishedProjects(),
    getSiteSettings(),
  ]);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-md bg-[#FFC928] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#171717]">
              Franchise &amp; Partner Brands
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-5xl">
              Expand Winning F&amp;B Concepts Across India &amp; Global Markets
            </h1>
            <p className="mt-4 text-lg text-[#666666] dark:text-[#A3A3A3]">
              We connect vetted investors and multi-unit operators with
              high-margin, systemized food brands—and help established brands
              launch into international hospitality corridors.
            </p>

            {/* Region Switcher */}
            <div className="mt-8 inline-flex rounded-xl border border-[#EAEAEA] bg-white p-1.5 dark:border-[#2A2A2A] dark:bg-[#1A1A1A]">
              <Link
                href="/partners?region=india"
                className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition ${
                  activeRegion === "india"
                    ? "bg-[#FFC928] text-[#171717]"
                    : "text-[#666666] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4]"
                }`}
              >
                <MapPin className="h-4 w-4" />
                <span>India Expansion</span>
              </Link>
              <Link
                href="/partners?region=international"
                className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition ${
                  activeRegion === "international"
                    ? "bg-[#FFC928] text-[#171717]"
                    : "text-[#666666] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4]"
                }`}
              >
                <Globe className="h-4 w-4" />
                <span>International Expansion</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Active Region Playbook */}
      <section className="bg-white py-16 dark:bg-[#0F0F0F] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              {activeRegion === "india" ? (
                <>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
                    Pan-India Rollout
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                    Metro &amp; Tier-2 Franchise Acceleration
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                    India&apos;s organized QSR and cafe demand is surging across
                    Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune, Ahmedabad,
                    and emerging tier-2 hubs. We structure FOFO, FOCO, and area
                    development partnerships engineered for 16–22 month payback.
                  </p>
                  <ul className="mt-6 space-y-3">
                    {[
                      "High-street, food-court, and cloud-kitchen format flexibility",
                      "Centralized spice/premix dispatch for zero taste drift",
                      "Turnkey site evaluation, kitchen CAD, and launch crew",
                      "Ongoing aggregator growth & monthly quality audits",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-semibold text-[#171717] dark:text-[#F5F5F4]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B900]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
                    Cross-Border Expansion
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                    UAE, UK, North America &amp; APAC Market Entry
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                    Taking an iconic culinary concept abroad—or bringing an
                    international food brand into India—requires rigorous supply
                    localization, regulatory compliance, and master-franchise
                    structuring.
                  </p>
                  <ul className="mt-6 space-y-3">
                    {[
                      "Master franchise & joint-venture financial modeling",
                      "Local vendor sourcing & import/export premix planning",
                      "Menu adaptation for regional palates & food safety laws",
                      "International flagship launch & crew certification",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-semibold text-[#171717] dark:text-[#F5F5F4]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B900]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-[#EAEAEA] dark:border-[#2A2A2A]">
                <Image
                  src={
                    activeRegion === "india"
                      ? "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80"
                      : "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80"
                  }
                  alt="Hospitality franchise expansion"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Roster */}
      <section className="border-y border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
                Brand Ecosystem
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                Partner &amp; Franchise-Ready Brands
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-sm font-bold text-[#171717] underline decoration-[#FFC928] decoration-2 underline-offset-4 dark:text-[#F5F5F4]"
            >
              View Detailed Case Studies →
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projects.slice(0, 8).map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-white p-6 transition hover:-translate-y-1 hover:border-[#FFC928] dark:border-[#2A2A2A] dark:bg-[#1A1A1A]"
              >
                <div>
                  <span className="inline-block rounded bg-[#FFF7D9] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#171717] dark:bg-[#FFC928]/15 dark:text-[#FFC928]">
                    {p.category}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                    {p.brandName}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#666666] dark:text-[#A3A3A3]">
                    {p.location}
                  </p>
                  <p className="mt-3 line-clamp-3 text-sm text-[#666666] dark:text-[#A3A3A3]">
                    {p.description}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#171717] group-hover:text-[#F5B900] dark:text-[#F5F5F4] dark:group-hover:text-[#FFC928]">
                  <span>Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>

          {clients.length > 0 && (
            <div className="mt-12 rounded-2xl border border-[#EAEAEA] bg-white p-6 dark:border-[#2A2A2A] dark:bg-[#1A1A1A]">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#666666] dark:text-[#A3A3A3]">
                Active Brand Network ({clients.length} Featured)
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {clients.map((c) => (
                  <span
                    key={c._id}
                    className="rounded-lg border border-[#EAEAEA] bg-[#FAFAF7] px-3.5 py-2 text-xs font-bold text-[#171717] dark:border-[#2A2A2A] dark:bg-[#141414] dark:text-[#F5F5F4]"
                  >
                    {c.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <ContactCtaSection
        settings={settings}
        source={`partners-${activeRegion}`}
      />
    </div>
  );
}
