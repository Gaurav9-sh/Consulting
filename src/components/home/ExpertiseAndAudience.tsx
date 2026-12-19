import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import { FadeUp } from "@/components/common/MotionPrimitives";
import type { SiteSettingsDTO } from "@/types";

interface ExpertiseAndAudienceProps {
  expertise: SiteSettingsDTO["expertiseContent"];
}

const WHO_WE_SERVE = [
  {
    title: "New QSR Startups",
    description:
      "Validate your concept, build lean unit economics, standardize recipes, and launch with an airtight kitchen and SOP playbook.",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80",
    href: "/services/build",
    tag: "Launch Ready",
  },
  {
    title: "Expansion of Existing F&B Brands",
    description:
      "Transition from a busy flagship outlet to a multi-city franchise powerhouse with FOFO/FOCO modeling and central supply systems.",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80",
    href: "/services/scale",
    tag: "Multi-Unit Growth",
  },
  {
    title: "Cafes, Diners and Bars",
    description:
      "Elevate guest experience, bar ergonomics, beverage margins, and off-peak day-part profitability without bloating staff counts.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    href: "/services/sustain",
    tag: "Experiential Dining",
  },
  {
    title: "International Food Brands",
    description:
      "Enter India or expand overseas with localized vendor sourcing, menu adaptation, regulatory readiness, and master franchise partnerships.",
    image:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=900&q=80",
    href: "/partners?region=international",
    tag: "Global Entry",
  },
];

export function ExpertiseAndAudience({ expertise }: ExpertiseAndAudienceProps) {
  return (
    <>
      {/* Section 3: Our Expertise */}
      <section className="bg-white py-20 dark:bg-[#0F0F0F] lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <FadeUp className="lg:col-span-6">
              <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-[#EAEAEA] dark:border-[#2A2A2A]">
                <Image
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80"
                  alt="Culinary R&D and commercial kitchen consulting team"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
                <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                  <Award className="h-4 w-4" />
                  <span>{expertise.yearsLabel}</span>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
                Our Expertise
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-[#171717] dark:text-[#F5F5F4] sm:text-4xl lg:text-[2.65rem]">
                {expertise.headline}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#666666] dark:text-[#A3A3A3] sm:text-lg">
                {expertise.description}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#666666] dark:text-[#A3A3A3] sm:text-base">
                {expertise.summary}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 rounded-xl border border-[#EAEAEA] bg-[#FAFAF7] p-5 dark:border-[#2A2A2A] dark:bg-[#181818]">
                <div>
                  <div className="font-display text-2xl font-extrabold text-[#171717] dark:text-[#FFC928]">
                    360°
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#666666] dark:text-[#A3A3A3]">
                    Concept, Culinary, Kitchen CAD &amp; Franchise Advisory
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl font-extrabold text-[#171717] dark:text-[#FFC928]">
                    Zero Guesswork
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#666666] dark:text-[#A3A3A3]">
                    Data-backed unit economics &amp; standardized SOP manuals
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#171717] underline decoration-[#FFC928] decoration-2 underline-offset-8 transition hover:text-[#F5B900] dark:text-[#F5F5F4] dark:hover:text-[#FFC928]"
                >
                  <span>Discover Our Consulting Philosophy</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Section 4: Who We Serve */}
      <section className="border-y border-[#EAEAEA] bg-[#FAFAF7] py-20 dark:border-[#262626] dark:bg-[#141414] lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B900]">
              Who We Serve
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-4xl">
              Tailored Hospitality Advisory for Every Growth Stage
            </h2>
            <p className="mt-3 text-base text-[#666666] dark:text-[#A3A3A3]">
              Whether you are launching your first cloud kitchen or taking an
              established chain across borders, our playbooks adapt to your format.
            </p>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHO_WE_SERVE.map((card, index) => (
              <FadeUp key={card.title} delay={index * 0.06}>
                <Link
                  href={card.href}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#FFC928] dark:border-[#2A2A2A] dark:bg-[#1A1A1A]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#FAFAF7] dark:bg-[#141414]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <span className="absolute left-3 top-3 rounded-md bg-[#FFC928] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#171717]">
                      {card.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                      {card.description}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#171717] group-hover:text-[#F5B900] dark:text-[#F5F5F4] dark:group-hover:text-[#FFC928]">
                      <span>Explore Solutions</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
