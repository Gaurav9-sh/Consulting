import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import Testimonial from "@/models/Testimonial";
import { requireAdmin } from "@/lib/auth";
import { testimonialSchema } from "@/lib/validations";
import { deleteImageFromCloudinary } from "@/lib/cloudinary";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json(
      { error: "Invalid testimonial ID." },
      { status: 400 }
    );
  }

  try {
    const body = await request.json();
    const parsed = testimonialSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message || "Invalid testimonial payload.",
        },
        { status: 400 }
      );
    }

    await connectDB();
    const existing = await Testimonial.findById(id);
    if (!existing) {
      return NextResponse.json(
        { error: "Testimonial not found." },
        { status: 404 }
      );
    }

    if (
      parsed.data.profileImagePublicId &&
      existing.profileImagePublicId &&
      parsed.data.profileImagePublicId !== existing.profileImagePublicId
    ) {
      await deleteImageFromCloudinary(existing.profileImagePublicId).catch(
        () => {}
      );
    }

    const updated = await Testimonial.findByIdAndUpdate(
      id,
      { $set: parsed.data },
      { new: true }
    );
    revalidateTag("testimonials");
    return NextResponse.json({ testimonial: updated });
  } catch (error) {
    console.error("PATCH /api/testimonials/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update testimonial." },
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
    return NextResponse.json(
      { error: "Invalid testimonial ID." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const deleted = await Testimonial.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { error: "Testimonial not found." },
        { status: 404 }
      );
    }
    if (deleted.profileImagePublicId) {
      await deleteImageFromCloudinary(deleted.profileImagePublicId).catch(
        () => {}
      );
    }
    revalidateTag("testimonials");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/testimonials/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete testimonial." },
      { status: 500 }
    );
  }
}
