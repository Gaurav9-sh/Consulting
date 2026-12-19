import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import Service from "@/models/Service";
import { requireAdmin } from "@/lib/auth";
import { serviceSchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";
import { deleteImageFromCloudinary } from "@/lib/cloudinary";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid service ID." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = serviceSchema.partial().safeParse({
      ...body,
      ...(body.slug ? { slug: slugify(body.slug) } : {}),
    });
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid service payload." },
        { status: 400 }
      );
    }

    await connectDB();
    const existing = await Service.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Service not found." }, { status: 404 });
    }

    if (
      parsed.data.coverImagePublicId &&
      existing.coverImagePublicId &&
      parsed.data.coverImagePublicId !== existing.coverImagePublicId
    ) {
      await deleteImageFromCloudinary(existing.coverImagePublicId).catch(() => {});
    }

    const updated = await Service.findByIdAndUpdate(
      id,
      { $set: parsed.data },
      { new: true }
    );
    revalidateTag("services");
    return NextResponse.json({ service: updated });
  } catch (error) {
    console.error("PATCH /api/services/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update service." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid service ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Service.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Service not found." }, { status: 404 });
    }
    if (deleted.coverImagePublicId) {
      await deleteImageFromCloudinary(deleted.coverImagePublicId).catch(() => {});
    }
    revalidateTag("services");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/services/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete service." },
      { status: 500 }
    );
  }
}
