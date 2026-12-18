// Adds placeholder photos to the empty image slots of four demonstration listings: Kedarkantha,
// Nag Tibba, Spiti Valley and Bali. Only empty slots are filled (an empty gallery, itinerary days
// without a photo); covers, text, prices and itineraries are never changed. Other listings are not read.
//
//   node --env-file=.env.local scripts/enhance-demo-images.mjs           dry run (read only)
//   node --env-file=.env.local scripts/enhance-demo-images.mjs --apply   write
//
// Repeatable: a second run finds no empty slots. Every photo stays editable in the admin (image fields).
// The image name marks each one as "Placeholder photo" (shows the actual place) or "Generic placeholder"
// (a similar landscape, not the listed place), so the client can see which to replace first.

import mongoose from "mongoose";

const APPLY = process.argv.includes("--apply");
const DB_NAME = process.env.MONGODB_DB || "tripophile";
const url = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

// Each photo was viewed before use. The third value is true when it shows the listed place itself.
const PHOTOS = {
  valleyLight: ["1469474968028-56623f02e42e", "Hazy mountain hills in soft golden light"],
  pineForest: ["1472396961693-142e6e269027", "Pine forest below rocky mountain cliffs"],
  forestMeadow: ["1426604966848-d7adac402bff", "A grassy mountain meadow with pine trees beside a granite cliff"],
  tent: ["1504280390367-361c6d9f38f4", "View of a forest from inside a camping tent"],
  campfire: ["1478131143081-80f7f84ca84d", "Trekkers around a campfire at a forest campsite"],
  snowTrail: ["1626621341517-bbf3d9990a23", "Trekkers on a snowy ridge above the clouds"],
  hikers: ["1551632811-561732d1e306", "Trekkers walking a mountain trail towards snow capped peaks"],
  peakClouds: ["1506905925346-21bda4d32df4", "Mountain peaks rising above a sea of clouds"],
  sharpPeak: ["1454496522488-7a8e488e8606", "A sharp snow covered Himalayan peak"],
  pineValley: ["1464822759023-fed622ff2c3b", "A pine covered valley below snowy mountains"],
  barrenRange: ["1621617249658-f7541ef42a93", "Barren brown mountains below a snow covered range"],
  snowyTown: ["1593181629936-11c609b8db9b", "A small town in a snowy mountain valley"],
  redPeaks: ["1464278533981-50106e6176b1", "Bare red mountains reflected in a still lake"],
  starryPeaks: ["1519681393784-d120267933ba", "A starry night sky over snowy peaks"],
  highLake: ["1580137189272-c9379f8864fd", "A high mountain lake reflecting the peaks"],
  tropicalBeach: ["1617653202545-931490e8d7e7", "A tropical beach with a wooden jetty and turquoise water"],
  riceTerraces: ["1555400038-63f5ba517a47", "Green rice terraces among palm trees in Bali", true],
  lakeTemple: ["1604999333679-b86d54738315", "Ulun Danu temple on a highland lake in Bali", true],
  kelingking: ["1539367628448-4bc5c9d171c8", "Kelingking cliff and beach on Nusa Penida", true],
  seaTemple: ["1518548419970-58e3b4079ab2", "A Balinese sea temple at sunset", true],
  diamondBeach: ["1573790387438-4da905039392", "Cliffs above a white sand beach on Nusa Penida", true],
  templeFlowers: ["1544644181-1484b3fdfc62", "A tiered Balinese lake temple behind flowers", true],
};

const image = (key, slot) => {
  const [id, alt, place] = PHOTOS[key];
  return { id: `demo-${slot}`, url: url(id), alt, name: place ? "Placeholder photo" : "Generic placeholder" };
};

// Day photos follow the itinerary order; galleries are used only when the gallery is empty.
const PLAN = [
  { collection: "treks", slug: "kedarkantha-trek", days: ["valleyLight", "pineForest", "tent", "snowTrail", "campfire"], gallery: ["snowTrail", "hikers", "campfire", "peakClouds"] },
  { collection: "treks", slug: "nag-tibba-trek", days: ["forestMeadow", "hikers"], gallery: ["campfire", "valleyLight", "forestMeadow", "sharpPeak"] },
  {
    collection: "destinations",
    slug: "spiti-valley",
    days: ["pineValley", "barrenRange", "snowyTown", "redPeaks", "starryPeaks", "highLake", "peakClouds"],
    gallery: ["barrenRange", "highLake", "redPeaks", "starryPeaks"],
  },
  {
    collection: "destinations",
    slug: "bali",
    days: ["tropicalBeach", "riceTerraces", "lakeTemple", "kelingking", "seaTemple", "templeFlowers"],
    gallery: ["kelingking", "riceTerraces", "diamondBeach", "seaTemple"],
  },
];

async function main() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set. Run with: node --env-file=.env.local scripts/enhance-demo-images.mjs");
  await mongoose.connect(process.env.MONGODB_URI, { dbName: DB_NAME, serverSelectionTimeoutMS: 15000 });
  const db = mongoose.connection.db;
  console.log(`${APPLY ? "APPLYING" : "DRY RUN (read only)"}: placeholder photos for 4 demonstration listings`);

  for (const item of PLAN) {
    const doc = await db.collection(item.collection).findOne({ slug: item.slug }, { projection: { name: 1, itinerary: 1, gallery: 1 } });
    if (!doc) {
      console.log(`\n${item.slug}: not found, skipped`);
      continue;
    }
    const set = {};
    const lines = [];
    (doc.itinerary ?? []).forEach((day, i) => {
      if (day?.image?.url || !item.days[i]) return;
      set[`itinerary.${i}.image`] = image(item.days[i], `${item.slug}-day-${i + 1}`);
      lines.push(`  day ${i + 1} ${String(day.title ?? "").padEnd(36)} ${set[`itinerary.${i}.image`].name}: ${PHOTOS[item.days[i]][1]}`);
    });
    if ((doc.itinerary ?? []).length !== item.days.length) lines.push(`  note: ${doc.itinerary?.length ?? 0} itinerary days, ${item.days.length} photos planned; extra days are left as they are`);
    if (!doc.gallery?.length) {
      set.gallery = item.gallery.map((key, i) => image(key, `${item.slug}-gallery-${i + 1}`));
      lines.push(`  gallery: ${set.gallery.length} photos (${set.gallery.filter((g) => g.name === "Generic placeholder").length} generic)`);
    }
    console.log(`\n${doc.name} (/${item.slug}): ${Object.keys(set).length ? `${Object.keys(set).length} empty slots to fill` : "nothing to fill"}`);
    lines.forEach((l) => console.log(l));
    if (APPLY && Object.keys(set).length) await db.collection(item.collection).updateOne({ _id: doc._id }, { $set: { ...set, updatedAt: new Date() } });
  }
  console.log(APPLY ? "\nApplied. Pages show the photos within a minute." : "\nDry run only: nothing was written. Add --apply to write.");
}

main()
  .catch((error) => {
    console.error(`\nFailed: ${error.name?.startsWith("Mongo") ? `${error.name} (is this machine's IP on the Atlas access list?)` : error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect().catch(() => {}));
