import "server-only";
import mongoose from "mongoose";

// Reusable Mongoose connection for Route Handlers and Server Components.
// The connection is cached on globalThis so Next.js hot reloads in development reuse one
// connection pool instead of opening a new one on every change.

// MONGODB_DB lets tests use an isolated database; production uses "tripophile".
const DB_NAME = process.env.MONGODB_DB || "tripophile";

const cached = globalThis.__tripophileMongoose ?? (globalThis.__tripophileMongoose = { conn: null, promise: null });

export async function connectToDatabase() {
  if (cached.conn) return cached.conn;

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set. Add it to .env.local (see .env.example).");

  // A small pool: each serverless instance keeps its own, and Atlas limits the total connections.
  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, { dbName: DB_NAME, bufferCommands: false, serverSelectionTimeoutMS: 10000, maxPoolSize: 10 })
      .catch((error) => {
        cached.promise = null; // allow a retry on the next request
        // Never log the URI: it contains credentials.
        throw new Error(`Could not connect to MongoDB (${error.name}).`);
      });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

/** GridFS bucket that stores uploaded images (collections media.files and media.chunks). */
export async function getMediaBucket() {
  const conn = await connectToDatabase();
  return new mongoose.mongo.GridFSBucket(conn.connection.db, { bucketName: "media" });
}
