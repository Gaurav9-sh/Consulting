import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Testimonial from "@/models/Testimonial";
import { getAdminSession, requireAdmin } from "@/lib/auth";
import { testimonialSchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const includeAll = request.nextUrl.searchParams.get("all") === "true";
    const query: Record<string, unknown> = {};

    if (includeAll) {
      const session = await getAdminSession();
      if (!session) query.status = "Published";
    } else {
      query.status = "Published";
    }

    const testimonials = await Testimonial.find(query)
      .sort({ displayOrder: 1, createdAt: -1 })
      .lean();
    return NextResponse.json({ testimonials });
  } catch (error) {
    console.error("GET /api/testimonials error:", error);
    return NextResponse.json(
      { error: "Failed to load testimonials." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const parsed = testimonialSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid testimonial data." },
        { status: 400 }
      );
    }

    await connectDB();
    const testimonial = await Testimonial.create(parsed.data);
    revalidateTag("testimonials");
    return NextResponse.json({ testimonial }, { status: 201 });
  } catch (error) {
    console.error("POST /api/testimonials error:", error);
    return NextResponse.json(
      { error: "Failed to create testimonial." },
      { status: 500 }
    );
  }
}
