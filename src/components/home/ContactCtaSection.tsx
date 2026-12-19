import { CheckCircle2, Mail, Phone } from "lucide-react";
import { FadeUp } from "@/components/common/MotionPrimitives";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import type { SiteSettingsDTO } from "@/types";

interface ContactCtaSectionProps {
  settings: SiteSettingsDTO;
  source?: string;
}

export function ContactCtaSection({
  settings,
  source = "homepage",
}: ContactCtaSectionProps) {
  return (
    <section id="enquiry" className="bg-white py-20 dark:bg-[#0F0F0F] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 rounded-3xl border border-[#EAEAEA] bg-[#FAFAF7] p-6 dark:border-[#2A2A2A] dark:bg-[#161616] sm:p-10 lg:grid-cols-12 lg:p-14">
          <FadeUp className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="inline-block rounded-md bg-[#FFC928] px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#171717]">
                Start Your Project
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-[#171717] dark:text-[#F5F5F4] sm:text-4xl">
                Ready to Build Your Next Successful Food Brand?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                Share your vision, city, and expansion ambitions. Our senior F&amp;B
                consultants will prepare a tailored discovery call and roadmap.
              </p>

              <ul className="mt-8 space-y-3 text-sm font-semibold text-[#171717] dark:text-[#F5F5F4]">
                {[
                  "Confidential concept & unit-economics review",
                  "Clear scope across Build, Scale, or Sustain",
                  "Response within 24 business hours",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5B900]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 space-y-3 border-t border-[#EAEAEA] pt-6 text-sm text-[#171717] dark:border-[#2A2A2A] dark:text-[#F5F5F4]">
              <div className="flex items-center gap-3 font-semibold">
                <Phone className="h-4 w-4 text-[#F5B900]" />
                <a href={`tel:${settings.phone.replace(/\s+/g, "")}`}>
                  {settings.phone}
                </a>
              </div>
              <div className="flex items-center gap-3 font-semibold">
                <Mail className="h-4 w-4 text-[#F5B900]" />
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#EAEAEA] bg-white p-6 dark:border-[#2A2A2A] dark:bg-[#1C1C1C] sm:p-8">
              <EnquiryForm source={source} />
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
