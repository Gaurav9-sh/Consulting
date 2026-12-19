import { SignJWT, jwtVerify, type JWTPayload } from "jose";

export const ADMIN_COOKIE_NAME = "solis_admin_session";

export interface AdminSessionPayload extends JWTPayload {
  adminId: string;
  email: string;
  name: string;
  role: "super_admin" | "admin" | "editor";
}

function getAuthSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 16) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "AUTH_SECRET environment variable must be at least 16 characters."
      );
    }
    return new TextEncoder().encode(
      "dev-only-fallback-auth-secret-change-in-prod"
    );
  }
  return new TextEncoder().encode(secret);
}

export async function signAdminToken(
  payload: Omit<AdminSessionPayload, "iat" | "exp">
): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getAuthSecret());
}

export async function verifyAdminToken(
  token: string
): Promise<AdminSessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getAuthSecret());
    if (!payload.adminId || !payload.email || !payload.role) {
      return null;
    }
    return payload as AdminSessionPayload;
  } catch {
    return null;
  }
}
