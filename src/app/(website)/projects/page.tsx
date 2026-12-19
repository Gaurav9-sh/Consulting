import type { Metadata } from "next";
import { getPublishedProjects, getSiteSettings } from "@/lib/data-service";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore our hospitality consulting portfolio—successful QSR startups, cafes, bakeries, cloud kitchens, and national franchise expansions.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const [projects, settings] = await Promise.all([
    getPublishedProjects(),
    getSiteSettings(),
  ]);

  return (
    <div>
      <section className="border-b border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-md bg-[#FFC928] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#171717]">
              Our Portfolio
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-5xl">
              Building and Scaling Successful Food Brands
            </h1>
            <p className="mt-4 text-lg text-[#666666] dark:text-[#A3A3A3]">
              Explore real culinary R&amp;D, kitchen planning, unit-economics, and
              franchise scale engagements across India and global markets.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-[#0F0F0F] lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsExplorer initialProjects={projects} />
        </div>
      </section>

      <ContactCtaSection settings={settings} source="projects" />
    </div>
  );
}
