import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { requireAdmin } from "@/lib/auth";
import { blogSchema } from "@/lib/validations";
import { estimateReadingTime, slugify } from "@/lib/utils";
import { deleteImageFromCloudinary } from "@/lib/cloudinary";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid article ID." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = blogSchema.partial().safeParse({
      ...body,
      ...(body.slug ? { slug: slugify(body.slug) } : {}),
    });
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid article payload." },
        { status: 400 }
      );
    }

    await connectDB();
    const existing = await Blog.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Article not found." }, { status: 404 });
    }

    if (
      parsed.data.coverImagePublicId &&
      existing.coverImagePublicId &&
      parsed.data.coverImagePublicId !== existing.coverImagePublicId
    ) {
      await deleteImageFromCloudinary(existing.coverImagePublicId).catch(() => {});
    }

    const updateData: Record<string, unknown> = { ...parsed.data };
    if (parsed.data.content && !parsed.data.readingTime) {
      updateData.readingTime = estimateReadingTime(parsed.data.content);
    }
    if (parsed.data.status === "Published" && !existing.publishedAt) {
      updateData.publishedAt = new Date();
    }

    const updated = await Blog.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    );
    revalidateTag("blogs");
    return NextResponse.json({ post: updated });
  } catch (error) {
    console.error("PATCH /api/blog/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update article." },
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
    return NextResponse.json({ error: "Invalid article ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Blog.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Article not found." }, { status: 404 });
    }
    if (deleted.coverImagePublicId) {
      await deleteImageFromCloudinary(deleted.coverImagePublicId).catch(() => {});
    }
    revalidateTag("blogs");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/blog/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete article." },
      { status: 500 }
    );
  }
}
