import { NextResponse } from "next/server";
import { connectDB, isDatabaseConfigured } from "@/lib/mongodb";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { isMailerConfigured } from "@/lib/mailer";

export async function GET() {
  let dbConnected = false;
  if (isDatabaseConfigured()) {
    try {
      await connectDB();
      dbConnected = true;
    } catch {
      dbConnected = false;
    }
  }

  return NextResponse.json({
    ok: true,
    databaseConfigured: isDatabaseConfigured(),
    databaseConnected: dbConnected,
    cloudinaryConfigured: isCloudinaryConfigured(),
    mailerConfigured: isMailerConfigured(),
    timestamp: new Date().toISOString(),
  });
}
