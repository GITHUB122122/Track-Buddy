// Adds three original sample tour packages to the Bali destination (admin Packages), published so
// the client can see the package listing, package pages and package enquiries. Prices, hotels and
// itineraries are samples, shown as indicative and provisional on the website until confirmed.
//
//   node --env-file=.env.local scripts/seed-bali-packages.mjs           dry run (read only)
//   node --env-file=.env.local scripts/seed-bali-packages.mjs --apply   write
//
// Safe to repeat: a package whose slug already exists is left exactly as it is (never overwritten),
// so edits made in the admin are kept. Destinations and every other collection are only read.
// Photo names say "Placeholder photo" (shows the place) or "Generic placeholder" (a similar scene).

import mongoose from "mongoose";
import TourPackage from "../models/TourPackage.js";

const APPLY = process.argv.includes("--apply");
const DB_NAME = process.env.MONGODB_DB || "tripophile";
const DESTINATION = "bali";
const url = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

// Photos viewed before use. Third value: true when the photo shows a real Bali location.
const PHOTOS = {
  riceTerraces: ["1555400038-63f5ba517a47", "Green rice terraces among palm trees in Bali", true],
  lakeTemple: ["1604999333679-b86d54738315", "Ulun Danu temple on a highland lake in Bali", true],
  kelingking: ["1539367628448-4bc5c9d171c8", "Kelingking cliff and beach on Nusa Penida", true],
  seaTemple: ["1518548419970-58e3b4079ab2", "A Balinese sea temple at sunset", true],
  diamondBeach: ["1573790387438-4da905039392", "Cliffs above a white sand beach on Nusa Penida", true],
  templeFlowers: ["1544644181-1484b3fdfc62", "A tiered Balinese lake temple behind flowers", true],
  tropicalBeach: ["1617653202545-931490e8d7e7", "A tropical beach with a wooden jetty and turquoise water"],
};
const image = (key, slot) => {
  const [id, alt, place] = PHOTOS[key];
  return { id: `demo-${slot}`, url: url(id), alt, name: place ? "Placeholder photo" : "Generic placeholder" };
};
const rows = (prefix, items) => items.map((item, i) => ({ _id: `${prefix}-${i + 1}`, ...(typeof item === "string" ? { text: item } : item) }));
const days = (slug, list) => list.map(([title, details, photo], i) => ({ _id: `${slug}-day-${i + 1}`, title, details: `<p>${details}</p>`, distance: "", altitude: "", image: photo ? image(photo, `${slug}-day-${i + 1}`) : null }));
const PROVISIONAL = "<p>Prices, hotels and the day plan shown here are samples for illustration and remain provisional until confirmed by the Tripophile team.</p>";
const COMMON_EXCLUSIONS = ["International flights", "Visa fees and the Bali tourist levy", "Travel insurance", "Lunch, dinner and personal expenses unless listed"];
const priceFaq = { question: "Is this price final?", answer: "No. The price shown is indicative and depends on your dates, hotels and group size. We confirm the final price when you enquire." };

const PACKAGES = [
  {
    slug: "bali-highlights-escape",
    name: "Bali Highlights Escape",
    order: 1,
    duration: "5 days, 4 nights",
    route: "2 nights Ubud, 2 nights Seminyak",
    price: 42999,
    cover: "riceTerraces",
    gallery: ["lakeTemple", "seaTemple", "templeFlowers", "tropicalBeach"],
    summary: "A first visit to Bali in five unhurried days: rice terraces and temples around Ubud, then sunsets and beach time in Seminyak.",
    intro: "<p>This plan covers the Bali most travellers picture first. You start inland in Ubud among rice fields, craft villages and temples, then move to the coast for open evenings by the sea in Seminyak.</p>",
    highlights: ["Tegallalang rice terraces and village walks", "Ulun Danu Beratan lake temple", "Sunset at Tanah Lot sea temple", "Free beach time in Seminyak"],
    accommodation: "2 nights in Ubud and 2 nights in Seminyak in 4 star hotels on twin sharing. Final hotels are confirmed on booking.",
    meals: "Daily breakfast. Lunch and dinner at places of your choice.",
    transport: "Private air conditioned car with an English speaking driver for airport transfers and sightseeing.",
    days: [
      ["Arrive in Bali and transfer to Ubud", "Meet your driver at the airport and drive to your hotel in Ubud. The evening is free to explore the town centre."],
      ["Ubud rice terraces and villages", "A morning at the Tegallalang rice terraces, a visit to a traditional village and time at the Ubud art market.", "riceTerraces"],
      ["Bedugul highlands and on to Seminyak", "Drive through the cool highlands to Ulun Danu Beratan on Lake Bratan, then continue to your hotel in Seminyak.", "lakeTemple"],
      ["Seminyak and a Tanah Lot sunset", "A free day for the beach, cafes and shops, followed by an evening visit to the Tanah Lot sea temple at sunset.", "seaTemple"],
      ["Departure", "Breakfast at the hotel and a transfer to the airport for your flight home."],
    ],
    inclusions: ["4 nights hotel stay on twin sharing", "Daily breakfast", "Airport transfers by private car", "Sightseeing as per the itinerary", "Entry tickets to the listed temples"],
    exclusions: COMMON_EXCLUSIONS,
    faqs: [
      priceFaq,
      { question: "Can I change the hotels or add nights?", answer: "Yes. Every package can be adjusted, including the hotel category, the number of nights and the activities." },
      { question: "Which months suit this plan?", answer: "April to October is the dry season and ideal for this plan. It also works from November to March, with short showers on some days." },
    ],
  },
  {
    slug: "bali-nusa-penida-island-hopper",
    name: "Bali and Nusa Penida Island Hopper",
    order: 2,
    duration: "6 days, 5 nights",
    route: "2 nights Ubud, 1 night Nusa Penida, 2 nights Sanur",
    price: 54999,
    cover: "kelingking",
    gallery: ["diamondBeach", "riceTerraces", "tropicalBeach", "lakeTemple"],
    summary: "Six days that pair the green interior around Ubud with a night on Nusa Penida for its cliffs, coves and clear water.",
    intro: "<p>Made for travellers who want more sea than city. After two days inland you take a fast boat to Nusa Penida, stay overnight to see its cliffs without the day trip rush, and finish with easy beach days in Sanur.</p>",
    highlights: ["Kelingking cliff and Diamond Beach on Nusa Penida", "Snorkelling trip in clear island waters", "Ubud rice terraces and markets", "Relaxed beachfront days in Sanur"],
    accommodation: "2 nights in Ubud, 1 night on Nusa Penida and 2 nights in Sanur in 3 and 4 star hotels on twin sharing.",
    meals: "Daily breakfast, plus lunch on the snorkelling day.",
    transport: "Private car on Bali, return fast boat between Sanur and Nusa Penida, and a car with driver on the island.",
    days: [
      ["Arrive in Bali and transfer to Ubud", "Meet your driver at the airport and drive to your hotel in Ubud."],
      ["Ubud rice terraces and markets", "Morning at the rice terraces and an afternoon at the Ubud art market and palace.", "riceTerraces"],
      ["Fast boat to Nusa Penida", "Transfer to Sanur for the fast boat to Nusa Penida, then visit Kelingking and Diamond Beach before checking in.", "kelingking"],
      ["Snorkelling and back to Sanur", "A morning snorkelling trip off the island coast, then a fast boat back to Sanur for the evening.", "diamondBeach"],
      ["Free day in Sanur", "A day at your own pace along the Sanur beachfront path, with optional spa or water activities.", "tropicalBeach"],
      ["Departure", "Breakfast at the hotel and a transfer to the airport."],
    ],
    inclusions: ["5 nights hotel stay on twin sharing", "Daily breakfast and one lunch", "Return fast boat tickets to Nusa Penida", "Shared snorkelling trip with equipment", "Airport transfers and sightseeing by private car"],
    exclusions: [...COMMON_EXCLUSIONS, "Optional water activities"],
    faqs: [
      priceFaq,
      { question: "How long is the boat crossing?", answer: "About 45 minutes each way. Seas can be choppy from November to March, and boat times may change with the weather." },
      { question: "Can Nusa Penida be a day trip instead?", answer: "Yes. It can be done as a day trip from Sanur, which keeps every night on Bali." },
    ],
  },
  {
    slug: "romantic-bali-honeymoon",
    name: "Romantic Bali Honeymoon",
    order: 3,
    duration: "7 days, 6 nights",
    route: "3 nights Ubud, 3 nights Jimbaran",
    price: 69999,
    cover: "seaTemple",
    gallery: ["templeFlowers", "lakeTemple", "tropicalBeach", "riceTerraces"],
    summary: "A slower week for two, with a pool villa in Ubud, temple visits, a candlelit beach dinner and quiet days by the sea.",
    intro: "<p>This plan leaves plenty of time to simply enjoy being away. Three nights in a private pool villa in Ubud are followed by three nights on the beach at Jimbaran, with a few special moments planned along the way.</p>",
    highlights: ["Private pool villa stay in Ubud", "Candlelit seafood dinner on Jimbaran beach", "Sunset at a Balinese sea temple", "Couple's spa session"],
    accommodation: "3 nights in a private pool villa in Ubud and 3 nights in a beach resort in Jimbaran on double sharing.",
    meals: "Daily breakfast, one floating breakfast in the villa and one candlelit dinner.",
    transport: "Private air conditioned car with driver for all transfers and sightseeing.",
    days: [
      ["Arrive and settle into your Ubud villa", "A private transfer from the airport to your pool villa, with the rest of the day to relax."],
      ["Ubud at your own pace", "A floating breakfast in the villa, then temple visits and a walk through the rice fields.", "templeFlowers"],
      ["Highland lakes and temples", "A scenic drive to the lake temples of the Bedugul highlands, returning to Ubud for the evening.", "lakeTemple"],
      ["Transfer to Jimbaran and spa time", "Drive to your beach resort in Jimbaran and enjoy a 60 minute couple's spa session.", "tropicalBeach"],
      ["Sea temple sunset", "A free morning, then an evening visit to a sea temple to watch the sun go down.", "seaTemple"],
      ["Beach day and candlelit dinner", "A day on the beach, ending with a candlelit seafood dinner on the sand."],
      ["Departure", "Breakfast at the resort and a private transfer to the airport."],
    ],
    inclusions: ["6 nights stay on double sharing", "Daily breakfast and one floating breakfast", "One candlelit beach dinner", "One 60 minute couple's spa session", "Airport transfers and sightseeing by private car"],
    exclusions: COMMON_EXCLUSIONS,
    faqs: [
      priceFaq,
      { question: "Can the villa or resort be upgraded?", answer: "Yes. Share your preferences and budget and we will suggest suitable upgrades." },
      { question: "Is this plan only for honeymooners?", answer: "No. It suits any couple looking for a slower and more private trip." },
    ],
  },
];

const toDoc = (p) => ({
  name: p.name,
  slug: p.slug,
  destination: DESTINATION,
  status: "Published",
  order: p.order,
  duration: p.duration,
  route: p.route,
  price: p.price,
  priceIndicative: true,
  provisional: true,
  cover: image(p.cover, `${p.slug}-cover`),
  gallery: p.gallery.map((key, i) => image(key, `${p.slug}-gallery-${i + 1}`)),
  summary: p.summary,
  introduction: p.intro + PROVISIONAL,
  highlights: rows(`${p.slug}-highlight`, p.highlights),
  accommodation: p.accommodation,
  meals: p.meals,
  transport: p.transport,
  itinerary: days(p.slug, p.days),
  inclusions: rows(`${p.slug}-inclusion`, p.inclusions),
  exclusions: rows(`${p.slug}-exclusion`, p.exclusions),
  faqs: rows(`${p.slug}-faq`, p.faqs),
  seoTitle: `${p.name}, ${p.duration.split(",")[0].replace(/^(\d+) days/, "$1 Days")} | Tripophile`,
  seoDescription: `${p.summary.slice(0, 120).replace(/\s+\S*$/, "")}. Indicative price, provisional until confirmed.`,
  sample: "bali-packages",
  importKey: `sample:package:${p.slug}`,
});

async function main() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set. Run with: node --env-file=.env.local scripts/seed-bali-packages.mjs");
  await mongoose.connect(process.env.MONGODB_URI, { dbName: DB_NAME, serverSelectionTimeoutMS: 15000 });
  console.log(`${APPLY ? "APPLYING" : "DRY RUN (read only)"}: sample Bali tour packages`);

  const destination = await mongoose.connection.db.collection("destinations").findOne({ slug: DESTINATION }, { projection: { name: 1, status: 1 } });
  if (!destination) throw new Error(`Destination "${DESTINATION}" not found; nothing to do.`);
  console.log(`Destination: ${destination.name} (${destination.status})`);

  if (APPLY) await TourPackage.init(); // creates the unique slug index on first use
  const existing = new Set((await TourPackage.find({ slug: { $in: PACKAGES.map((p) => p.slug) } }).select("slug").lean()).map((d) => d.slug));
  for (const p of PACKAGES) {
    if (existing.has(p.slug)) {
      console.log(`  keep   ${p.slug} (already exists, not changed)`);
      continue;
    }
    const doc = toDoc(p);
    console.log(`  add    ${p.slug}: ${p.name}, ${p.duration}, ₹${p.price.toLocaleString("en-IN")} indicative, ${doc.itinerary.length} days, ${doc.gallery.length} gallery photos`);
    if (APPLY) await TourPackage.create(doc);
  }
  console.log(APPLY ? "\nApplied. Pages show the packages within a minute." : "\nDry run only: nothing was written. Add --apply to write.");
}

main()
  .catch((error) => {
    console.error(`\nFailed: ${error.name?.startsWith("Mongo") ? `${error.name} (is this machine's IP on the Atlas access list?)` : error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect().catch(() => {}));
