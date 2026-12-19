import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import Client from "@/models/Client";
import { requireAdmin } from "@/lib/auth";
import { clientSchema } from "@/lib/validations";
import { deleteImageFromCloudinary } from "@/lib/cloudinary";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid client ID." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = clientSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid client payload." },
        { status: 400 }
      );
    }

    await connectDB();
    const existing = await Client.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Client not found." }, { status: 404 });
    }

    if (
      parsed.data.logoPublicId &&
      existing.logoPublicId &&
      parsed.data.logoPublicId !== existing.logoPublicId
    ) {
      await deleteImageFromCloudinary(existing.logoPublicId).catch(() => {});
    }

    const updated = await Client.findByIdAndUpdate(
      id,
      { $set: parsed.data },
      { new: true }
    );
    revalidateTag("clients");
    return NextResponse.json({ client: updated });
  } catch (error) {
    console.error("PATCH /api/clients/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update client." },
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
    return NextResponse.json({ error: "Invalid client ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Client.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Client not found." }, { status: 404 });
    }
    if (deleted.logoPublicId) {
      await deleteImageFromCloudinary(deleted.logoPublicId).catch(() => {});
    }
    revalidateTag("clients");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/clients/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete client." },
      { status: 500 }
    );
  }
}
