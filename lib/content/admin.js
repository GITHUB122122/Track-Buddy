import "server-only";
import { connectToDatabase } from "@/lib/mongodb";
import { collections } from "@/lib/content/collections";
import { mergeSettings } from "@/lib/content/settings";
import { toAdminItem, toPlain } from "@/lib/content/serialize";
import Media from "@/models/Media";
import Setting from "@/models/Setting";

/** Everything the admin panel shows, read fresh from MongoDB. Call only after requireAdmin(). */
export async function loadAdminData() {
  await connectToDatabase();
  const entries = await Promise.all(
    Object.entries(collections).map(async ([name, config]) => {
      const docs = await config.model.find().sort(config.ordered ? { order: 1, createdAt: 1 } : { createdAt: -1 });
      return [name, docs.map((d) => toAdminItem(config, d))];
    })
  );
  const [media, settings] = await Promise.all([Media.find().sort({ createdAt: -1 }), Setting.findOne({ key: "site" }).lean()]);
  return { ...Object.fromEntries(entries), media: media.map(toPlain), settings: mergeSettings(settings) };
}
