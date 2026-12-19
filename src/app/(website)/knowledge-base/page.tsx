import type { Metadata } from "next";
import { getPublishedBlogs, getSiteSettings } from "@/lib/data-service";
import { KnowledgeBaseExplorer } from "@/components/blog/KnowledgeBaseExplorer";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Knowledge Base & F&B Insights",
  description:
    "Playbooks, unit economics breakdowns, kitchen ergonomics guides, and franchise expansion insights from hospitality consultants.",
  alternates: { canonical: "/knowledge-base" },
};

export default async function KnowledgeBasePage() {
  const [posts, settings] = await Promise.all([
    getPublishedBlogs(),
    getSiteSettings(),
  ]);

  return (
    <div>
      <section className="border-b border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-md bg-[#FFC928] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#171717]">
              Knowledge Base
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-5xl">
              Hospitality Playbooks, Unit Economics &amp; Growth Insights
            </h1>
            <p className="mt-4 text-lg text-[#666666] dark:text-[#A3A3A3]">
              Practical field guides authored by our culinary R&amp;D, kitchen
              CAD, and franchise advisory teams.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-[#0F0F0F] lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <KnowledgeBaseExplorer posts={posts} />
        </div>
      </section>

      <ContactCtaSection settings={settings} source="knowledge-base" />
    </div>
  );
}
