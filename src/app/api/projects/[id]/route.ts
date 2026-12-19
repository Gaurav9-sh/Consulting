import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";
import { requireAdmin } from "@/lib/auth";
import { projectSchema } from "@/lib/validations";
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
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = projectSchema.partial().safeParse({
      ...body,
      ...(body.slug ? { slug: slugify(body.slug) } : {}),
    });
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid project payload." },
        { status: 400 }
      );
    }

    await connectDB();
    const existing = await Project.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    if (
      parsed.data.coverImagePublicId &&
      existing.coverImagePublicId &&
      parsed.data.coverImagePublicId !== existing.coverImagePublicId
    ) {
      await deleteImageFromCloudinary(existing.coverImagePublicId).catch(() => {});
    }

    const updated = await Project.findByIdAndUpdate(
      id,
      { $set: parsed.data },
      { new: true }
    );
    revalidateTag("projects");
    return NextResponse.json({ project: updated });
  } catch (error) {
    console.error("PATCH /api/projects/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update project." },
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
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Project.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }
    if (deleted.coverImagePublicId) {
      await deleteImageFromCloudinary(deleted.coverImagePublicId).catch(() => {});
    }
    if (deleted.logoPublicId) {
      await deleteImageFromCloudinary(deleted.logoPublicId).catch(() => {});
    }
    revalidateTag("projects");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/projects/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete project." },
      { status: 500 }
    );
  }
}
