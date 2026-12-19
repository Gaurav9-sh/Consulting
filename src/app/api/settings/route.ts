import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import SiteSettings from "@/models/SiteSettings";
import { DEFAULT_SITE_SETTINGS } from "@/lib/default-data";
import { requireAdmin } from "@/lib/auth";
import { siteSettingsSchema } from "@/lib/validations";

export async function GET() {
  try {
    await connectDB();
    const settings = await SiteSettings.findOne().lean();
    if (!settings) {
      const created = await SiteSettings.create(DEFAULT_SITE_SETTINGS);
      return NextResponse.json({ settings: created.toObject() });
    }
    return NextResponse.json({ settings });
  } catch (error) {
    console.error("GET /api/settings error:", error);
    return NextResponse.json(
      { error: "Failed to load site settings." },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const parsed = siteSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message || "Invalid site settings payload.",
        },
        { status: 400 }
      );
    }

    await connectDB();
    const existing = await SiteSettings.findOne();
    if (!existing) {
      const created = await SiteSettings.create(parsed.data);
      revalidateTag("site-settings");
      return NextResponse.json({ settings: created });
    }

    const updated = await SiteSettings.findByIdAndUpdate(
      existing._id,
      { $set: parsed.data },
      { new: true }
    );
    revalidateTag("site-settings");
    return NextResponse.json({ settings: updated });
  } catch (error) {
    console.error("PUT /api/settings error:", error);
    return NextResponse.json(
      { error: "Failed to update site settings." },
      { status: 500 }
    );
  }
}
