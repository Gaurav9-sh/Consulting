import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import {
  getPublishedProjects,
  getPublishedServices,
  getServiceBySlug,
} from "@/lib/data-service";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.seo?.metaTitle || `${service.title} | ${service.category} Consulting`,
    description: service.seo?.metaDescription || service.shortDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.seo?.metaTitle || service.title,
      description: service.seo?.metaDescription || service.shortDescription,
      images: service.coverImage ? [{ url: service.coverImage }] : undefined,
    },
  };
}

export default async function IndividualServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const [allServices, projects] = await Promise.all([
    getPublishedServices(),
    getPublishedProjects({ limit: 3 }),
  ]);

  const relatedServices = allServices
    .filter((s) => s.slug !== service.slug && s.category === service.category)
    .slice(0, 3);

  const defaultProblems =
    service.problemsSolved.length > 0
      ? service.problemsSolved
      : [
          "Lack of standardized operational playbooks leading to inconsistent outcomes",
          "Margin erosion from unoptimized workflows and unmeasured costs",
          "Heavy dependency on key individuals instead of repeatable systems",
        ];

  const defaultMethodology =
    service.methodology.length > 0
      ? service.methodology
      : [
          {
            step: "01",
            title: "Diagnostic & Discovery",
            description:
              "Audit your concept, target economics, and operational footprint.",
          },
          {
            step: "02",
            title: "System Architecture",
            description:
              "Design custom documentation, financial models, and station workflows.",
          },
          {
            step: "03",
            title: "Implementation & Handover",
            description:
              "Train teams and verify execution under live operational pressure.",
          },
        ];

  const defaultBenefits =
    service.benefits.length > 0
      ? service.benefits
      : [
          "Predictable unit economics and faster capital payback",
          "Consistent guest satisfaction across shifts and outlets",
          "Turnkey documentation built for scale",
        ];

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="border-b border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={`/services/${service.category.toLowerCase()}`}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#666666] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to {service.category} Services</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-md bg-[#FFC928] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#171717]">
                {service.category} Service
              </span>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-[#171717] dark:text-[#F5F5F4] sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                {service.shortDescription}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#service-enquiry"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-6 py-3.5 text-sm font-bold text-[#171717] transition hover:bg-[#F5B900]"
                >
                  <span>Request Proposal</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#171717] bg-white px-6 py-3.5 text-sm font-bold text-[#171717] transition hover:bg-[#171717] hover:text-white dark:border-[#F5F5F4]/30 dark:bg-[#1A1A1A] dark:text-[#F5F5F4] dark:hover:border-[#FFC928] dark:hover:bg-[#FFC928] dark:hover:text-[#171717]"
                >
                  <span>See Brand Outcomes</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#EAEAEA] dark:border-[#2A2A2A]">
                <Image
                  src={service.coverImage}
                  alt={service.title}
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

      {/* 2. Service Introduction + 3. What We Offer */}
      <section className="bg-white py-16 dark:bg-[#0F0F0F] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
                Service Introduction
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                Strategic Execution for Modern F&amp;B Operators
              </h2>
              <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                {service.fullDescription}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] p-8 dark:border-[#2A2A2A] dark:bg-[#181818]">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
                  Deliverables
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                  What We Offer
                </h3>
                <ul className="mt-6 space-y-3.5">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFC928] text-[#171717]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm font-medium text-[#171717] dark:text-[#F5F5F4]">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Business Problems We Solve + 6. Benefits */}
      <section className="border-y border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#EAEAEA] bg-white p-8 dark:border-[#2A2A2A] dark:bg-[#1A1A1A]">
              <h2 className="font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                Business Problems We Solve
              </h2>
              <ul className="mt-6 space-y-4">
                {defaultProblems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B900]" />
                    <span className="text-sm leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#FFC928] bg-[#FFF7D9]/60 p-8 dark:bg-[#FFC928]/10">
              <h2 className="font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                Tangible Business Benefits
              </h2>
              <ul className="mt-6 space-y-4">
                {defaultBenefits.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#171717] dark:text-[#FFC928]" />
                    <span className="text-sm font-semibold leading-relaxed text-[#171717] dark:text-[#F5F5F4]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Methodology */}
      <section className="bg-[#171717] py-16 text-white dark:bg-[#0A0A0A] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFC928]">
            Our Methodology
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold">
            Step-by-Step Engagement Process
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {defaultMethodology.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-white/10 bg-white/5 p-7"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFC928] font-display text-sm font-extrabold text-[#171717]">
                  {step.step}
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Relevant Case Studies */}
      {projects.length > 0 && (
        <section className="bg-white py-16 dark:bg-[#0F0F0F] lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
              Relevant Case Studies
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {projects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] transition hover:border-[#FFC928] dark:border-[#2A2A2A] dark:bg-[#181818]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={p.coverImage}
                      alt={p.brandName}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-1.5 text-xs text-[#666666] dark:text-[#A3A3A3]">
                      <MapPin className="h-3.5 w-3.5 text-[#F5B900]" />
                      <span>{p.location}</span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                      {p.brandName}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-[#666666] dark:text-[#A3A3A3]">
                      {p.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Related Services */}
      {relatedServices.length > 0 && (
        <section className="border-t border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
              Related {service.category} Services
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group rounded-xl border border-[#EAEAEA] bg-white p-6 transition hover:border-[#FFC928] dark:border-[#2A2A2A] dark:bg-[#1A1A1A]"
                >
                  <h3 className="font-display text-lg font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-[#666666] dark:text-[#A3A3A3]">
                    {rel.shortDescription}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#171717] group-hover:text-[#F5B900] dark:text-[#F5F5F4] dark:group-hover:text-[#FFC928]">
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. CTA Enquiry Form */}
      <section id="service-enquiry" className="bg-white py-16 dark:bg-[#0F0F0F] lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#EAEAEA] bg-[#FAFAF7] p-6 dark:border-[#2A2A2A] dark:bg-[#161616] sm:p-10">
            <div className="text-center">
              <span className="inline-block rounded-md bg-[#FFC928] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#171717]">
                Enquire About {service.title}
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                Get a Custom Scope &amp; Timeline
              </h2>
            </div>
            <div className="mt-8 rounded-2xl border border-[#EAEAEA] bg-white p-6 dark:border-[#2A2A2A] dark:bg-[#1C1C1C] sm:p-8">
              <EnquiryForm source={`services/${service.slug}`} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
