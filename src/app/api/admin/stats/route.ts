import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/auth";
import Enquiry from "@/models/Enquiry";
import Project from "@/models/Project";
import Service from "@/models/Service";
import Blog from "@/models/Blog";
import Client from "@/models/Client";
import Testimonial from "@/models/Testimonial";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    await connectDB();

    const [
      totalEnquiries,
      newEnquiries,
      contactedLeads,
      inProgressLeads,
      convertedLeads,
      rejectedLeads,
      totalProjects,
      publishedServices,
      totalBlogs,
      activeClients,
      publishedTestimonials,
      recentEnquiries,
    ] = await Promise.all([
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: "New" }),
      Enquiry.countDocuments({ status: "Contacted" }),
      Enquiry.countDocuments({ status: "In Progress" }),
      Enquiry.countDocuments({ status: "Converted" }),
      Enquiry.countDocuments({ status: "Rejected" }),
      Project.countDocuments(),
      Service.countDocuments({ status: "Published" }),
      Blog.countDocuments(),
      Client.countDocuments({ status: "Active" }),
      Testimonial.countDocuments({ status: "Published" }),
      Enquiry.find().sort({ createdAt: -1 }).limit(6).lean(),
    ]);

    // Monthly lead statistics for the last 6 months
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);
    sixMonthsAgo.setHours(0, 0, 0, 0);

    const monthlyRaw = await Enquiry.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          total: { $sum: 1 },
          converted: {
            $sum: { $cond: [{ $eq: ["$status", "Converted"] }, 1, 0] },
          },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]);

    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const monthlyStats: { month: string; enquiries: number; converted: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const y = d.getFullYear();
      const m = d.getMonth() + 1;
      const match = monthlyRaw.find(
        (r) => r._id.year === y && r._id.month === m
      );
      monthlyStats.push({
        month: `${monthNames[m - 1]} ${String(y).slice(2)}`,
        enquiries: match?.total || 0,
        converted: match?.converted || 0,
      });
    }

    const statusBreakdown = [
      { name: "New", value: newEnquiries },
      { name: "Contacted", value: contactedLeads },
      { name: "In Progress", value: inProgressLeads },
      { name: "Converted", value: convertedLeads },
      { name: "Rejected", value: rejectedLeads },
    ];

    return NextResponse.json({
      overview: {
        totalEnquiries,
        newEnquiries,
        contactedLeads,
        inProgressLeads,
        convertedLeads,
        totalProjects,
        publishedServices,
        totalBlogs,
        activeClients,
        publishedTestimonials,
      },
      monthlyStats,
      statusBreakdown,
      recentEnquiries,
    });
  } catch (error) {
    console.error("GET /api/admin/stats error:", error);
    return NextResponse.json(
      { error: "Failed to load admin analytics." },
      { status: 500 }
    );
  }
}
