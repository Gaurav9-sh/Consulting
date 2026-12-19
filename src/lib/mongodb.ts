import dns from "node:dns";
import mongoose from "mongoose";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

export async function ensureAtlasSrvDns(uri: string): Promise<void> {
  if (!uri.startsWith("mongodb+srv://")) return;
  try {
    const withoutProto = uri.slice("mongodb+srv://".length);
    const afterAt = withoutProto.includes("@")
      ? withoutProto.split("@")[1]
      : withoutProto;
    const host = afterAt.split("/")[0]?.split("?")[0];
    if (!host) return;
    await dns.promises.resolveSrv(`_mongodb._tcp.${host}`);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ESERVFAIL" || code === "ETIMEOUT" || code === "ENOTFOUND") {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    }
  }
}

/**
 * Connect to MongoDB Atlas using a cached connection across Next.js hot reloads.
 */
export async function connectDB(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "MONGODB_URI environment variable is not configured. Add it to .env.local."
    );
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = (async () => {
      await ensureAtlasSrvDns(uri);
      return mongoose.connect(uri, {
        bufferCommands: false,
        maxPoolSize: 10,
      });
    })();
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}
