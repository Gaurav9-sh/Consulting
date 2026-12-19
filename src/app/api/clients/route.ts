import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Client from "@/models/Client";
import { getAdminSession, requireAdmin } from "@/lib/auth";
import { clientSchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const includeAll = request.nextUrl.searchParams.get("all") === "true";
    const query: Record<string, unknown> = {};

    if (includeAll) {
      const session = await getAdminSession();
      if (!session) query.status = "Active";
    } else {
      query.status = "Active";
    }

    const clients = await Client.find(query)
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();
    return NextResponse.json({ clients });
  } catch (error) {
    console.error("GET /api/clients error:", error);
    return NextResponse.json(
      { error: "Failed to load clients." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const parsed = clientSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid client data." },
        { status: 400 }
      );
    }

    await connectDB();
    const client = await Client.create(parsed.data);
    revalidateTag("clients");
    return NextResponse.json({ client }, { status: 201 });
  } catch (error) {
    console.error("POST /api/clients error:", error);
    return NextResponse.json(
      { error: "Failed to create client." },
      { status: 500 }
    );
  }
}
