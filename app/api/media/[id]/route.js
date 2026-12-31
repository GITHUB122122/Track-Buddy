import mongoose from "mongoose";
import { Readable } from "node:stream";
import { connectToDatabase, getMediaBucket } from "@/lib/mongodb";
import Media from "@/models/Media";

// Public image delivery from GridFS: /api/media/<media id>. The address never changes when an admin
// replaces the file, so browsers revalidate with the ETag (the stored file id) after a short time.
// s-maxage lets the hosting CDN (Vercel) keep a copy for the same 5 minutes instead of reading GridFS each time.

export const dynamic = "force-dynamic";

const notFound = () => new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });

export async function GET(request, { params }) {
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) return notFound();
  try {
    await connectToDatabase();
    const media = await Media.findById(id).select("fileId contentType size").lean();
    if (!media?.fileId) return notFound();
    const etag = `"${media.fileId}"`;
    const headers = {
      "Content-Type": media.contentType || "application/octet-stream",
      "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=86400",
      ETag: etag,
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    };
    if (request.headers.get("if-none-match") === etag) return new Response(null, { status: 304, headers });
    const bucket = await getMediaBucket();
    const stream = bucket.openDownloadStream(media.fileId);
    return new Response(Readable.toWeb(stream), { headers: { ...headers, "Content-Length": String(media.size) } });
  } catch {
    return notFound();
  }
}
