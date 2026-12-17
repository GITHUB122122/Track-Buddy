// Replaces the published trek and destination catalogue with the listings below.
//
//   npm run update-catalogue              dry run (default): reads MongoDB, prints the plan, writes nothing
//   npm run update-catalogue -- --apply   applies the plan
//
// Idempotent: listings are matched by slug, so a second run reports everything as unchanged.
// Existing records are reused and their valid content is kept: covers, summaries, categories,
// durations and confirmed prices are only filled in when empty. Sample prices, discounts and ratings
// from the original import (sample "Sample price") are cleared. Listings without a price then get an
// indicative demonstration price (INDICATIVE_PRICES, flagged priceIndicative); manual prices are kept.
// Listings that are not in the catalogue are set to Draft (unpublished); nothing is deleted.
// Destinations saved with the earlier menu categories (India, Beyond Borders) are moved to
// Domestic and International. Departures, enquiries, reviews and all other collections are untouched.

import mongoose from "mongoose";
import { images } from "@/data/site";
import Trek from "../models/Trek.js";
import Destination from "../models/Destination.js";
import { SAMPLE_FAQS, SAMPLE_INCLUSIONS, SAMPLE_PACKAGES, sampleOverview } from "./data/sample-packages.mjs";

const APPLY = process.argv.includes("--apply");
const DB_NAME = process.env.MONGODB_DB || "tripophile";
const started = Date.now();

/* Placeholder photos: the shared library (data/site.js) and a few checked Unsplash photos.
   Replace them in the admin when real photos are available. */
const unsplash = (id, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const FALLBACK = "/images/shared/fallback.svg";
const photo = (key, url, alt) => ({ id: `catalogue-${key}`, url, alt, name: "Placeholder photo" });
const P = Object.fromEntries(
  Object.entries({
    peakClouds: [images.peakClouds, "Mountain peaks rising above the clouds"],
    valleyLight: [images.valleyLight, "Hazy mountain hills in soft golden light"],
    alpineLake: [images.alpineLake, "A calm alpine lake below forested mountains"],
    sharpPeak: [images.sharpPeak, "A sharp snow covered Himalayan peak"],
    summit: [images.summit, "Snowy summit ridges under a clear sky"],
    snowTrail: [unsplash("photo-1626621341517-bbf3d9990a23"), "Trekkers on a snowy ridge above the clouds"],
    mountainRoad: [images.mountainRoad, "A road winding through high mountain country"],
    starryPeaks: [images.starryPeaks, "Mountain peaks under a starry night sky"],
    himalayaRange: [images.himalayaRange, "Snow covered Himalayan range in evening light"],
    hero: [images.hero, "Snow capped mountain range above a valley"],
    lakeView: [images.lakeView, "A mountain lake with peaks in the distance"],
    houseboats: [unsplash("photo-1595815771614-ade9d652a65d"), "Wooden houseboats on a lake below snowy mountains"],
    kashmirMeadow: [unsplash("photo-1598091383021-15ddea10925d"), "A horse grazing in a green meadow below snowy peaks"],
    river: [unsplash("photo-1609920658906-8223bd289001"), "A clear mountain river flowing through a pine valley"],
    beach: [unsplash("photo-1512343879784-a960bf40e7f2"), "A palm lined beach with turquoise water"],
    baliTemple: [unsplash("photo-1537996194471-e657df975ab4"), "A tiered temple reflected in a calm lake"],
    halongBay: [unsplash("photo-1528127269322-539801943592"), "Boats among limestone islands in a green bay"],
    kualaLumpur: [unsplash("photo-1596422846543-75c6fc197f07"), "City towers lit up at dusk"],
    nepalStupa: [unsplash("photo-1544735716-392fe2489ffa"), "A white stupa on a trail below snowy Himalayan peaks"],
    maldives: [unsplash("photo-1514282401047-d79a71a590e8"), "Overwater villas on a turquoise lagoon"],
    fallback: [FALLBACK, "Placeholder image"],
  }).map(([key, [url, alt]]) => [key, photo(key, url, alt)])
);

/* Treks. `slug` is the record to use (existing slugs are kept, so current links keep working). */
const TREKS = [
  { name: "Chopta Tungnath Trek", slug: "chopta-tungnath-trek", region: "Uttarakhand", location: "Chopta, Rudraprayag", duration: "3 days, 2 nights", categories: ["weekend-treks", "meadow-trails"], cover: P.peakClouds,
    summary: "A short Himalayan walk through rhododendron forest to Tungnath, the highest Shiva temple in the world, with a climb to Chandrashila for wide views of the Garhwal range." },
  { name: "Nag Tibba", slug: "nag-tibba-trek", region: "Uttarakhand", location: "Pantwari, Tehri Garhwal", duration: "2 days, 1 night", categories: ["weekend-treks", "forest-trails"],
    summary: "A weekend trek to the highest point of the Mussoorie range, with oak forest, open campsites and views of the Bandarpoonch peaks." },
  { name: "Khaliya Top", slug: "khaliya-top", region: "Uttarakhand", location: "Munsiyari, Pithoragarh", duration: "3 days, 2 nights", categories: ["weekend-treks", "meadow-trails"], cover: P.valleyLight,
    summary: "A quiet trail above Munsiyari that climbs through forest to open meadows facing the Panchachuli peaks." },
  { name: "Kuari Pass", slug: "kuari-pass-trek", region: "Uttarakhand", location: "Joshimath, Chamoli", duration: "6 days, 5 nights", categories: ["winter-treks", "valley-experiences"],
    summary: "A classic Garhwal trail through oak and rhododendron forest to a high pass with close views of Nanda Devi and Dronagiri." },
  { name: "Kedarkantha", slug: "kedarkantha-trek", region: "Uttarakhand", location: "Sankri, Uttarkashi", duration: "6 days, 5 nights", categories: ["winter-treks", "forest-trails"],
    summary: "A popular winter summit trek from Sankri through pine forest and snowy clearings, ending in a sunrise climb above the Garhwal Himalaya." },
  { name: "Brahmatal", slug: "brahmatal-trek", region: "Uttarakhand", location: "Lohajung, Chamoli", duration: "6 days, 5 nights", categories: ["winter-treks", "forest-trails"],
    summary: "A winter trek to a frozen alpine lake and snowy ridges, with views of Mount Trishul and Nanda Ghunti along the way." },
  { name: "Gulabi Kantha Trek", slug: "gulabi-kantha-trek", region: "Uttarakhand", location: "Agoda, Uttarkashi", duration: "5 days, 4 nights", categories: ["winter-treks", "meadow-trails"], cover: P.snowTrail,
    summary: "A lesser known trail through forest and wide meadows to a high ridge with views of the Bandarpoonch and Gangotri peaks." },
  // The admin created "Har ki doon" record (own photo and price) is kept; the imported duplicate is unpublished.
  { name: "Har Ki Dun", slug: "har-ki-doon", region: "Uttarakhand", location: "Sankri, Uttarkashi", duration: "7 days, 6 nights", categories: ["valley-experiences", "forest-trails"], cover: P.himalayaRange,
    summary: "A valley trek past old wooden villages and pine forest to a wide meadow below the Swargarohini peaks." },
  { name: "Valley of Flowers", slug: "valley-of-flowers-trek", region: "Uttarakhand", location: "Govindghat, Chamoli", duration: "6 days, 5 nights", categories: ["meadow-trails", "valley-experiences"],
    summary: "A monsoon trek into a UNESCO listed valley of alpine flowers, with a walk to the high lake of Hemkund Sahib." },
  { name: "Kareri Lake", slug: "kareri-lake", region: "Himachal Pradesh", location: "Kareri, Kangra", duration: "3 days, 2 nights", categories: ["weekend-treks", "forest-trails"], cover: P.alpineLake,
    summary: "A short trek above Dharamshala that follows a mountain stream through oak forest to a clear glacial lake in the Dhauladhar range." },
  { name: "Hampta Pass", slug: "hampta-pass", region: "Himachal Pradesh", location: "Manali, Kullu", duration: "5 days, 4 nights", categories: ["valley-experiences", "meadow-trails"], cover: P.sharpPeak,
    summary: "A crossover trek from the green Kullu valley over a high pass into the stark landscape of Lahaul." },
  { name: "Beas Kund", slug: "beas-kund", region: "Himachal Pradesh", location: "Solang, Manali", duration: "4 days, 3 nights", categories: ["meadow-trails", "valley-experiences"], cover: P.summit,
    summary: "A short alpine trek from Solang to the glacial source of the Beas river, below the Hanuman Tibba peaks." },
];

/* Destinations: navCategory is the Destinations menu column. */
const DESTINATIONS = [
  { name: "Spiti Valley", slug: "spiti-valley", navCategory: "Domestic", region: "Himachal Pradesh", location: "Lahaul and Spiti, Himachal Pradesh", heroImage: P.mountainRoad, navFeatured: true, navTagline: "High monasteries and cold desert valleys",
    summary: "A cold desert valley of ancient monasteries, high villages and wide river plains in the trans Himalaya." },
  { name: "Leh Ladakh", slug: "leh-ladakh", navCategory: "Domestic", region: "Ladakh", location: "Leh, Ladakh", heroImage: P.starryPeaks,
    summary: "High passes, turquoise lakes and Buddhist monasteries across the rugged landscape of Ladakh." },
  { name: "Srinagar", slug: "srinagar", navCategory: "Domestic", region: "Jammu and Kashmir", location: "Srinagar, Jammu and Kashmir", heroImage: P.houseboats,
    summary: "Houseboats on Dal Lake, Mughal gardens and shikara rides in the summer capital of Jammu and Kashmir." },
  { name: "Kashmir", slug: "kashmir", navCategory: "Domestic", region: "Jammu and Kashmir", location: "Kashmir Valley, India", heroImage: P.kashmirMeadow,
    summary: "Alpine meadows, pine valleys and snowy peaks across Gulmarg, Pahalgam and Sonamarg." },
  { name: "Goa", slug: "goa", navCategory: "Domestic", region: "Goa", location: "Western coast, India", heroImage: P.beach,
    summary: "Golden beaches, Portuguese heritage and relaxed coastal villages on the western coast of India." },
  { name: "Udaipur", slug: "udaipur", navCategory: "Domestic", region: "Rajasthan", location: "Udaipur, Rajasthan", heroImage: P.fallback,
    summary: "The City of Lakes, known for its palaces, lakeside ghats and Rajput heritage." },
  { name: "Jodhpur", slug: "jodhpur", navCategory: "Domestic", region: "Rajasthan", location: "Jodhpur, Rajasthan", heroImage: P.fallback,
    summary: "The Blue City of Rajasthan, watched over by Mehrangarh Fort at the edge of the Thar Desert." },
  { name: "Jibhi & Tirthan", slug: "jibhi-and-tirthan", navCategory: "Domestic", region: "Himachal Pradesh", location: "Kullu, Himachal Pradesh", heroImage: P.river,
    summary: "Quiet riverside villages, wooden homestays and forest walks near the Great Himalayan National Park." },
  { name: "Sikkim", slug: "sikkim", navCategory: "Domestic", region: "Sikkim", location: "North East India", heroImage: P.peakClouds,
    summary: "Monasteries, high lakes and views of Kanchenjunga in the eastern Himalaya." },
  { name: "Meghalaya", slug: "meghalaya", navCategory: "Domestic", region: "Meghalaya", location: "North East India", heroImage: P.valleyLight,
    summary: "Living root bridges, waterfalls and misty hills in the abode of the clouds." },
  { name: "Darma Valley", slug: "darma-valley", navCategory: "Domestic", region: "Uttarakhand", location: "Pithoragarh, Uttarakhand", heroImage: P.summit,
    summary: "A remote valley in eastern Kumaon with traditional villages and close views of the Panchachuli peaks." },
  { name: "Niti Valley", slug: "niti-valley", navCategory: "Domestic", region: "Uttarakhand", location: "Chamoli, Uttarakhand", heroImage: P.himalayaRange,
    summary: "A high and remote valley near the Tibet border, with old Bhotia villages and stark mountain scenery." },
  { name: "Bali", slug: "bali", navCategory: "International", region: "Indonesia", location: "Bali, Indonesia", heroImage: P.baliTemple,
    summary: "Temples, rice terraces and beaches on the Island of the Gods." },
  { name: "Vietnam", slug: "vietnam", navCategory: "International", region: "Southeast Asia", location: "Vietnam", heroImage: P.halongBay,
    summary: "Limestone bays, lively cities and mountain rice terraces from Hanoi to Ho Chi Minh City." },
  { name: "Malaysia", slug: "malaysia", navCategory: "International", region: "Southeast Asia", location: "Malaysia", heroImage: P.kualaLumpur,
    summary: "Modern Kuala Lumpur, tropical islands and rainforest highlands in Southeast Asia." },
  { name: "Nepal", slug: "nepal", navCategory: "International", region: "Himalaya", location: "Nepal", heroImage: P.nepalStupa,
    summary: "Himalayan trails, old temples and mountain towns, from Kathmandu to the Everest and Annapurna regions." },
  { name: "Maldives", slug: "maldives", navCategory: "International", region: "Indian Ocean", location: "Maldives", heroImage: P.maldives,
    summary: "Coral islands, clear lagoons and overwater villas in the Indian Ocean." },
  { name: "Char Dham", slug: "char-dham", navCategory: "Pilgrimage", region: "Uttarakhand", location: "Garhwal, Uttarakhand", heroImage: P.hero,
    summary: "The pilgrimage to Yamunotri, Gangotri, Kedarnath and Badrinath in the Garhwal Himalaya." },
  { name: "Do Dham", slug: "do-dham", navCategory: "Pilgrimage", region: "Uttarakhand", location: "Garhwal, Uttarakhand", heroImage: P.lakeView,
    summary: "A shorter pilgrimage to the sacred shrines of Kedarnath and Badrinath." },
  { name: "Adi Kailash", slug: "adi-kailash", navCategory: "Pilgrimage", region: "Uttarakhand", location: "Pithoragarh, Uttarakhand", heroImage: P.sharpPeak,
    summary: "A remote Himalayan pilgrimage in Kumaon to Adi Kailash and the sacred Parvati Kund." },
];

/* Indicative demonstration prices per person (₹), set only where a listing has no price and marked
   priceIndicative until the client confirms them. Har Ki Dun keeps its manually entered price. */
const INDICATIVE_PRICES = {
  "chopta-tungnath-trek": 6999, "nag-tibba-trek": 4999, "khaliya-top": 7499, "kuari-pass-trek": 10999,
  "kedarkantha-trek": 8999, "brahmatal-trek": 9999, "gulabi-kantha-trek": 9499, "valley-of-flowers-trek": 12499,
  "kareri-lake": 6499, "hampta-pass": 9999, "beas-kund": 7999,
  "spiti-valley": 18999, "leh-ladakh": 22999, srinagar: 14999, kashmir: 19999, goa: 12999, udaipur: 11999,
  jodhpur: 10999, "jibhi-and-tirthan": 9999, sikkim: 21999, meghalaya: 20999, "darma-valley": 17999,
  "niti-valley": 16999, bali: 54999, vietnam: 59999, malaysia: 49999, nepal: 34999, maldives: 79999,
  "char-dham": 24999, "do-dham": 16999, "adi-kailash": 27999,
};
/** Adds the indicative price to `want` when the listing has no price after the other changes. */
function fillIndicativePrice(doc, want, field, slug) {
  const current = field in want ? want[field] : doc[field];
  if (Number(current) > 0 || !INDICATIVE_PRICES[slug]) return;
  want[field] = INDICATIVE_PRICES[slug];
  want.priceIndicative = true;
}

const LEGACY_CATEGORY = { India: "Domestic", "Beyond Borders": "International" };
const empty = (v) => v == null || v === "" || (Array.isArray(v) && v.length === 0) || (typeof v === "object" && !Array.isArray(v) && !v.url);
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
// Earlier items get later timestamps, so "newest first" lists follow the catalogue order.
const stamp = (index) => new Date(started - index * 60_000);

function diff(doc, want) {
  const plain = doc.toObject();
  return Object.fromEntries(Object.entries(want).filter(([k, v]) => !same(plain[k], v)).map(([k, v]) => [k, [plain[k], v]]));
}

const noText = (html) => !String(html ?? "").replace(/<[^>]*>/g, "").trim();

/* Sample package content (scripts/data/sample-packages.mjs), filled only into empty fields. The
   introduction written by an earlier run of this script (OLD_INTRO) is replaced, admin text never is.
   Filling the itinerary also marks the listing provisional, so the page shows a provisional note. */
const OLD_INTRO = /shared on request\. Contact the Tripophile team to plan your dates and group size/;
const textRows = (slug, key, list) => list.map((text, i) => ({ _id: `${slug}-${key}-${i + 1}`, text }));
function packageFields(current, item, kind) {
  const sample = SAMPLE_PACKAGES[item.slug];
  if (!sample) return {};
  const want = {};
  if (kind !== "trek" && empty(current.duration) && sample.duration) want.duration = sample.duration;
  const duration = String(want.duration ?? current.duration ?? item.duration ?? "").replace(",", "");
  if (noText(current.introduction) || OLD_INTRO.test(current.introduction ?? "")) want.introduction = sampleOverview(item.name, duration);
  if (empty(current.highlights)) want.highlights = textRows(item.slug, "highlight", sample.highlights);
  if (empty(current.itinerary)) {
    want.itinerary = sample.days.map(([title, details], i) => ({ _id: `${item.slug}-day-${i + 1}`, title, details: `<p>${details}</p>`, distance: "", altitude: "", image: null }));
    want.provisional = true;
  }
  const extras = SAMPLE_INCLUSIONS[kind];
  if (empty(current.inclusions)) want.inclusions = textRows(item.slug, "inclusion", extras.inclusions);
  if (empty(current.exclusions)) want.exclusions = textRows(item.slug, "exclusion", extras.exclusions);
  if (empty(current.faqs))
    want.faqs = SAMPLE_FAQS[kind].map((f, i) => ({ _id: `${item.slug}-faq-${i + 1}`, question: f.question.replaceAll("{name}", item.name), answer: f.answer.replaceAll("{name}", item.name) }));
  return want;
}

/* What should change on an existing trek, as { field: [before, after] }. */
function trekChanges(doc, item) {
  const want = { name: item.name, region: item.region, status: "Published" };
  for (const key of ["location", "duration", "summary", "categories"]) if (empty(doc[key])) want[key] = item[key];
  if (empty(doc.cover) && item.cover) want.cover = item.cover;
  // Imported placeholder prices, discounts and ratings are not real data.
  if (doc.sample === "Sample price") Object.assign(want, { price: null, originalPrice: null, rating: null, reviewCount: null, sample: null });
  fillIndicativePrice(doc, want, "price", item.slug);
  Object.assign(want, packageFields(doc.toObject(), item, "trek"));
  return diff(doc, want);
}

function destinationChanges(doc, item) {
  const want = { name: item.name, navCategory: item.navCategory, status: "Published" };
  for (const key of ["region", "location", "summary"]) if (empty(doc[key])) want[key] = item[key];
  if (empty(doc.heroImage)) want.heroImage = item.heroImage;
  // Required by the admin to publish; the same text the page shows when the heading is empty.
  if (empty(doc.heroHeading)) want.heroHeading = `Explore ${item.name}`;
  fillIndicativePrice(doc, want, "heroPrice", item.slug);
  Object.assign(want, packageFields(doc.toObject(), item, item.navCategory));
  return diff(doc, want);
}

const newTrek = (item, index) => ({
  name: item.name, slug: item.slug, region: item.region, location: item.location, duration: item.duration,
  summary: item.summary, ...packageFields({}, item, "trek"), categories: item.categories, cover: item.cover,
  price: INDICATIVE_PRICES[item.slug] ?? null, priceIndicative: !!INDICATIVE_PRICES[item.slug], order: index,
  status: "Published", importKey: `catalogue:trek:${item.slug}`,
});

const newDestination = (item) => ({
  name: item.name, slug: item.slug, region: item.region, location: item.location, navCategory: item.navCategory,
  navFeatured: !!item.navFeatured, navTagline: item.navTagline ?? "", heroImage: item.heroImage, heroHeading: `Explore ${item.name}`,
  heroSubtitle: item.summary, heroCta: "Enquire Now", ...packageFields({}, item, item.navCategory),
  heroPrice: INDICATIVE_PRICES[item.slug] ?? null, priceIndicative: !!INDICATIVE_PRICES[item.slug], summary: item.summary,
  quickFacts: [
    { _id: `${item.slug}-region`, icon: "MapPin", label: "Region", value: item.location },
    { _id: `${item.slug}-type`, icon: "Compass", label: "Category", value: item.navCategory },
  ],
  status: "Published", importKey: `catalogue:destination:${item.slug}`,
});

async function plan(label, Model, catalogue, changesOf, build) {
  const docs = await Model.find();
  const bySlug = new Map(docs.map((d) => [d.slug, d]));
  const slugs = new Set(catalogue.map((c) => c.slug));
  const result = { label, add: [], update: [], unchanged: [], unpublish: [], recategorise: [] };

  for (const [index, item] of catalogue.entries()) {
    const doc = bySlug.get(item.slug);
    if (!doc) {
      const fresh = new Model(build(item, index));
      await fresh.validate();
      result.add.push({ item, doc: fresh, index });
      continue;
    }
    const changes = changesOf(doc, item);
    if (!Object.keys(changes).length) result.unchanged.push({ item, doc });
    else {
      for (const [k, [, v]] of Object.entries(changes)) doc.set(k, v);
      await doc.validate();
      result.update.push({ item, doc, changes });
    }
  }
  for (const doc of docs.filter((d) => !slugs.has(d.slug))) {
    if (doc.status === "Published") result.unpublish.push({ doc });
    if (LEGACY_CATEGORY[doc.navCategory]) result.recategorise.push({ doc, to: LEGACY_CATEGORY[doc.navCategory] });
  }
  return result;
}

const short = (v) => {
  const text = v && typeof v === "object" && !Array.isArray(v) ? (v.url ?? JSON.stringify(v)) : JSON.stringify(v);
  return String(text).length > 70 ? `${String(text).slice(0, 67)}...` : text;
};

function report(r) {
  console.log(`\n=== ${r.label}`);
  console.log(`\nADD (${r.add.length})`);
  for (const { item } of r.add) console.log(`  + ${item.name.padEnd(22)} /${item.slug}  [${item.region}${item.navCategory ? `, ${item.navCategory}` : ""}]  price: ${INDICATIVE_PRICES[item.slug] ? `₹${INDICATIVE_PRICES[item.slug]} (indicative)` : "Price on request"}`);
  console.log(`\nUPDATE (${r.update.length})`);
  for (const { item, changes } of r.update) {
    console.log(`  ~ ${item.name.padEnd(22)} /${item.slug}`);
    for (const [k, [a, b]] of Object.entries(changes)) console.log(`      ${k.padEnd(13)} ${short(a)}  ->  ${short(b)}`);
  }
  console.log(`\nUNCHANGED (${r.unchanged.length})${r.unchanged.length ? ": " + r.unchanged.map((u) => u.item.slug).join(", ") : ""}`);
  console.log(`\nUNPUBLISH to Draft (${r.unpublish.length})`);
  for (const { doc } of r.unpublish) console.log(`  - ${doc.name.padEnd(22)} /${doc.slug}  [${doc.region}]`);
  if (r.recategorise.length) {
    console.log(`\nMENU CATEGORY of unlisted records (${r.recategorise.length})`);
    for (const { doc, to } of r.recategorise) console.log(`  * ${doc.name.padEnd(22)} ${doc.navCategory} -> ${to}`);
  }
}

async function apply(r, Model) {
  for (const { doc, index } of r.add) {
    const record = doc.toObject();
    record.createdAt = record.updatedAt = stamp(index);
    // Insert only while the slug is still free (safe if two runs overlap).
    await Model.collection.updateOne({ slug: record.slug }, { $setOnInsert: record }, { upsert: true });
  }
  for (const { doc } of r.update) await doc.save();
  for (const { doc } of r.unpublish) await Model.updateOne({ _id: doc._id }, { $set: { status: "Draft" } });
  for (const { doc, to } of r.recategorise) await Model.updateOne({ _id: doc._id }, { $set: { navCategory: to } });
}

async function main() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set. Run with: npm run update-catalogue");
  await mongoose.connect(process.env.MONGODB_URI, { dbName: DB_NAME, serverSelectionTimeoutMS: 10000 });
  console.log(`${APPLY ? "APPLYING" : "DRY RUN (read only)"}: catalogue update for the "${DB_NAME}" database`);

  const treks = await plan("Treks", Trek, TREKS, trekChanges, newTrek);
  const destinations = await plan("Destinations", Destination, DESTINATIONS, destinationChanges, newDestination);
  report(treks);
  report(destinations);

  console.log(`\nCatalogue: ${TREKS.length} treks + ${DESTINATIONS.length} destinations = ${TREKS.length + DESTINATIONS.length} listings.`);
  if (!APPLY) {
    console.log("Dry run only: nothing was written. Run `npm run update-catalogue -- --apply` to apply.");
    return;
  }
  await apply(treks, Trek);
  await apply(destinations, Destination);
  console.log("Applied. The website shows the new catalogue within a minute (cache safety net).");
}

main()
  .catch((error) => {
    console.error(`\nCatalogue update failed: ${error.name?.startsWith("Mongo") ? error.name : error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect().catch(() => {}));
