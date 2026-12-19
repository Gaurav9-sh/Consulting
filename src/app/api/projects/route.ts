import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";
import { getAdminSession, requireAdmin } from "@/lib/auth";
import { projectSchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = request.nextUrl;
    const search = searchParams.get("search")?.trim() || "";
    const category = searchParams.get("category")?.trim() || "";
    const location = searchParams.get("location")?.trim() || "";
    const includeAll = searchParams.get("all") === "true";
    const page = Math.max(1, Number(searchParams.get("page") || 1));
    const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") || 12)));

    const query: Record<string, unknown> = {};
    if (includeAll) {
      const session = await getAdminSession();
      if (!session) query.status = "Published";
    } else {
      query.status = "Published";
    }

    if (category && category !== "All") query.category = category;
    if (location && location !== "All") {
      query.location = new RegExp(
        location.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i"
      );
    }
    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      query.$or = [
        { brandName: regex },
        { description: regex },
        { location: regex },
        { category: regex },
      ];
    }

    const total = await Project.countDocuments(query);
    const projects = await Project.find(query)
      .sort({ featured: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    return NextResponse.json({
      projects,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("GET /api/projects error:", error);
    return NextResponse.json(
      { error: "Failed to load projects." },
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
      slug: body.slug ? slugify(body.slug) : slugify(body.brandName || ""),
    };
    const parsed = projectSchema.safeParse(prepared);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid project data." },
        { status: 400 }
      );
    }

    await connectDB();
    const exists = await Project.findOne({ slug: parsed.data.slug });
    if (exists) {
      return NextResponse.json(
        { error: "A project with this slug already exists." },
        { status: 409 }
      );
    }

    const project = await Project.create(parsed.data);
    revalidateTag("projects");
    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    console.error("POST /api/projects error:", error);
    return NextResponse.json(
      { error: "Failed to create project." },
      { status: 500 }
    );
  }
}
