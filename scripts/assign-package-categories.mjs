// Assigns travel categories (Explore Packages tabs) to the sample tour packages.
//
//   node --env-file=.env.local scripts/assign-package-categories.mjs           (dry run, read only)
//   node --env-file=.env.local scripts/assign-package-categories.mjs --apply   (writes)
//
// Only sample packages (seed-bali-packages.mjs, seed-destination-packages.mjs) whose categories are still
// empty are updated, so categories ticked in the admin are never overwritten and a rerun changes nothing.
// Domestic or International follows the destination's menu category (Pilgrimage destinations are in
// India). The other categories are suitability suggestions for the sample plans, editable in the admin.

import mongoose from "mongoose";
import TourPackage from "../models/TourPackage.js";

const APPLY = process.argv.includes("--apply");
const DB_NAME = process.env.MONGODB_DB || "tripophile";

const PILGRIMAGE_DESTINATIONS = new Set(["char-dham", "do-dham", "adi-kailash"]);
const PICKS = {
  pilgrimage: ["niti-valley-with-badrinath-and-mana"],
  honeymoon: [
    "romantic-bali-honeymoon",
    "kashmir-honeymoon-with-houseboat-stay",
    "maldives-overwater-villa-honeymoon",
    "maldives-beach-villa-escape",
    "south-goa-couples-getaway",
    "srinagar-houseboat-weekend",
    "udaipur-lakes-weekend",
  ],
  family: [
    "malaysia-family-holiday-with-genting",
    "char-dham-comfort-yatra",
    "bali-highlights-escape",
    "goa-beach-break",
    "north-and-south-goa-explorer",
    "jibhi-and-tirthan-riverside-retreat",
    "kashmir-valley-classic",
    "meghalaya-highlights",
    "sikkim-and-darjeeling",
    "kathmandu-and-pokhara-discovery",
    "udaipur-and-mount-abu",
    "maldives-local-island-stay",
    "hanoi-and-ha-long-bay-short-break",
    "darma-valley-homestay-escape",
    "spiti-homestays-and-villages",
  ],
  // Itineraries that suit travelling as a group; no fixed departures are implied.
  "group-tours": [
    "leh-ladakh-classic-circuit",
    "ladakh-with-tso-moriri",
    "spiti-valley-circuit-from-manali",
    "shimla-to-manali-via-spiti",
    "darma-valley-panchachuli-base-camp",
    "darma-and-munsiyari-circuit",
    "niti-valley-road-trip",
    "meghalaya-and-kaziranga",
    "gangtok-and-north-sikkim",
    "poon-hill-trek-from-pokhara",
    "vietnam-north-to-south",
    "bali-nusa-penida-island-hopper",
  ],
};
const ORDER = ["group-tours", "honeymoon", "family", "domestic", "international", "pilgrimage"];

function categoriesFor(pkg, navCategory) {
  const set = new Set();
  const pilgrimage = PILGRIMAGE_DESTINATIONS.has(pkg.destination) || navCategory === "Pilgrimage";
  set.add(navCategory === "International" || navCategory === "Beyond Borders" ? "international" : "domestic");
  if (pilgrimage) set.add("pilgrimage").add("group-tours"); // yatras are usually made in groups
  for (const [category, slugs] of Object.entries(PICKS)) if (slugs.includes(pkg.slug)) set.add(category);
  return ORDER.filter((c) => set.has(c));
}

async function main() {
  await mongoose.connect(process.env.MONGODB_URI, { dbName: DB_NAME, serverSelectionTimeoutMS: 15000 });
  console.log(APPLY ? "APPLYING" : "DRY RUN (read only)");
  const destinations = await mongoose.connection.db.collection("destinations").find({}, { projection: { slug: 1, navCategory: 1 } }).toArray();
  const nav = new Map(destinations.map((d) => [d.slug, d.navCategory]));
  const packages = await TourPackage.find({}, { slug: 1, destination: 1, categories: 1, sample: 1 }).lean();

  const known = new Set(Object.values(PICKS).flat());
  const missing = [...known].filter((slug) => !packages.some((p) => p.slug === slug));
  if (missing.length) console.log(`Note: not found, skipped: ${missing.join(", ")}`);

  const counts = { updated: 0, kept: 0, notSample: 0 };
  const tally = Object.fromEntries(ORDER.map((c) => [c, 0]));
  for (const pkg of packages) {
    if (!pkg.sample) {
      counts.notSample++;
      continue;
    }
    if (pkg.categories?.length) {
      counts.kept++;
      continue;
    }
    if (!nav.has(pkg.destination)) {
      console.log(`  skip ${pkg.slug}: destination ${pkg.destination || "(none)"} not found`);
      continue;
    }
    const categories = categoriesFor(pkg, nav.get(pkg.destination));
    categories.forEach((c) => tally[c]++);
    console.log(`  ${pkg.slug}: ${categories.join(", ")}`);
    // Guarded on empty categories, so an admin edit made meanwhile is not overwritten.
    if (APPLY) await TourPackage.updateOne({ _id: pkg._id, $or: [{ categories: { $exists: false } }, { categories: { $size: 0 } }] }, { $set: { categories } });
    counts.updated++;
  }
  console.log(`${APPLY ? "Updated" : "Would update"} ${counts.updated}; kept ${counts.kept} with categories; ${counts.notSample} non sample packages untouched.`);
  console.log(`Per category: ${ORDER.map((c) => `${c} ${tally[c]}`).join(", ")}`);
  console.log(APPLY ? "Applied. The Explore Packages page shows them within a minute." : "Dry run only: nothing was written. Add --apply to write.");
}

main()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect().catch(() => {}));
