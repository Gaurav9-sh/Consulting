"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  Building2,
  ExternalLink,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  Settings,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { LogoMark } from "@/components/common/LogoMark";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { cn } from "@/lib/utils";

interface AdminShellProps {
  children: React.ReactNode;
  admin: {
    name: string;
    email: string;
    role: string;
  };
}

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Enquiries", href: "/admin/enquiries", icon: Users },
  { label: "Services", href: "/admin/services", icon: Briefcase },
  { label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { label: "Clients", href: "/admin/clients", icon: Building2 },
  {
    label: "Testimonials",
    href: "/admin/testimonials",
    icon: MessageSquareQuote,
  },
  { label: "Knowledge Base", href: "/admin/blog", icon: FileText },
  { label: "Site Settings", href: "/admin/settings", icon: Settings },
];

export function AdminShell({ children, admin }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      toast.success("Signed out successfully.");
      router.push("/admin/login");
      router.refresh();
    } catch {
      toast.error("Failed to sign out.");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FAFAF7] text-[#171717] dark:bg-[#0F0F0F] dark:text-[#F5F5F4]">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#EAEAEA] bg-white transition-transform duration-200 dark:border-[#262626] dark:bg-[#141414] lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-18 items-center justify-between border-b border-[#EAEAEA] px-5 dark:border-[#262626]">
          <Link href="/admin/dashboard">
            <LogoMark companyName="Solis Admin" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-[#666666] hover:bg-[#FAFAF7] dark:text-[#A3A3A3] dark:hover:bg-[#1F1F1F] lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors",
                  active
                    ? "bg-[#FFC928] font-bold text-[#171717]"
                    : "text-[#666666] hover:bg-[#FAFAF7] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:bg-[#1F1F1F] dark:hover:text-[#F5F5F4]"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-[#EAEAEA] p-3 dark:border-[#262626]">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-xs font-bold text-[#666666] hover:bg-[#FAFAF7] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:bg-[#1F1F1F] dark:hover:text-[#F5F5F4]"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Open Public Website</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#EAEAEA] bg-white px-4 dark:border-[#262626] dark:bg-[#141414] sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="rounded-lg border border-[#EAEAEA] p-2 text-[#171717] dark:border-[#2A2A2A] dark:text-[#F5F5F4] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#666666] dark:text-[#A3A3A3]">
              Hospitality CMS &amp; Lead Portal
            </span>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle className="h-9 w-9" />
            <div className="hidden text-right sm:block">
              <div className="text-xs font-bold text-[#171717] dark:text-[#F5F5F4]">
                {admin.name}
              </div>
              <div className="text-[11px] text-[#666666] dark:text-[#A3A3A3]">
                {admin.email}
              </div>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFC928] font-display text-xs font-extrabold text-[#171717]">
              {admin.name.slice(0, 2).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="admin-root flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
