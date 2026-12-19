import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { getAdminSession, requireAdmin } from "@/lib/auth";
import { blogSchema } from "@/lib/validations";
import { estimateReadingTime, slugify } from "@/lib/utils";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = request.nextUrl;
    const search = searchParams.get("search")?.trim() || "";
    const category = searchParams.get("category")?.trim() || "";
    const includeAll = searchParams.get("all") === "true";

    const query: Record<string, unknown> = {};
    if (includeAll) {
      const session = await getAdminSession();
      if (!session) query.status = "Published";
    } else {
      query.status = "Published";
    }

    if (category && category !== "All") query.category = category;
    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      query.$or = [
        { title: regex },
        { excerpt: regex },
        { category: regex },
        { tags: regex },
      ];
    }

    const posts = await Blog.find(query)
      .sort({ featured: -1, publishedAt: -1, createdAt: -1 })
      .lean();
    return NextResponse.json({ posts });
  } catch (error) {
    console.error("GET /api/blog error:", error);
    return NextResponse.json(
      { error: "Failed to load blog posts." },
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
      readingTime:
        body.readingTime || estimateReadingTime(String(body.content || "")),
    };
    const parsed = blogSchema.safeParse(prepared);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid blog article data." },
        { status: 400 }
      );
    }

    await connectDB();
    const exists = await Blog.findOne({ slug: parsed.data.slug });
    if (exists) {
      return NextResponse.json(
        { error: "An article with this slug already exists." },
        { status: 409 }
      );
    }

    const post = await Blog.create({
      ...parsed.data,
      publishedAt:
        parsed.data.status === "Published"
          ? parsed.data.publishedAt
            ? new Date(parsed.data.publishedAt)
            : new Date()
          : undefined,
    });
    revalidateTag("blogs");

    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    console.error("POST /api/blog error:", error);
    return NextResponse.json(
      { error: "Failed to create article." },
      { status: 500 }
    );
  }
}
