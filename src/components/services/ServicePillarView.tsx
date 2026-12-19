import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  MapPin,
} from "lucide-react";
import { FadeUp } from "@/components/common/MotionPrimitives";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import type { ProjectDTO, ServiceCategory, ServiceDTO } from "@/types";

interface ServicePillarViewProps {
  category: ServiceCategory;
  headline: string;
  subtitle: string;
  intro: string;
  heroImage: string;
  problems: string[];
  methodology: { step: string; title: string; description: string }[];
  benefits: string[];
  services: ServiceDTO[];
  projects: ProjectDTO[];
}

export function ServicePillarView({
  category,
  headline,
  subtitle,
  intro,
  heroImage,
  problems,
  methodology,
  benefits,
  services,
  projects,
}: ServicePillarViewProps) {
  const otherPillars = (["Build", "Scale", "Sustain"] as ServiceCategory[]).filter(
    (c) => c !== category
  );

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="border-b border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-md bg-[#FFC928] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#171717]">
                {category} Pillar
              </span>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-[#171717] dark:text-[#F5F5F4] sm:text-5xl">
                {headline}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                {subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#pillar-enquiry"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-6 py-3.5 text-sm font-bold text-[#171717] transition hover:bg-[#F5B900]"
                >
                  <span>Book a {category} Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#171717] bg-white px-6 py-3.5 text-sm font-bold text-[#171717] transition hover:bg-[#171717] hover:text-white dark:border-[#F5F5F4]/30 dark:bg-[#1A1A1A] dark:text-[#F5F5F4] dark:hover:border-[#FFC928] dark:hover:bg-[#FFC928] dark:hover:text-[#171717]"
                >
                  <span>View Case Studies</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#EAEAEA] dark:border-[#2A2A2A]">
                <Image
                  src={heroImage}
                  alt={headline}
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

      {/* 2. Service Introduction */}
      <section className="bg-white py-16 dark:bg-[#0F0F0F] lg:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <FadeUp>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
              Overview
            </span>
            <p className="mt-4 font-display text-2xl font-bold leading-relaxed text-[#171717] dark:text-[#F5F5F4] sm:text-3xl">
              {intro}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 3. What We Offer */}
      <section className="border-y border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
              What We Offer
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-4xl">
              Specialized {category} Consulting Modules
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <FadeUp key={service.slug} delay={idx * 0.04}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white transition-all hover:-translate-y-1 hover:border-[#FFC928] dark:border-[#2A2A2A] dark:bg-[#1A1A1A]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={service.coverImage}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                      {service.shortDescription}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#171717] group-hover:text-[#F5B900] dark:text-[#F5F5F4] dark:group-hover:text-[#FFC928]">
                      <span>Explore Service</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 4 & 6. Problems Solved + Benefits */}
      <section className="bg-white py-16 dark:bg-[#0F0F0F] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] p-8 dark:border-[#2A2A2A] dark:bg-[#181818]">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#666666] dark:text-[#A3A3A3]">
                Challenges We Eliminate
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                Business Problems We Solve
              </h2>
              <ul className="mt-6 space-y-4">
                {problems.map((problem) => (
                  <li key={problem} className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B900]" />
                    <span className="text-sm leading-relaxed text-[#171717] dark:text-[#D4D4D4]">
                      {problem}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#FFC928] bg-[#FFF7D9]/55 p-8 dark:bg-[#FFC928]/10">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#171717] dark:text-[#FFC928]">
                Measurable Outcomes
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                Key Benefits for Your Brand
              </h2>
              <ul className="mt-6 space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#171717] dark:text-[#FFC928]" />
                    <span className="text-sm font-semibold leading-relaxed text-[#171717] dark:text-[#F5F5F4]">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Methodology */}
      <section className="border-y border-[#EAEAEA] bg-[#171717] py-16 text-white dark:border-[#262626] dark:bg-[#0A0A0A] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFC928]">
              Our Methodology
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
              How We Deliver {category} Engagements
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {methodology.map((step) => (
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
        <section className="bg-white py-16 dark:bg-[#0F0F0F] lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
                  Proof in Practice
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                  Relevant Case Studies
                </h2>
              </div>
              <Link
                href="/projects"
                className="text-sm font-bold text-[#171717] underline decoration-[#FFC928] decoration-2 underline-offset-4 dark:text-[#F5F5F4]"
              >
                All Projects →
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {projects.slice(0, 3).map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] transition hover:border-[#FFC928] dark:border-[#2A2A2A] dark:bg-[#181818]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.coverImage}
                      alt={project.brandName}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-1.5 text-xs text-[#666666] dark:text-[#A3A3A3]">
                      <MapPin className="h-3.5 w-3.5 text-[#F5B900]" />
                      <span>{project.location}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                      {project.brandName}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[#666666] dark:text-[#A3A3A3]">
                      {project.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Related Pillars */}
      <section className="border-t border-[#EAEAEA] bg-[#FAFAF7] py-14 dark:border-[#262626] dark:bg-[#141414]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-sm font-bold text-[#171717] dark:text-[#F5F5F4]">
              <Sparkles className="h-4 w-4 text-[#F5B900]" />
              <span>Explore Other Consulting Pillars</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {otherPillars.map((p) => (
                <Link
                  key={p}
                  href={`/services/${p.toLowerCase()}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#EAEAEA] bg-white px-5 py-2.5 text-sm font-bold text-[#171717] transition hover:border-[#FFC928] hover:bg-[#FFF7D9] dark:border-[#2A2A2A] dark:bg-[#1A1A1A] dark:text-[#F5F5F4] dark:hover:border-[#FFC928] dark:hover:bg-[#FFC928]/15"
                >
                  <span>{p} Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. CTA Enquiry Form */}
      <section id="pillar-enquiry" className="bg-white py-16 dark:bg-[#0F0F0F] lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#EAEAEA] bg-[#FAFAF7] p-6 dark:border-[#2A2A2A] dark:bg-[#161616] sm:p-10">
            <div className="text-center">
              <span className="inline-block rounded-md bg-[#FFC928] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#171717]">
                Let&apos;s Get Started
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                Discuss Your {category} Roadmap With Us
              </h2>
              <p className="mt-2 text-sm text-[#666666] dark:text-[#A3A3A3]">
                Share your goals and our hospitality specialists will connect within 24 hours.
              </p>
            </div>
            <div className="mt-8 rounded-2xl border border-[#EAEAEA] bg-white p-6 dark:border-[#2A2A2A] dark:bg-[#1C1C1C] sm:p-8">
              <EnquiryForm source={`services/${category.toLowerCase()}`} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
