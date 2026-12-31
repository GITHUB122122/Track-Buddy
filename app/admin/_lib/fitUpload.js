// Vercel rejects requests over 4.5 MB before they reach the app, so larger photos (up to the 15 MB the
// admin accepts) are resized and compressed in the browser first. Smaller files are sent unchanged.

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const LONGEST_EDGE = [3840, 2880, 2048]; // 3840 is the widest size the website ever serves

const encode = (canvas, type) => new Promise((resolve) => canvas.toBlob(resolve, type, 0.88));

/** Returns the file, or a smaller WebP (JPEG where the browser cannot write WebP) copy of it. */
export async function fitUpload(file) {
  if (file.size <= MAX_UPLOAD_BYTES) return file;
  if (file.type === "image/gif") throw new Error("GIF images must be 4 MB or smaller, because resizing would remove the animation.");
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("This image could not be read. Save it again as JPG, PNG or WebP and retry.");
  }
  try {
    for (const edge of LONGEST_EDGE) {
      const scale = Math.min(1, edge / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      let blob = await encode(canvas, "image/webp");
      if (blob?.type !== "image/webp") blob = await encode(canvas, "image/jpeg");
      if (blob && blob.size <= MAX_UPLOAD_BYTES) {
        const extension = blob.type === "image/webp" ? "webp" : "jpg";
        return new File([blob], `${file.name.replace(/\.[^.]+$/, "")}.${extension}`, { type: blob.type });
      }
    }
  } finally {
    bitmap.close();
  }
  throw new Error("This image is too large to upload. Use one under 4 MB.");
}
