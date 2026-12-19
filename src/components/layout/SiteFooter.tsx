import Link from "next/link";
import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
  Facebook,
} from "lucide-react";
import { LogoMark } from "@/components/common/LogoMark";
import type { SiteSettingsDTO } from "@/types";

interface SiteFooterProps {
  settings: SiteSettingsDTO;
}

export function SiteFooter({ settings }: SiteFooterProps) {
  return (
    <footer className="border-t border-[#EAEAEA] bg-[#171717] text-white dark:border-[#262626] dark:bg-[#0A0A0A]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <LogoMark
              companyName={settings.companyName}
              logo={settings.logo}
              darkText={false}
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-300">
              {settings.footerContent.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {settings.socialLinks.linkedin && (
                <a
                  href={settings.socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-neutral-300 transition-colors hover:border-[#FFC928] hover:bg-[#FFC928] hover:text-[#171717]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              {settings.socialLinks.instagram && (
                <a
                  href={settings.socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-neutral-300 transition-colors hover:border-[#FFC928] hover:bg-[#FFC928] hover:text-[#171717]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {settings.socialLinks.youtube && (
                <a
                  href={settings.socialLinks.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-neutral-300 transition-colors hover:border-[#FFC928] hover:bg-[#FFC928] hover:text-[#171717]"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              )}
              {settings.socialLinks.facebook && (
                <a
                  href={settings.socialLinks.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-neutral-300 transition-colors hover:border-[#FFC928] hover:bg-[#FFC928] hover:text-[#171717]"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#FFC928]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link href="/" className="hover:text-[#FFC928] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#FFC928] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#FFC928] transition-colors">
                  Projects &amp; Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/knowledge-base"
                  className="hover:text-[#FFC928] transition-colors"
                >
                  Knowledge Base
                </Link>
              </li>
              <li>
                <Link href="/partners" className="hover:text-[#FFC928] transition-colors">
                  Partner Brands
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FFC928] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#FFC928]">
              Consulting Pillars
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link
                  href="/services/build"
                  className="hover:text-[#FFC928] transition-colors"
                >
                  Build — Launch New F&amp;B Brands
                </Link>
              </li>
              <li>
                <Link
                  href="/services/scale"
                  className="hover:text-[#FFC928] transition-colors"
                >
                  Scale — Franchise &amp; Expansion
                </Link>
              </li>
              <li>
                <Link
                  href="/services/sustain"
                  className="hover:text-[#FFC928] transition-colors"
                >
                  Sustain — Operational Excellence
                </Link>
              </li>
              <li>
                <Link
                  href="/services/menu-engineering"
                  className="hover:text-[#FFC928] transition-colors"
                >
                  Menu Engineering
                </Link>
              </li>
              <li>
                <Link
                  href="/services/kitchen-planning"
                  className="hover:text-[#FFC928] transition-colors"
                >
                  Kitchen Planning &amp; CAD
                </Link>
              </li>
              <li>
                <Link
                  href="/services/franchise-modeling"
                  className="hover:text-[#FFC928] transition-colors"
                >
                  Franchise Modeling
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#FFC928]">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC928]" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FFC928]" />
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#FFC928] transition-colors"
                >
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#FFC928]" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-[#FFC928] transition-colors"
                >
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-neutral-400 sm:flex-row sm:items-center">
          <p>{settings.footerContent.copyrightText}</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-[#FFC928] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-[#FFC928] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
