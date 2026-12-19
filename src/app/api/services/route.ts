import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Service from "@/models/Service";
import { getAdminSession, requireAdmin } from "@/lib/auth";
import { serviceSchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = request.nextUrl;
    const category = searchParams.get("category");
    const includeAll = searchParams.get("all") === "true";

    const query: Record<string, unknown> = {};
    if (category && ["Build", "Scale", "Sustain"].includes(category)) {
      query.category = category;
    }

    if (includeAll) {
      const session = await getAdminSession();
      if (!session) {
        query.status = "Published";
      }
    } else {
      query.status = "Published";
    }

    const services = await Service.find(query)
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();
    return NextResponse.json({ services });
  } catch (error) {
    console.error("GET /api/services error:", error);
    return NextResponse.json(
      { error: "Failed to load services." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const prepared = {
      ...body,
      slug: body.slug ? slugify(body.slug) : slugify(body.title || ""),
    };
    const parsed = serviceSchema.safeParse(prepared);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid service data." },
        { status: 400 }
      );
    }

    await connectDB();
    const exists = await Service.findOne({ slug: parsed.data.slug });
    if (exists) {
      return NextResponse.json(
        { error: "A service with this slug already exists." },
        { status: 409 }
      );
    }

    const service = await Service.create(parsed.data);
    revalidateTag("services");
    return NextResponse.json({ service }, { status: 201 });
  } catch (error) {
    console.error("POST /api/services error:", error);
    return NextResponse.json(
      { error: "Failed to create service." },
      { status: 500 }
    );
  }
}
