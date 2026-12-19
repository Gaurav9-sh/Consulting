import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FadeUp } from "@/components/common/MotionPrimitives";
import type { ServiceCategory, ServiceDTO } from "@/types";

interface ServicesPillarsSectionProps {
  services: ServiceDTO[];
}

const PILLARS: {
  category: ServiceCategory;
  headline: string;
  description: string;
  href: string;
  image: string;
  accentBg: string;
  badge: string;
}[] = [
  {
    category: "Build",
    headline: "BUILD",
    description: "Start a new food and beverage business from scratch.",
    href: "/services/build",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80",
    accentBg: "bg-[#FFFFFF] dark:bg-[#181818]",
    badge: "01 / Foundation & Launch",
  },
  {
    category: "Scale",
    headline: "SCALE",
    description: "Grow restaurant chains and expand into new markets.",
    href: "/services/scale",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80",
    accentBg: "bg-[#FFF7D9] dark:bg-[#FFC928]/10",
    badge: "02 / Growth & Franchising",
  },
  {
    category: "Sustain",
    headline: "SUSTAIN",
    description: "Maintain operational excellence and long-term profitability.",
    href: "/services/sustain",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
    accentBg: "bg-[#FFFFFF] dark:bg-[#181818]",
    badge: "03 / Turnaround & Retention",
  },
];

export function ServicesPillarsSection({
  services,
}: ServicesPillarsSectionProps) {
  return (
    <section className="bg-white py-20 dark:bg-[#0F0F0F] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
              Our Services
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-4xl lg:text-5xl">
              Build, Scale &amp; Sustain Your Food Enterprise
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg border border-[#171717] px-5 py-3 text-sm font-bold text-[#171717] transition-colors hover:bg-[#171717] hover:text-white dark:border-[#F5F5F4]/30 dark:text-[#F5F5F4] dark:hover:border-[#FFC928] dark:hover:bg-[#FFC928] dark:hover:text-[#171717]"
          >
            <span>Explore Full Service Directory</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeUp>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PILLARS.map((pillar, idx) => {
            const pillarServices = services.filter(
              (s) => s.category === pillar.category
            );
            return (
              <FadeUp key={pillar.category} delay={idx * 0.08}>
                <div
                  className={`flex h-full flex-col overflow-hidden rounded-2xl border border-[#EAEAEA] dark:border-[#2A2A2A] ${pillar.accentBg} transition-all duration-300 hover:border-[#FFC928]`}
                >
                  {/* Visual header */}
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={pillar.image}
                      alt={pillar.headline}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6">
                      <span className="inline-block rounded bg-[#FFC928] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#171717]">
                        {pillar.badge}
                      </span>
                      <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white">
                        {pillar.headline}
                      </h3>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-base font-semibold text-[#171717] dark:text-[#F5F5F4]">
                      {pillar.description}
                    </p>

                    <ul className="mt-6 flex-1 space-y-2.5 border-t border-[#EAEAEA] pt-5 dark:border-[#2A2A2A]">
                      {pillarServices.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={`/services/${service.slug}`}
                            className="group flex items-center gap-2.5 text-sm font-medium text-[#666666] transition-colors hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4]"
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFC928]/30 text-[#171717] transition-colors group-hover:bg-[#FFC928] dark:text-[#FFC928] dark:group-hover:text-[#171717]">
                              <Check className="h-3 w-3" />
                            </span>
                            <span className="group-hover:underline decoration-[#FFC928] underline-offset-4">
                              {service.title}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <Link
                        href={pillar.href}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFC928] px-5 py-3.5 text-sm font-bold text-[#171717] transition-colors hover:bg-[#F5B900]"
                      >
                        <span>View More</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
