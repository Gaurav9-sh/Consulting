import { Layers, Leaf, LockOpen, TrendingUp } from "lucide-react";
import { AnimatedCounter, FadeUp } from "@/components/common/MotionPrimitives";
import type { StatisticItem } from "@/types";

interface IdeologyAndStatsSectionProps {
  statistics: StatisticItem[];
}

const IDEOLOGY_PILLARS = [
  {
    title: "Scalability",
    description:
      "Every recipe, kitchen station, and vendor contract is engineered from day one so outlet #10 replicates outlet #1 effortlessly.",
    icon: TrendingUp,
  },
  {
    title: "Lean Business",
    description:
      "Trim wasted square footage, redundant SKUs, and bloated payroll ratios to keep fixed overhead light and EBITDA healthy.",
    icon: Layers,
  },
  {
    title: "Zero Dependencies",
    description:
      "Replace fragile individual chef reliance with gram-accurate recipe cards, premix architecture, and visual station SOPs.",
    icon: LockOpen,
  },
  {
    title: "Sustainability",
    description:
      "Build enduring unit economics, smart packaging, and wastage-controlled prep loops that keep outlets profitable for decades.",
    icon: Leaf,
  },
];

export function IdeologyAndStatsSection({
  statistics,
}: IdeologyAndStatsSectionProps) {
  return (
    <>
      {/* Section 7: Our Approach / Ideology */}
      <section className="bg-white py-20 dark:bg-[#0F0F0F] lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
              Our Approach &amp; Ideology
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-4xl">
              Four Non-Negotiables Behind Every Brand We Architect
            </h2>
          </FadeUp>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {IDEOLOGY_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <FadeUp key={pillar.title} delay={idx * 0.06}>
                  <div className="group flex h-full flex-col rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#FFC928] hover:bg-white dark:border-[#2A2A2A] dark:bg-[#181818] dark:hover:bg-[#1F1F1F]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFC928] text-[#171717] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 font-display text-xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                      {pillar.description}
                    </p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 8: Statistics */}
      <section className="bg-[#FFC928] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {statistics.map((stat, idx) => (
              <FadeUp key={stat.label} delay={idx * 0.06}>
                <div className="rounded-2xl border border-[#171717]/10 bg-white/85 p-6 text-center backdrop-blur-xs dark:border-white/10 dark:bg-[#141414]/95">
                  <div className="font-display text-4xl font-extrabold tracking-tight text-[#171717] dark:text-[#FFC928] sm:text-5xl">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-[#666666] dark:text-[#D4D4D4] sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
