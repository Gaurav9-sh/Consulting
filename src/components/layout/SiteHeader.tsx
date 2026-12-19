"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Hammer,
  MapPin,
  Menu,
  ShieldCheck,
  TrendingUp,
  X,
} from "lucide-react";
import { LogoMark } from "@/components/common/LogoMark";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  companyName: string;
  logo?: string;
}

const consultingItems = [
  {
    label: "Build",
    href: "/services/build",
    description: "Start a new food & beverage brand from scratch.",
    icon: Hammer,
  },
  {
    label: "Scale",
    href: "/services/scale",
    description: "Grow restaurant chains and franchise networks.",
    icon: TrendingUp,
  },
  {
    label: "Sustain",
    href: "/services/sustain",
    description: "Maintain operational excellence and profitability.",
    icon: ShieldCheck,
  },
];

const partnerItems = [
  {
    label: "India Expansion",
    href: "/partners?region=india",
    description: "Pan-India territory rollout & FOFO/FOCO franchise models.",
    icon: MapPin,
  },
  {
    label: "International Expansion",
    href: "/partners?region=international",
    description: "Global market entry across UAE, UK, North America & APAC.",
    icon: Globe,
  },
];

export function SiteHeader({ companyName, logo }: SiteHeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<"consulting" | "partners" | null>(
    null
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-[#EAEAEA] bg-white/95 backdrop-blur-md shadow-[0_6px_24px_-16px_rgba(0,0,0,0.12)] dark:border-[#262626] dark:bg-[#0F0F0F]/95"
          : "border-b border-[#EAEAEA]/80 bg-white dark:border-[#262626] dark:bg-[#0F0F0F]"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 focus:outline-none">
          <LogoMark companyName={companyName} logo={logo} />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {/* F&B Consulting Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("consulting")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === "consulting" ? null : "consulting")
              }
              aria-expanded={openMenu === "consulting"}
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors",
                isActive("/services")
                  ? "bg-[#FFF7D9] text-[#171717] dark:bg-[#FFC928]/20 dark:text-[#FFC928]"
                  : "text-[#171717] hover:bg-[#FAFAF7] dark:text-[#F5F5F4] dark:hover:bg-[#1A1A1A]"
              )}
            >
              <span>F&amp;B Consulting</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-[#666666] dark:text-[#A3A3A3] transition-transform duration-200",
                  openMenu === "consulting" && "rotate-180"
                )}
              />
            </button>

            <AnimatePresence>
              {openMenu === "consulting" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full w-80 pt-2"
                >
                  <div className="rounded-xl border border-[#EAEAEA] bg-white p-2 shadow-xl dark:border-[#2A2A2A] dark:bg-[#181818]">
                    {consultingItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className={cn(
                            "flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-[#FFF7D9]/70 dark:hover:bg-[#242424]",
                            isActive(item.href) &&
                              "bg-[#FFF7D9] dark:bg-[#FFC928]/15"
                          )}
                        >
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFC928] text-[#171717]">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-[#171717] dark:text-[#F5F5F4]">
                              {item.label}
                            </div>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                    <div className="mt-1 border-t border-[#EAEAEA] pt-1 dark:border-[#2A2A2A]">
                      <Link
                        href="/services"
                        onClick={() => setOpenMenu(null)}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-bold text-[#171717] hover:bg-[#FAFAF7] dark:text-[#F5F5F4] dark:hover:bg-[#242424]"
                      >
                        <span>View All 20 Consulting Services</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/about"
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors",
              isActive("/about")
                ? "bg-[#FFF7D9] text-[#171717] dark:bg-[#FFC928]/20 dark:text-[#FFC928]"
                : "text-[#171717] hover:bg-[#FAFAF7] dark:text-[#F5F5F4] dark:hover:bg-[#1A1A1A]"
            )}
          >
            About Us
          </Link>

          <Link
            href="/projects"
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors",
              isActive("/projects")
                ? "bg-[#FFF7D9] text-[#171717] dark:bg-[#FFC928]/20 dark:text-[#FFC928]"
                : "text-[#171717] hover:bg-[#FAFAF7] dark:text-[#F5F5F4] dark:hover:bg-[#1A1A1A]"
            )}
          >
            Projects
          </Link>

          <Link
            href="/knowledge-base"
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors",
              isActive("/knowledge-base")
                ? "bg-[#FFF7D9] text-[#171717] dark:bg-[#FFC928]/20 dark:text-[#FFC928]"
                : "text-[#171717] hover:bg-[#FAFAF7] dark:text-[#F5F5F4] dark:hover:bg-[#1A1A1A]"
            )}
          >
            Knowledge Base
          </Link>

          {/* Our Partners Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("partners")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === "partners" ? null : "partners")
              }
              aria-expanded={openMenu === "partners"}
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors",
                isActive("/partners")
                  ? "bg-[#FFF7D9] text-[#171717] dark:bg-[#FFC928]/20 dark:text-[#FFC928]"
                  : "text-[#171717] hover:bg-[#FAFAF7] dark:text-[#F5F5F4] dark:hover:bg-[#1A1A1A]"
              )}
            >
              <span>Our Partners</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-[#666666] dark:text-[#A3A3A3] transition-transform duration-200",
                  openMenu === "partners" && "rotate-180"
                )}
              />
            </button>

            <AnimatePresence>
              {openMenu === "partners" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full w-80 pt-2"
                >
                  <div className="rounded-xl border border-[#EAEAEA] bg-white p-2 shadow-xl dark:border-[#2A2A2A] dark:bg-[#181818]">
                    {partnerItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-[#FFF7D9]/70 dark:hover:bg-[#242424]"
                        >
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFC928] text-[#171717]">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-[#171717] dark:text-[#F5F5F4]">
                              {item.label}
                            </div>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#666666] dark:text-[#A3A3A3]">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/contact"
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors",
              isActive("/contact")
                ? "bg-[#FFF7D9] text-[#171717] dark:bg-[#FFC928]/20 dark:text-[#FFC928]"
                : "text-[#171717] hover:bg-[#FAFAF7] dark:text-[#F5F5F4] dark:hover:bg-[#1A1A1A]"
            )}
          >
            Contact Us
          </Link>
        </nav>

        {/* Desktop CTA + Theme Toggle + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-lg bg-[#FFC928] px-5 py-2.5 text-sm font-bold text-[#171717] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5B900] active:scale-[0.98] sm:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#EAEAEA] text-[#171717] hover:bg-[#FAFAF7] dark:border-[#2A2A2A] dark:text-[#F5F5F4] dark:hover:bg-[#1A1A1A] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#EAEAEA] bg-white dark:border-[#262626] dark:bg-[#0F0F0F] lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileSection(
                      mobileSection === "consulting" ? null : "consulting"
                    )
                  }
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-bold text-[#171717] hover:bg-[#FAFAF7] dark:text-[#F5F5F4] dark:hover:bg-[#1A1A1A]"
                >
                  <span>F&amp;B Consulting</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      mobileSection === "consulting" && "rotate-180"
                    )}
                  />
                </button>
                {mobileSection === "consulting" && (
                  <div className="ml-3 space-y-1 border-l-2 border-[#FFC928] py-1 pl-3">
                    {consultingItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block rounded-md px-2 py-2 text-sm font-semibold text-[#171717] hover:bg-[#FFF7D9] dark:text-[#F5F5F4] dark:hover:bg-[#1F1F1F]"
                      >
                        {item.label}
                      </Link>
                    ))}
                    <Link
                      href="/services"
                      className="block rounded-md px-2 py-2 text-xs font-bold text-[#666666] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F4]"
                    >
                      All Services →
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/about"
                className="block rounded-lg px-3 py-2.5 text-sm font-bold text-[#171717] hover:bg-[#FAFAF7] dark:text-[#F5F5F4] dark:hover:bg-[#1A1A1A]"
              >
                About Us
              </Link>
              <Link
                href="/projects"
                className="block rounded-lg px-3 py-2.5 text-sm font-bold text-[#171717] hover:bg-[#FAFAF7] dark:text-[#F5F5F4] dark:hover:bg-[#1A1A1A]"
              >
                Projects
              </Link>
              <Link
                href="/knowledge-base"
                className="block rounded-lg px-3 py-2.5 text-sm font-bold text-[#171717] hover:bg-[#FAFAF7] dark:text-[#F5F5F4] dark:hover:bg-[#1A1A1A]"
              >
                Knowledge Base
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileSection(
                      mobileSection === "partners" ? null : "partners"
                    )
                  }
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-bold text-[#171717] hover:bg-[#FAFAF7] dark:text-[#F5F5F4] dark:hover:bg-[#1A1A1A]"
                >
                  <span>Our Partners</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      mobileSection === "partners" && "rotate-180"
                    )}
                  />
                </button>
                {mobileSection === "partners" && (
                  <div className="ml-3 space-y-1 border-l-2 border-[#FFC928] py-1 pl-3">
                    {partnerItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block rounded-md px-2 py-2 text-sm font-semibold text-[#171717] hover:bg-[#FFF7D9] dark:text-[#F5F5F4] dark:hover:bg-[#1F1F1F]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/contact"
                className="block rounded-lg px-3 py-2.5 text-sm font-bold text-[#171717] hover:bg-[#FAFAF7] dark:text-[#F5F5F4] dark:hover:bg-[#1A1A1A]"
              >
                Contact Us
              </Link>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFC928] px-5 py-3 text-sm font-bold text-[#171717]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
