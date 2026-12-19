import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getSiteSettings } from "@/lib/data-service";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with Solis Hospitality Consulting for restaurant setup, menu engineering, kitchen planning, or franchise expansion enquiries.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <div>
      <section className="border-b border-[#EAEAEA] bg-[#FAFAF7] py-16 dark:border-[#262626] dark:bg-[#141414] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-md bg-[#FFC928] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#171717]">
              Get in Touch
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-[#171717] dark:text-[#F5F5F4] sm:text-5xl">
              Let&apos;s Architect Your Next Food &amp; Beverage Milestone
            </h1>
            <p className="mt-4 text-lg text-[#666666] dark:text-[#A3A3A3]">
              Whether you are launching your first QSR outlet or expanding a
              50-store brand internationally, start a confidential conversation
              with our advisory team.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-[#0F0F0F] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Contact Info */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAF7] p-7 dark:border-[#2A2A2A] dark:bg-[#181818]">
                <h2 className="font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                  Direct Channels
                </h2>
                <p className="mt-2 text-sm text-[#666666] dark:text-[#A3A3A3]">
                  Reach our consulting desk Monday to Saturday, 10:00 AM – 7:00
                  PM IST.
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFC928] text-[#171717]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#666666] dark:text-[#A3A3A3]">
                        Headquarters
                      </div>
                      <p className="mt-1 text-sm font-semibold text-[#171717] dark:text-[#F5F5F4]">
                        {settings.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFC928] text-[#171717]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#666666] dark:text-[#A3A3A3]">
                        Phone
                      </div>
                      <a
                        href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                        className="mt-1 block text-sm font-semibold text-[#171717] hover:text-[#F5B900] dark:text-[#F5F5F4] dark:hover:text-[#FFC928]"
                      >
                        {settings.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFC928] text-[#171717]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#666666] dark:text-[#A3A3A3]">
                        Email
                      </div>
                      <a
                        href={`mailto:${settings.email}`}
                        className="mt-1 block text-sm font-semibold text-[#171717] hover:text-[#F5B900] dark:text-[#F5F5F4] dark:hover:text-[#FFC928]"
                      >
                        {settings.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFC928] text-[#171717]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#666666] dark:text-[#A3A3A3]">
                        Response SLA
                      </div>
                      <p className="mt-1 text-sm font-semibold text-[#171717] dark:text-[#F5F5F4]">
                        Within 24 business hours
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#FFC928] bg-[#FFF7D9]/60 p-7 dark:bg-[#FFC928]/10">
                <h3 className="font-display text-lg font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                  What Happens After You Enquire?
                </h3>
                <ol className="mt-4 space-y-2.5 text-sm text-[#171717] dark:text-[#E5E5E5]">
                  <li>1. A senior F&amp;B advisor reviews your brief and city.</li>
                  <li>2. We schedule a 30-minute discovery &amp; feasibility call.</li>
                  <li>3. You receive a tailored scope, timeline, and investment proposal.</li>
                </ol>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#EAEAEA] bg-white p-6 shadow-xs dark:border-[#2A2A2A] dark:bg-[#1A1A1A] sm:p-10">
                <h2 className="font-display text-2xl font-extrabold text-[#171717] dark:text-[#F5F5F4]">
                  Project Consultation Form
                </h2>
                <p className="mb-6 mt-1.5 text-sm text-[#666666] dark:text-[#A3A3A3]">
                  Fields marked with * are required.
                </p>
                <EnquiryForm source="contact-page" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
