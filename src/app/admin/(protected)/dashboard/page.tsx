"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BarChart,
  Bar,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  AreaChart,
  Area,
} from "recharts";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  FileText,
  FolderKanban,
  Loader2,
  MailCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { EnquiryDTO } from "@/types";

interface DashboardStats {
  overview: {
    totalEnquiries: number;
    newEnquiries: number;
    contactedLeads: number;
    inProgressLeads: number;
    convertedLeads: number;
    totalProjects: number;
    publishedServices: number;
    totalBlogs: number;
    activeClients: number;
    publishedTestimonials: number;
  };
  monthlyStats: { month: string; enquiries: number; converted: number }[];
  statusBreakdown: { name: string; value: number }[];
  recentEnquiries: EnquiryDTO[];
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/admin/stats")
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load analytics");
        if (active) setStats(data);
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to fetch dashboard data");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-[#F5B900]" />
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        {error || "Unable to load dashboard analytics. Verify MongoDB connection."}
      </div>
    );
  }

  const { overview } = stats;

  const cards = [
    {
      label: "Total Enquiries",
      value: overview.totalEnquiries,
      icon: Users,
      accent: "bg-[#FFC928]",
      href: "/admin/enquiries",
    },
    {
      label: "New Enquiries",
      value: overview.newEnquiries,
      icon: Sparkles,
      accent: "bg-[#FFF7D9]",
      href: "/admin/enquiries",
    },
    {
      label: "Contacted Leads",
      value: overview.contactedLeads,
      icon: MailCheck,
      accent: "bg-white",
      href: "/admin/enquiries",
    },
    {
      label: "Converted Leads",
      value: overview.convertedLeads,
      icon: CheckCircle2,
      accent: "bg-white",
      href: "/admin/enquiries",
    },
    {
      label: "Total Projects",
      value: overview.totalProjects,
      icon: FolderKanban,
      accent: "bg-white",
      href: "/admin/projects",
    },
    {
      label: "Published Services",
      value: overview.publishedServices,
      icon: Briefcase,
      accent: "bg-white",
      href: "/admin/services",
    },
    {
      label: "Blog Articles",
      value: overview.totalBlogs,
      icon: FileText,
      accent: "bg-white",
      href: "/admin/blog",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-[#666666]">
            Real-time hospitality lead pipeline and CMS content inventory.
          </p>
        </div>
        <Link
          href="/admin/enquiries"
          className="inline-flex items-center gap-2 rounded-lg bg-[#FFC928] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#171717] hover:bg-[#F5B900]"
        >
          <span>Manage Enquiries</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-7">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className={`rounded-2xl border border-[#EAEAEA] ${card.accent} p-5 transition hover:border-[#FFC928]`}
            >
              <div className="flex items-center justify-between">
                <Icon className="h-4 w-4 text-[#171717]" />
              </div>
              <div className="mt-4 font-display text-3xl font-extrabold text-[#171717]">
                {card.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#666666]">
                {card.label}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#EAEAEA] bg-white p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-extrabold text-[#171717]">
            Monthly Lead &amp; Conversion Trends
          </h2>
          <p className="mt-0.5 text-xs text-[#666666]">
            Enquiries vs. converted retainers over the past 6 months
          </p>
          <div className="mt-6 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.monthlyStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#33333340" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#888888" }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#888888" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#171717",
                    borderColor: "#2A2A2A",
                    borderRadius: "8px",
                    color: "#F5F5F4",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="enquiries"
                  name="Enquiries"
                  stroke="#F5B900"
                  fill="#FFC92833"
                  strokeWidth={2.5}
                />
                <Area
                  type="monotone"
                  dataKey="converted"
                  name="Converted"
                  stroke="#FFC928"
                  fill="#FFC92818"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[#EAEAEA] bg-white p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-extrabold text-[#171717]">
            Enquiry Pipeline Breakdown
          </h2>
          <p className="mt-0.5 text-xs text-[#666666]">
            Distribution across current CRM stages
          </p>
          <div className="mt-6 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.statusBreakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke="#33333340" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#888888" }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#888888" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#171717",
                    borderColor: "#2A2A2A",
                    borderRadius: "8px",
                    color: "#F5F5F4",
                  }}
                />
                <Bar
                  dataKey="value"
                  name="Leads"
                  fill="#FFC928"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Enquiries Table */}
      <div className="rounded-2xl border border-[#EAEAEA] bg-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#171717]">
              Recent Enquiries
            </h2>
            <p className="text-xs text-[#666666]">
              Latest incoming consultation requests
            </p>
          </div>
          <Link
            href="/admin/enquiries"
            className="text-xs font-bold text-[#171717] underline decoration-[#FFC928] decoration-2 underline-offset-4"
          >
            View All →
          </Link>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#EAEAEA] text-xs uppercase tracking-wider text-[#666666]">
                <th className="py-3 pr-4">Lead</th>
                <th className="py-3 pr-4">City</th>
                <th className="py-3 pr-4">Format</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA]">
              {stats.recentEnquiries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-[#666666]">
                    No enquiries received yet.
                  </td>
                </tr>
              ) : (
                stats.recentEnquiries.map((e) => (
                  <tr key={e._id}>
                    <td className="py-3.5 pr-4">
                      <div className="font-bold text-[#171717]">
                        {e.fullName}
                      </div>
                      <div className="text-xs text-[#666666]">
                        {e.email} • {e.mobile}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 text-[#666666]">
                      {e.city || "—"}
                    </td>
                    <td className="py-3.5 pr-4 text-[#666666]">
                      {e.businessType || "—"}
                    </td>
                    <td className="py-3.5 pr-4">
                      <span className="inline-block rounded-md bg-[#FFF7D9] px-2.5 py-1 text-xs font-bold text-[#171717]">
                        {e.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-xs text-[#666666]">
                      {formatDate(e.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
