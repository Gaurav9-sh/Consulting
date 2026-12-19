import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/data-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy and data protection practices.",
  alternates: { canonical: "/privacy-policy" },
};

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <section className="bg-white py-16 dark:bg-[#0F0F0F] lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="inline-block rounded-md bg-[#FFC928] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
          Legal
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#666666] dark:text-[#A3A3A3]">
          Last updated: December 2026 • {settings.companyName}
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#444444] dark:text-[#D4D4D4]">
          <div>
            <h2 className="font-display text-xl font-bold text-[#171717] dark:text-[#F5F5F4]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a consultation enquiry or contact {settings.companyName}, we collect the information you voluntarily provide—including your full name, phone number, email address, city, business format, project budget, and concept notes.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#171717] dark:text-[#F5F5F4]">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              Your details are used solely to evaluate your hospitality consulting request, prepare feasibility or scope proposals, communicate regarding active engagements, and safeguard our forms against automated spam or abuse. We never sell or rent client contact data to third-party brokers.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#171717] dark:text-[#F5F5F4]">
              3. Confidentiality of Brand Concepts
            </h2>
            <p className="mt-2">
              All business models, recipes, expansion plans, and financial information shared through our consultation forms or discovery calls are treated as strictly confidential.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#171717] dark:text-[#F5F5F4]">
              4. Data Security &amp; Contact
            </h2>
            <p className="mt-2">
              We employ encrypted HTTPS transport, secure database access controls, and strict role-based authentication. To request deletion or updates to your submitted enquiry records, email us at{" "}
              <a
                href={`mailto:${settings.email}`}
                className="font-semibold text-[#171717] underline decoration-[#FFC928] dark:text-[#F5F5F4]"
              >
                {settings.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
