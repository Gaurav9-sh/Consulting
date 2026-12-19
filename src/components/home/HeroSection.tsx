"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { SiteSettingsDTO } from "@/types";

interface HeroSectionProps {
  hero: SiteSettingsDTO["heroContent"];
  clientCountLabel: string;
}

export function HeroSection({ hero, clientCountLabel }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#EAEAEA] bg-white dark:border-[#262626] dark:bg-[#0F0F0F]">
      {/* Subtle geometric background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-1/3 bg-[#FFF7D9]/45 dark:bg-[#FFC928]/5 lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-md border border-[#FFC928] bg-[#FFF7D9] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#171717] dark:bg-[#FFC928]/15 dark:text-[#FFC928]">
              <span className="h-2 w-2 rounded-full bg-[#F5B900]" />
              <span>{hero.badge}</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#171717] dark:text-[#F5F5F4] sm:text-5xl lg:text-[3.75rem]">
              {hero.headline}{" "}
              <span className="relative inline-block">
                <span className="relative z-10">{hero.highlightedText}</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-0 right-0 z-0 h-3.5 bg-[#FFC928]/80 dark:bg-[#FFC928]/35"
                />
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#666666] dark:text-[#A3A3A3] sm:text-lg">
              {hero.subheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#FFC928] px-7 py-4 text-sm font-bold text-[#171717] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5B900] active:scale-[0.98]"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#171717] bg-white px-7 py-4 text-sm font-bold text-[#171717] transition-all duration-200 hover:bg-[#171717] hover:text-white active:scale-[0.98] dark:border-[#F5F5F4]/30 dark:bg-[#181818] dark:text-[#F5F5F4] dark:hover:border-[#FFC928] dark:hover:bg-[#FFC928] dark:hover:text-[#171717]"
              >
                <span>{hero.secondaryCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#EAEAEA] pt-8 dark:border-[#262626] sm:grid-cols-3">
              {[
                "End-to-End Turnkey Setup",
                "Chef-Independent SOPs",
                "Franchise & Global Rollouts",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5B900]" />
                  <span className="text-xs font-bold tracking-wide text-[#171717] dark:text-[#F5F5F4]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] dark:border-[#2A2A2A] dark:bg-[#181818]">
                <Image
                  src={hero.heroImage}
                  alt="Modern hospitality restaurant interior and culinary operations"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

                {/* Floating Stat Card */}
                <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-white/95 p-5 backdrop-blur-md dark:border-[#2A2A2A] dark:bg-[#141414]/95">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#666666] dark:text-[#A3A3A3]">
                        Trusted Hospitality Track Record
                      </p>
                      <p className="mt-1 font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                        {clientCountLabel}
                      </p>
                    </div>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FFC928] text-[#171717]">
                      <ArrowUpRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Accent corner block */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 -z-10 h-28 w-28 rounded-2xl bg-[#FFC928]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
