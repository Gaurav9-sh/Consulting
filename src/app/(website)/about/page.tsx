import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Compass, Layers, Target } from "lucide-react";
import { getPublishedProjects, getSiteSettings } from "@/lib/data-service";
import { AnimatedCounter, FadeUp } from "@/components/common/MotionPrimitives";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Solis Hospitality Consulting—15+ years of culinary R&D, commercial kitchen engineering, SOP architecture, and franchise scaling.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [settings, projects] = await Promise.all([
    getSiteSettings(),
    getPublishedProjects({ featured: true, limit: 3 }),
  ]);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-md bg-[#FFC928] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#171717]">
                About {settings.companyName}
              </span>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-[#171717] dark:text-[#F5F5F4] sm:text-5xl">
                Architecting Food Brands Built to Outlast Trends.
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                {settings.expertiseContent.description}{" "}
                {settings.expertiseContent.summary}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-6 py-3.5 text-sm font-bold text-[#171717] transition hover:bg-[#F5B900]"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#171717] bg-white px-6 py-3.5 text-sm font-bold text-[#171717] transition hover:bg-[#171717] hover:text-white dark:border-[#F5F5F4]/30 dark:bg-[#1A1A1A] dark:text-[#F5F5F4] dark:hover:border-[#FFC928] dark:hover:bg-[#FFC928] dark:hover:text-[#171717]"
                >
                  <span>View Portfolio</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/4] overflow-hidden rounded-2xl border border-[#EAEAEA] dark:border-[#2A2A2A]">
                <Image
                  src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80"
                  alt="Hospitality culinary strategy and consulting"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-[#FFC928] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {settings.statistics.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-white/90 p-6 text-center dark:bg-[#141414]/95"
              >
                <div className="font-display text-3xl font-extrabold text-[#171717] dark:text-[#FFC928] sm:text-4xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1.5 text-xs font-bold uppercase tracking-wider text-[#666666] dark:text-[#D4D4D4]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Pillars */}
      <section className="bg-white py-20 dark:bg-[#0F0F0F] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
              Our DNA
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-4xl">
              Where Culinary Craft Meets Financial Precision
            </h2>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: "Operator-First Advisory",
                text: "Every framework we write is tested inside live commercial kitchens—zero theoretical ivory-tower consulting.",
              },
              {
                icon: Layers,
                title: "Systemized Replication",
                text: "From gram-calibrated recipe cards to ergonomic CAD stations, we make quality repeatable at 100+ outlets.",
              },
              {
                icon: Target,
                title: "Margin Obsession",
                text: "We design menus, supply chains, and franchise structures to protect store-level EBITDA and accelerate investor payback.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] p-7 dark:border-[#2A2A2A] dark:bg-[#181818]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFC928] text-[#171717]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 rounded-2xl border border-[#EAEAEA] bg-[#171717] p-8 text-white dark:border-[#2A2A2A] dark:bg-[#181818] sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#FFC928]">
                  <Award className="h-4 w-4" />
                  <span>{settings.expertiseContent.yearsLabel}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
                  From Single-Store Visionaries to Multi-Country Franchise Leaders
                </h3>
                <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-neutral-300 sm:grid-cols-2">
                  {[
                    "Dedicated culinary R&D test kitchens",
                    "In-house MEP & CAD kitchen planners",
                    "Franchise legal & unit-economics specialists",
                    "Ongoing monthly operations handholding",
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFC928]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-6 py-4 text-sm font-bold text-[#171717] transition hover:bg-[#F5B900]"
                >
                  <span>Schedule a Discovery Call</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      {projects.length > 0 && (
        <section className="border-t border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                Selected Brands We&apos;ve Partnered With
              </h2>
              <Link
                href="/projects"
                className="text-sm font-bold text-[#171717] underline decoration-[#FFC928] decoration-2 underline-offset-4 dark:text-[#F5F5F4]"
              >
                Explore All →
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {projects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="rounded-xl border border-[#EAEAEA] bg-white p-5 transition hover:border-[#FFC928] dark:border-[#2A2A2A] dark:bg-[#1A1A1A]"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-[#F5B900]">
                    {p.category} • {p.location}
                  </div>
                  <div className="mt-2 font-display text-lg font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                    {p.brandName}
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-[#666666] dark:text-[#A3A3A3]">
                    {p.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCtaSection settings={settings} source="about" />
    </div>
  );
}
