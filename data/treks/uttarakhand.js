// Built in content for the Uttarakhand trekking page (/treks/uttarakhand), in the same shape as a
// Trek Regions record in the admin (models/TrekRegion.js). The page is rendered by the shared
// template (data/treks/template.js). A published Trek Regions record for Uttarakhand replaces this.
//
// EDITORIAL DRAFT: the descriptions and photo choices below are initial editorial content and have
// not been verified. Photos come from the shared project library and are generic.

import { images } from "@/data/site";

const wide = (url) => url.replace("w=1600", "w=2400"); // larger source for the full width hero

const photos = {
  hikers: { url: wide(images.hikers), alt: "Trekkers walking a mountain trail towards snow capped peaks" },
  snowPeaks: { url: images.snowRidge, alt: "Snow covered mountain peaks under a cold winter sky" },
  // The destination library names this photo "meadow", but it shows pine forest below rock cliffs.
  pineForest: { url: images.meadow, alt: "Pine forest below rocky mountain cliffs" },
  // The destination library names this photo "forestLake", but it shows a grassy meadow with pines.
  meadow: { url: images.forestLake, alt: "A grassy mountain meadow with pine trees beside a granite cliff" },
  hills: { url: images.valleyLight, alt: "Hazy mountain hills in soft golden light" },
};

const uttarakhand = {
  slug: "uttarakhand",
  name: "Uttarakhand",
  seoTitle: "Trekking in Uttarakhand | Himalayan Trails | Tripophile",
  seoDescription:
    "Explore trekking in Uttarakhand with Tripophile. Browse mountain trails, meadow walks, forest paths and winter treks across the Indian Himalayas.",
  heroAccent: "Discover the Himalayas.",
  heroDescription:
    "Explore extraordinary landscapes, discover beautiful mountain trails and experience the natural beauty of Uttarakhand.",
  heroImage: photos.hikers,
  quickFacts: [
    { icon: "MapPin", label: "Region", value: "Uttarakhand, India" },
    { icon: "Mountain", label: "Landscape", value: "Indian Himalayas" },
    { icon: "CalendarDays", label: "Trekking Season", value: "Varies by trail" },
    { icon: "Compass", label: "Experiences", value: "Mountain Trails" },
  ],
  categories: [{ label: "Winter Treks" }, { label: "Meadow Trails" }, { label: "Weekend Treks" }, { label: "Forest Trails" }, { label: "Valley Experiences" }],
  trailCards: [
    { category: "Winter Treks", title: "Winter Wonderland", text: "Discover snow covered forests and beautiful winter landscapes.", image: photos.snowPeaks },
    { category: "Meadow Trails", title: "Meadows and Valleys", text: "Explore wide alpine meadows and peaceful mountain valleys.", image: photos.meadow },
    { category: "Forest Trails", title: "Into the Forests", text: "Discover the natural beauty of quiet woodland landscapes.", image: photos.pineForest },
    { category: "Weekend Treks", title: "Weekend in the Mountains", text: "Discover shorter travel experiences surrounded by mountain scenery.", image: photos.hills },
  ],
  faqs: [
    {
      question: "How do I choose a suitable trek?",
      answer:
        "Start with the time of year you plan to travel, the number of days you have and your own trekking experience and fitness. Review the duration, altitude and terrain of each itinerary, and speak with a qualified travel organizer if you are unsure.",
    },
    {
      question: "When is the best time to visit Uttarakhand?",
      answer:
        "It depends on the trail. Winter treks, flowering meadows and high altitude routes each have different seasons, and conditions can change from year to year. Confirm the season for your chosen trek before you plan.",
    },
    {
      question: "Are there trekking options for beginners?",
      answer:
        "Some shorter trails are chosen by people who are new to trekking, but suitability depends on your fitness, health and the conditions on the day. Ask about the requirements of a specific trek before you decide.",
    },
    {
      question: "How do I confirm the requirements of a trek?",
      answer:
        "Ask the travel organizer for the details of the itinerary: daily walking time, altitude, terrain, group size, recommended gear and any fitness or medical considerations. Make sure you are comfortable with the answers before you commit.",
    },
    {
      question: "What happens if weather conditions affect a trip?",
      answer:
        "Mountain weather can change quickly and may affect routes, schedules and safety. Confirm the itinerary change, cancellation and refund policies that apply to your trip before you make a reservation.",
    },
    {
      question: "Can I enquire about a private group experience?",
      answer:
        "Yes, you are welcome to ask. Contact the Tripophile team to discuss whether a private group experience is possible for your chosen trek and dates.",
    },
  ],
};

export default uttarakhand;
