import crypto from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";
import { checkRateLimit, requireAdmin } from "@/lib/auth";
import { enquirySchema } from "@/lib/validations";
import { sendEnquiryNotification } from "@/lib/mailer";

function csvEscape(value: string | undefined | null): string {
  const str = String(value ?? "").replace(/"/g, '""');
  return `"${str}"`;
}

export async function GET(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    await connectDB();
    const { searchParams } = request.nextUrl;
    const search = searchParams.get("search")?.trim() || "";
    const status = searchParams.get("status")?.trim() || "";
    const format = searchParams.get("format")?.trim() || "json";

    const query: Record<string, unknown> = {};
    if (status && status !== "All") {
      query.status = status;
    }
    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      query.$or = [
        { fullName: regex },
        { email: regex },
        { mobile: regex },
        { city: regex },
        { businessType: regex },
      ];
    }

    const enquiries = await Enquiry.find(query).sort({ createdAt: -1 }).lean();

    if (format === "csv") {
      const headers = [
        "Full Name",
        "Mobile",
        "Email",
        "City",
        "Business Type",
        "Project Budget",
        "Message",
        "Status",
        "Admin Notes",
        "Source",
        "Submitted At",
      ];
      const rows = enquiries.map((e) =>
        [
          csvEscape(e.fullName),
          csvEscape(e.mobile),
          csvEscape(e.email),
          csvEscape(e.city),
          csvEscape(e.businessType),
          csvEscape(e.projectBudget),
          csvEscape(e.message),
          csvEscape(e.status),
          csvEscape(e.adminNotes),
          csvEscape(e.source),
          csvEscape(e.createdAt ? new Date(e.createdAt).toISOString() : ""),
        ].join(",")
      );
      const csv = [headers.join(","), ...rows].join("\n");
      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
        },
      });
    }

    return NextResponse.json({ enquiries });
  } catch (error) {
    console.error("GET /api/enquiries error:", error);
    return NextResponse.json(
      { error: "Failed to fetch enquiries." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    const ipHash = crypto.createHash("sha256").update(ip).digest("hex");

    const rate = checkRateLimit(`enquiry:${ipHash}`, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `You've submitted multiple requests recently. Please try again in ${rate.retryAfterSeconds} seconds.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Please check your form details.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    // Honeypot triggered -> silently return 200 to confuse bots without storing spam
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ success: true, message: "Thank you." });
    }

    await connectDB();

    // Prevent duplicate submissions from the same email or mobile within 5 minutes
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    const duplicate = await Enquiry.findOne({
      $or: [
        { email: parsed.data.email.toLowerCase() },
        { mobile: parsed.data.mobile },
      ],
      createdAt: { $gte: fiveMinutesAgo },
    });

    if (duplicate) {
      return NextResponse.json(
        {
          error:
            "We already received your enquiry moments ago. Our consulting team will reach out shortly.",
        },
        { status: 409 }
      );
    }

    const created = await Enquiry.create({
      fullName: parsed.data.fullName,
      mobile: parsed.data.mobile,
      email: parsed.data.email.toLowerCase(),
      city: parsed.data.city,
      businessType: parsed.data.businessType,
      projectBudget: parsed.data.projectBudget,
      message: parsed.data.message,
      source: parsed.data.source || "website",
      status: "New",
      ipHash,
    });

    // Send email notification (non-blocking error handling so DB insert still succeeds)
    try {
      await sendEnquiryNotification({
        fullName: created.fullName,
        mobile: created.mobile,
        email: created.email,
        city: created.city,
        businessType: created.businessType,
        projectBudget: created.projectBudget,
        message: created.message,
        source: created.source,
      });
    } catch (emailErr) {
      console.warn("Enquiry email notification skipped/failed:", emailErr);
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you! Your consultation request has been received. Our team will contact you within 24 hours.",
        enquiryId: String(created._id),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/enquiries error:", error);
    return NextResponse.json(
      { error: "Unable to submit your enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
