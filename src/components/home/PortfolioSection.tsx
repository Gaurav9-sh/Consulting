"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { FadeUp } from "@/components/common/MotionPrimitives";
import type { ProjectDTO } from "@/types";

interface PortfolioSectionProps {
  projects: ProjectDTO[];
}

export function PortfolioSection({ projects }: PortfolioSectionProps) {
  const [viewMode, setViewMode] = useState<"grid" | "carousel">("grid");
  const [carouselIndex, setCarouselIndex] = useState(0);

  if (projects.length === 0) return null;

  const visibleProjects =
    viewMode === "grid"
      ? projects.slice(0, 6)
      : projects.slice(carouselIndex, carouselIndex + 3);

  const maxIndex = Math.max(0, projects.length - 3);

  return (
    <section className="border-y border-[#EAEAEA] bg-[#FAFAF7] py-20 dark:border-[#262626] dark:bg-[#141414] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
              Achievements &amp; Success Stories
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-4xl lg:text-5xl">
              Building and Scaling Successful Food Brands.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-lg border border-[#EAEAEA] bg-white p-1 dark:border-[#2A2A2A] dark:bg-[#1A1A1A]">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition ${
                  viewMode === "grid"
                    ? "bg-[#FFC928] text-[#171717]"
                    : "text-[#666666] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4]"
                }`}
              >
                Grid View
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode("carousel");
                  setCarouselIndex(0);
                }}
                className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition ${
                  viewMode === "carousel"
                    ? "bg-[#FFC928] text-[#171717]"
                    : "text-[#666666] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4]"
                }`}
              >
                Carousel
              </button>
            </div>

            {viewMode === "carousel" && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous projects"
                  onClick={() =>
                    setCarouselIndex((i) => Math.max(0, i - 1))
                  }
                  disabled={carouselIndex === 0}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#EAEAEA] bg-white text-[#171717] transition hover:border-[#FFC928] disabled:opacity-40 dark:border-[#2A2A2A] dark:bg-[#1A1A1A] dark:text-[#F5F5F4]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next projects"
                  onClick={() =>
                    setCarouselIndex((i) => Math.min(maxIndex, i + 1))
                  }
                  disabled={carouselIndex >= maxIndex}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#EAEAEA] bg-white text-[#171717] transition hover:border-[#FFC928] disabled:opacity-40 dark:border-[#2A2A2A] dark:bg-[#1A1A1A] dark:text-[#F5F5F4]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#171717] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#FFC928] hover:text-[#171717] dark:bg-[#FFC928] dark:text-[#171717] dark:hover:bg-[#F5B900]"
            >
              <span>All {projects.length} Case Studies</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <FadeUp key={project.slug} delay={idx * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#FFC928] dark:border-[#2A2A2A] dark:bg-[#1A1A1A]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#FAFAF7] dark:bg-[#141414]"
                >
                  <Image
                    src={project.coverImage}
                    alt={project.brandName}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-md bg-[#FFC928] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#171717]">
                    {project.category}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#666666] dark:text-[#A3A3A3]">
                    <MapPin className="h-3.5 w-3.5 text-[#F5B900]" />
                    <span>{project.location}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                    {project.brandName}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                    {project.description}
                  </p>

                  {project.results && project.results.length > 0 && (
                    <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-[#FAFAF7] p-3 dark:bg-[#141414]">
                      {project.results.slice(0, 2).map((res) => (
                        <div key={res.label}>
                          <div className="font-display text-lg font-extrabold text-[#171717] dark:text-[#FFC928]">
                            {res.metric}
                          </div>
                          <div className="text-[11px] text-[#666666] dark:text-[#A3A3A3]">
                            {res.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 pt-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#171717] transition group-hover:text-[#F5B900] dark:text-[#F5F5F4] dark:group-hover:text-[#FFC928]"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>

        {/* Quick Brand Pill Strip for all 12 brands */}
        <div className="mt-12 rounded-2xl border border-[#EAEAEA] bg-white p-6 dark:border-[#2A2A2A] dark:bg-[#1A1A1A]">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#666666] dark:text-[#A3A3A3]">
            Featured Portfolio Roster
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {projects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="rounded-lg border border-[#EAEAEA] bg-[#FAFAF7] px-3.5 py-2 text-xs font-bold text-[#171717] transition hover:border-[#FFC928] hover:bg-[#FFF7D9] dark:border-[#2A2A2A] dark:bg-[#141414] dark:text-[#F5F5F4] dark:hover:border-[#FFC928] dark:hover:bg-[#FFC928]/15 dark:hover:text-[#FFC928]"
              >
                {p.brandName}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
