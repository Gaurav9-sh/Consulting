import Image from "next/image";
import {
  BadgeCheck,
  Cog,
  Compass,
  DollarSign,
  Globe2,
  Sparkles,
} from "lucide-react";
import { FadeUp } from "@/components/common/MotionPrimitives";

const WHY_US_ITEMS = [
  {
    title: "Brand Authenticity",
    description:
      "We preserve your culinary soul while structuring commercial discipline—never forcing cookie-cutter concepts.",
    icon: Sparkles,
  },
  {
    title: "Process Automation",
    description:
      "Smart kitchen equipment, POS/KDS orchestration, and inventory par-level triggers cut manual errors.",
    icon: Cog,
  },
  {
    title: "Niche Value and Audience",
    description:
      "Sharp category positioning ensures your brand owns a defensible space in both dine-in and aggregator feeds.",
    icon: Compass,
  },
  {
    title: "Easy Operations",
    description:
      "Illustrated station playbooks and lean crew workflows make shifts smoother even with entry-level staff.",
    icon: BadgeCheck,
  },
  {
    title: "High Margin Strategy",
    description:
      "Ingredient cross-utilization and combo engineering protect 18%–24% target store-level EBITDA.",
    icon: DollarSign,
  },
  {
    title: "Smarter Expansion Strategy",
    description:
      "Cluster-led city sequencing and vetted FOFO/FOCO models turn successful flagships into scalable chains.",
    icon: Globe2,
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="bg-white py-20 dark:bg-[#0F0F0F] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <FadeUp className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
              Why Choose Us
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-[#171717] dark:text-[#F5F5F4] sm:text-4xl">
              Consulting Built by Operators Who Know the Kitchen Heat
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
              Generic business consultants hand over slide decks. We stay on the
              kitchen floor—calibrating ovens, testing margins, training crews,
              and auditing live shifts until your systems hold under rush-hour
              pressure.
            </p>

            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl border border-[#EAEAEA] dark:border-[#2A2A2A]">
              <Image
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1000&q=80"
                alt="Hospitality culinary training and kitchen operations"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_US_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <FadeUp key={item.title} delay={idx * 0.05}>
                  <div className="flex h-full flex-col rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] p-6 transition-all hover:border-[#FFC928] hover:bg-white dark:border-[#2A2A2A] dark:bg-[#181818] dark:hover:bg-[#1F1F1F]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#FFC928]/60 bg-[#FFF7D9] text-[#171717] dark:bg-[#FFC928]/15 dark:text-[#FFC928]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                      {item.description}
                    </p>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
