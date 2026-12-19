import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedServices, getSiteSettings } from "@/lib/data-service";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import type { ServiceCategory } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "F&B Consulting Services",
  description:
    "Explore all Build, Scale, and Sustain restaurant consulting services—from business modeling and menu engineering to franchise expansion.",
  alternates: { canonical: "/services" },
};

const PILLAR_INFO: Record<
  ServiceCategory,
  { title: string; summary: string; href: string }
> = {
  Build: {
    title: "BUILD — Launch From Zero",
    summary:
      "Turn raw food ideas into structured, kitchen-ready, chef-independent hospitality brands.",
    href: "/services/build",
  },
  Scale: {
    title: "SCALE — Multi-Unit & Franchise Growth",
    summary:
      "Transform proven flagship outlets into profitable regional, national, and global chains.",
    href: "/services/scale",
  },
  Sustain: {
    title: "SUSTAIN — Operational & Margin Excellence",
    summary:
      "Audit leaks, optimize menus, retrain teams, and maintain 5-star opening-day standards.",
    href: "/services/sustain",
  },
};

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([
    getPublishedServices(),
    getSiteSettings(),
  ]);

  const categories: ServiceCategory[] = ["Build", "Scale", "Sustain"];

  return (
    <div>
      <section className="border-b border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-md bg-[#FFC928] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#171717]">
              Full-Stack F&amp;B Capabilities
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-5xl">
              Hospitality Consulting Services Across Every Lifecycle Stage
            </h1>
            <p className="mt-5 text-lg text-[#666666] dark:text-[#A3A3A3]">
              Choose a comprehensive Build, Scale, or Sustain engagement—or
              partner with us on targeted individual modules tailored to your
              brand.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/services/${cat.toLowerCase()}`}
                  className="rounded-lg border border-[#EAEAEA] bg-white px-5 py-2.5 text-sm font-bold text-[#171717] transition hover:border-[#FFC928] hover:bg-[#FFF7D9] dark:border-[#2A2A2A] dark:bg-[#1A1A1A] dark:text-[#F5F5F4] dark:hover:border-[#FFC928] dark:hover:bg-[#FFC928]/15"
                >
                  {cat} Pillar →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-[#0F0F0F] lg:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {categories.map((cat) => {
            const group = services.filter((s) => s.category === cat);
            const info = PILLAR_INFO[cat];
            return (
              <div key={cat}>
                <div className="flex flex-col items-start justify-between gap-4 border-b border-[#EAEAEA] pb-6 dark:border-[#262626] sm:flex-row sm:items-end">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
                      {cat} Phase
                    </span>
                    <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                      {info.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm text-[#666666] dark:text-[#A3A3A3]">
                      {info.summary}
                    </p>
                  </div>
                  <Link
                    href={info.href}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#171717] transition hover:bg-[#F5B900]"
                  >
                    <span>Explore {cat} Overview</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {group.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] transition-all hover:-translate-y-1 hover:border-[#FFC928] hover:bg-white dark:border-[#2A2A2A] dark:bg-[#181818] dark:hover:bg-[#1F1F1F]"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={service.coverImage}
                          alt={service.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="font-display text-lg font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                          {service.title}
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                          {service.shortDescription}
                        </p>
                        <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#171717] group-hover:text-[#F5B900] dark:text-[#F5F5F4] dark:group-hover:text-[#FFC928]">
                          <span>Service Details</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ContactCtaSection settings={settings} source="services" />
    </div>
  );
}
