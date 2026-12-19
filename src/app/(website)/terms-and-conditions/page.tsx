import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/data-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms of service for using our hospitality consulting website.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default async function TermsPage() {
  const settings = await getSiteSettings();

  return (
    <section className="bg-white py-16 dark:bg-[#0F0F0F] lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="inline-block rounded-md bg-[#FFC928] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
          Legal
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-[#666666] dark:text-[#A3A3A3]">
          Last updated: December 2026 • {settings.companyName}
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#444444] dark:text-[#D4D4D4]">
          <div>
            <h2 className="font-display text-xl font-bold text-[#171717] dark:text-[#F5F5F4]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing or using this website operated by {settings.companyName}, you agree to be bound by these Terms and Conditions and all applicable laws.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#171717] dark:text-[#F5F5F4]">
              2. Consulting Proposals &amp; Case Studies
            </h2>
            <p className="mt-2">
              Case study metrics, ROI ranges, and turnaround benchmarks published on this website reflect historical project outcomes and do not constitute guaranteed future earnings. Formal advisory deliverables, timelines, and commercial terms are governed exclusively by executed Master Service Agreements.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#171717] dark:text-[#F5F5F4]">
              3. Intellectual Property
            </h2>
            <p className="mt-2">
              All knowledge base articles, consulting frameworks, visual layouts, and proprietary documentation presented on this website remain the intellectual property of {settings.companyName} unless otherwise noted.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#171717] dark:text-[#F5F5F4]">
              4. Contact Information
            </h2>
            <p className="mt-2">
              Questions regarding these terms may be directed to {settings.email} or{" "}
              {settings.address}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
