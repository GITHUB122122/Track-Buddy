import "server-only";
import mongoose from "mongoose";
import { Readable } from "node:stream";
import { getMediaBucket } from "@/lib/mongodb";
import { mediaUrl } from "@/lib/content/paths";
import Media from "@/models/Media";
import Blog from "@/models/Blog";
import Trek from "@/models/Trek";
import Destination from "@/models/Destination";
import TeamMember from "@/models/TeamMember";

// Image storage in MongoDB GridFS. Files are validated by size and by their actual bytes (not the
// file name or the browser's declared type), then streamed into the "media" bucket.

export const MAX_IMAGE_BYTES = 15 * 1024 * 1024; // matches the admin upload hint
const ascii = (bytes, start, text) => [...text].every((c, i) => bytes[start + i] === c.charCodeAt(0));

/** Detects the real image format from the file's first bytes. Returns a MIME type or null. */
export function sniffImageType(bytes) {
  if (bytes.length < 12) return null;
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes[0] === 0x89 && ascii(bytes, 1, "PNG\r\n\x1a\n")) return "image/png";
  if (ascii(bytes, 0, "GIF87a") || ascii(bytes, 0, "GIF89a")) return "image/gif";
  if (ascii(bytes, 0, "RIFF") && ascii(bytes, 8, "WEBP")) return "image/webp";
  if (ascii(bytes, 4, "ftyp") && (ascii(bytes, 8, "avif") || ascii(bytes, 8, "avis"))) return "image/avif";
  return null;
}

const cleanName = (name = "image") =>
  String(name)
    .replace(/\.[^.]+$/, "")
    .replace(/[^\p{L}\p{N} _.-]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120) || "Image";

/** Validates an uploaded File. Returns { bytes, contentType } or { error }. */
export async function readImageFile(file) {
  if (!file || typeof file.arrayBuffer !== "function") return { error: "Choose an image to upload." };
  if (file.size === 0) return { error: "The file is empty." };
  if (file.size > MAX_IMAGE_BYTES) return { error: "Images must be 15 MB or smaller." };
  const bytes = new Uint8Array(await file.arrayBuffer());
  const contentType = sniffImageType(bytes);
  if (!contentType) return { error: "Only JPG, PNG, WebP, AVIF or GIF images can be uploaded." };
  return { bytes, contentType };
}

async function storeFile(bytes, contentType, filename) {
  const bucket = await getMediaBucket();
  const upload = bucket.openUploadStream(filename, { metadata: { contentType } });
  await new Promise((resolve, reject) => {
    Readable.from([Buffer.from(bytes)]).pipe(upload).on("finish", resolve).on("error", reject);
  });
  return upload.id;
}

async function removeFile(fileId) {
  if (!fileId) return;
  const bucket = await getMediaBucket();
  await bucket.delete(new mongoose.Types.ObjectId(String(fileId))).catch(() => {}); // already gone is fine
}

/** Stores a new image and its library entry. */
export async function createMedia(file, { name, alt = "" } = {}) {
  const { bytes, contentType, error } = await readImageFile(file);
  if (error) return { error };
  const id = new mongoose.Types.ObjectId();
  const fileId = await storeFile(bytes, contentType, file.name || "image");
  const media = await Media.create({
    _id: id,
    name: cleanName(name || file.name),
    alt: String(alt).slice(0, 300),
    url: mediaUrl(id),
    fileId,
    contentType,
    size: bytes.length,
    source: "Uploaded",
    status: "Uploaded",
  });
  return { media };
}

/** Swaps the stored file. The URL stays the same, so every page using the image shows the new one. */
export async function replaceMediaFile(media, file) {
  const { bytes, contentType, error } = await readImageFile(file);
  if (error) return { error };
  const previous = media.fileId;
  media.fileId = await storeFile(bytes, contentType, file.name || "image");
  media.contentType = contentType;
  media.size = bytes.length;
  if (!media.url.startsWith("/api/media/")) media.url = mediaUrl(media._id); // library photo becomes an upload
  media.source = "Uploaded";
  media.status = "Uploaded";
  await media.save();
  await removeFile(previous);
  return { media };
}

export const deleteMediaFile = removeFile;

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Every content item that still uses an image URL (cover, gallery, sections, inline rich text). */
export async function findMediaUsage(url) {
  const inText = { $regex: escapeRegex(url) };
  const checks = [
    [Blog, "Blog", "title", [{ "cover.url": url }, { content: inText }]],
    [Trek, "Trek", "name", [{ "cover.url": url }, { "gallery.url": url }, { introduction: inText }]],
    [
      Destination,
      "Destination",
      "name",
      [{ "heroImage.url": url }, { "gallery.url": url }, { "seasons.image.url": url }, { "attractions.image.url": url }, { "experiences.image.url": url }, { introduction: inText }],
    ],
    [TeamMember, "Trek leader", "name", [{ "photo.url": url }]],
  ];
  const results = await Promise.all(
    checks.map(async ([Model, label, titleKey, or]) => (await Model.find({ $or: or }).select(titleKey).lean()).map((d) => `${label}: ${d[titleKey]}`))
  );
  return results.flat();
}
