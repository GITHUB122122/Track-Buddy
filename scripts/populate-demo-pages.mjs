// Fills the empty admin fields of two demonstration listings, Bali (destination) and Chopta Tungnath
// Trek, so the client can see every section of both page layouts. Data only: existing fields and
// admin editors, nothing else is read or written. Filled values are never replaced; lists that
// already have items (quick facts, FAQs) only gain the items they lack.
//
//   node --env-file=.env.local scripts/populate-demo-pages.mjs           dry run (read only)
//   node --env-file=.env.local scripts/populate-demo-pages.mjs --apply   write
//
// Deliberately left empty: departures, ratings and reviews (never invented), original prices (no
// invented discounts) and the menu Featured switch (it changes the menu for other listings).
// Sample text is marked provisional on the page; photo names say "Placeholder photo" (shows the
// place) or "Generic placeholder" (a similar landscape), as in scripts/enhance-demo-images.mjs.

import mongoose from "mongoose";

const APPLY = process.argv.includes("--apply");
const DB_NAME = process.env.MONGODB_DB || "tripophile";
const url = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

// Photos viewed before use. Third value: true when the photo shows the named place itself.
const PHOTOS = {
  valleyLight: ["1469474968028-56623f02e42e", "Hazy mountain hills in soft golden light"],
  forestMeadow: ["1426604966848-d7adac402bff", "A grassy mountain meadow with pine trees beside a granite cliff"],
  campfire: ["1478131143081-80f7f84ca84d", "Trekkers around a campfire at a forest campsite"],
  snowTrail: ["1626621341517-bbf3d9990a23", "Trekkers on a snowy ridge above the clouds"],
  hikers: ["1551632811-561732d1e306", "Trekkers walking a mountain trail towards snow capped peaks"],
  sharpPeak: ["1454496522488-7a8e488e8606", "A sharp snow covered Himalayan peak"],
  starryPeaks: ["1519681393784-d120267933ba", "A starry night sky over snowy peaks"],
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
const rows = (prefix, items) => items.map((item, i) => ({ _id: `${prefix}-${i + 1}`, ...item }));

const BALI = {
  collection: "destinations",
  slug: "bali",
  fields: {
    heroAccent: "Bali",
    navTagline: "Temples, rice terraces and island beaches",
    seasons: rows("bali-season", [
      { name: "Dry season", months: "April to October", text: "Sunny days and lower humidity, the most popular time for beaches, island trips and temple visits. July and August are the busiest months.", image: image("tropicalBeach", "bali-season-1") },
      { name: "Wet season", months: "November to March", text: "Short tropical showers, lush green rice fields and fewer visitors. Boat trips can be affected by rough seas on some days.", image: image("riceTerraces", "bali-season-2") },
    ]),
    attractions: rows("bali-attraction", [
      { title: "Ulun Danu Beratan", text: "A lake temple in the cool highlands of Bedugul, framed by mountains and gardens.", image: image("lakeTemple", "bali-attraction-1") },
      { title: "Kelingking Beach", text: "The famous cliff on Nusa Penida that drops to a hidden white sand cove.", image: image("kelingking", "bali-attraction-2") },
      { title: "Tanah Lot", text: "A sea temple on a rock in the waves, best seen as the sun goes down.", image: image("seaTemple", "bali-attraction-3") },
      { title: "Diamond Beach", text: "A quiet beach on Nusa Penida reached by steps cut into the limestone cliff.", image: image("diamondBeach", "bali-attraction-4") },
    ]),
    experiences: rows("bali-experience", [
      { title: "Rice terrace walks", text: "Easy morning walks through the green terraces and villages around Ubud.", image: image("riceTerraces", "bali-experience-1") },
      { title: "Temple visits", text: "Balinese temples, offerings and ceremonies with time to learn the local customs.", image: image("templeFlowers", "bali-experience-2") },
      { title: "Beach days", text: "Free time on the beaches of the south for swimming, surfing lessons or simply relaxing.", image: image("tropicalBeach", "bali-experience-3") },
    ]),
    customSections: rows("bali-section", [
      { heading: "Good to know", body: "Indonesia uses the Indonesian Rupiah, and cards are accepted in most hotels and larger shops. Shoulders and knees should be covered at temples, where a sarong and sash are usually provided or can be rented at the entrance." },
      { heading: "About this sample plan", body: "The itinerary, hotels and price shown on this page are samples for illustration and remain provisional until confirmed. Share your dates and group size and we will prepare a plan with confirmed details." },
    ]),
    seoTitle: "Bali Holiday Package, 6 Days | Tripophile",
    seoDescription: "A sample 6 day Bali plan with Ubud rice terraces, highland lake temples, Nusa Penida and sea temple sunsets. Indicative price, provisional until confirmed.",
    seoImage: "heroImage", // copied from the hero photo
  },
  append: {
    quickFacts: ["label", rows("bali-fact-demo", [
      { icon: "Leaf", label: "Best season", value: "April to October" },
      { icon: "Users", label: "Language", value: "Indonesian and Balinese, English widely spoken" },
      { icon: "MapPinned", label: "Currency", value: "Indonesian Rupiah" },
    ])],
    faqs: ["question", rows("bali-faq-demo", [
      { question: "When is the best time to visit Bali?", answer: "April to October is the dry season and the most popular time. November to March is greener and quieter, with short tropical showers." },
      { question: "What should I wear at temples?", answer: "Cover your shoulders and knees. A sarong and sash are needed at most temples and are usually available at the entrance." },
    ])],
  },
  // Approximate travel times, shown with each day; empty values only.
  days: [{ distance: "About 30 minutes transfer" }, { distance: "About 1 hour 30 minutes drive" }, { distance: "About 1 hour 30 minutes drive", altitude: "About 1,500 m" }, { distance: "About 45 minutes by boat" }, { distance: "About 1 hour drive" }, { distance: "About 30 minutes transfer" }],
};

const CHOPTA = {
  collection: "treks",
  slug: "chopta-tungnath-trek",
  fields: {
    difficulty: "Easy to moderate",
    altitude: "About 13,100 ft",
    season: "March to June and September to December",
    navTagline: "A short walk to the highest Shiva temple",
    gallery: ["hikers", "sharpPeak", "starryPeaks", "campfire"].map((key, i) => image(key, `chopta-tungnath-trek-gallery-${i + 1}`)),
    seoTitle: "Chopta Tungnath Trek, 3 Days | Tripophile",
    seoDescription: "A sample 3 day Chopta Tungnath plan through oak and rhododendron forest to Tungnath temple and the Chandrashila summit. Provisional until confirmed.",
    seoImage: "cover",
  },
  append: {
    faqs: ["question", rows("chopta-tungnath-trek-faq-demo", [
      { question: "Is Tungnath temple open all year?", answer: "The temple usually closes for winter around November and reopens around April or May. The dates are announced each year, so we confirm them when you enquire." },
      { question: "What should I pack?", answer: "Warm layers, a waterproof jacket, comfortable trekking shoes, a cap, sunscreen and a refillable water bottle. A detailed list is shared after booking." },
    ])],
  },
  days: [
    { distance: "About 7 to 8 hours drive", altitude: "About 8,800 ft", image: image("valleyLight", "chopta-tungnath-trek-day-1") },
    { distance: "About 7 km round trip", altitude: "About 13,100 ft", image: image("snowTrail", "chopta-tungnath-trek-day-2") },
    { distance: "About 7 to 8 hours drive", altitude: "About 1,100 ft", image: image("forestMeadow", "chopta-tungnath-trek-day-3") },
  ],
};

const isEmpty = (v) => v == null || (typeof v === "string" && v.trim() === "") || (Array.isArray(v) && v.length === 0);
const describe = (v) => (Array.isArray(v) ? `${v.length} items` : typeof v === "object" ? `photo (${v.name})` : JSON.stringify(v));

async function main() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set. Run with: node --env-file=.env.local scripts/populate-demo-pages.mjs");
  await mongoose.connect(process.env.MONGODB_URI, { dbName: DB_NAME, serverSelectionTimeoutMS: 15000 });
  const db = mongoose.connection.db;
  console.log(`${APPLY ? "APPLYING" : "DRY RUN (read only)"}: fill empty fields of Bali and Chopta Tungnath Trek`);

  for (const plan of [BALI, CHOPTA]) {
    const doc = await db.collection(plan.collection).findOne({ slug: plan.slug });
    if (!doc) {
      console.log(`\n${plan.slug}: not found, skipped`);
      continue;
    }
    const set = {};
    for (const [key, value] of Object.entries(plan.fields)) {
      if (!isEmpty(doc[key])) continue;
      const v = key === "seoImage" ? (doc[value]?.url ? { ...doc[value], id: `demo-${plan.slug}-seo` } : null) : value;
      if (v) set[key] = v;
    }
    for (const [key, [match, items]] of Object.entries(plan.append ?? {})) {
      const have = new Set((doc[key] ?? []).map((r) => String(r?.[match] ?? "").trim().toLowerCase()));
      const add = items.filter((r) => !have.has(r[match].toLowerCase()) && !(doc[key] ?? []).some((x) => x._id === r._id));
      if (add.length) set[key] = [...(doc[key] ?? []), ...add];
    }
    (doc.itinerary ?? []).forEach((day, i) => {
      for (const [k, v] of Object.entries(plan.days[i] ?? {})) {
        const empty = k === "image" ? !day?.image?.url : isEmpty(day?.[k]);
        if (empty) set[`itinerary.${i}.${k}`] = v;
      }
    });

    console.log(`\n${doc.name} (${plan.collection}/${plan.slug}): ${Object.keys(set).length ? `${Object.keys(set).length} fields to fill` : "nothing to fill"}`);
    for (const [k, v] of Object.entries(set)) {
      const added = plan.append?.[k] ? ` (adds ${v.length - (doc[k]?.length ?? 0)} to ${doc[k]?.length ?? 0} existing)` : "";
      console.log(`  ${k.padEnd(22)} ${describe(v)}${added}`);
    }
    if (APPLY && Object.keys(set).length) await db.collection(plan.collection).updateOne({ _id: doc._id }, { $set: { ...set, updatedAt: new Date() } });
  }
  console.log(APPLY ? "\nApplied. Pages show the changes within a minute." : "\nDry run only: nothing was written. Add --apply to write.");
}

main()
  .catch((error) => {
    console.error(`\nFailed: ${error.name?.startsWith("Mongo") ? `${error.name} (is this machine's IP on the Atlas access list?)` : error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect().catch(() => {}));
