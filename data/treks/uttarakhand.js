// Uttarakhand trekking region configuration.
// Rendered by components/treks/TrekRegionPage.jsx at /treks/uttarakhand.
//
// PRICES AND DURATIONS: not stored here. They come from data/destinations/uttarakhand.js via
// buildTreks(), which already marks them as development placeholder data, and that flag is kept
// on every trek. Nothing in this file is a confirmed departure or bookable product.
//
// EDITORIAL DRAFT: the categories, short descriptions and photo choices below are initial
// editorial content and have not been verified. Please review them before going live.

import uttarakhand from "@/data/destinations/uttarakhand";
import { images } from "@/data/site";
import { buildTreks } from "@/data/treks/helpers";

// ---------------------------------------------------------------------------
// Photography
// ---------------------------------------------------------------------------
// All photos come from the shared project library and are generic, not verified pictures of the
// treks they appear on. To use a real photo, save it in public/images/treks/uttarakhand/ and point
// an entry at it, e.g. { src: "/images/treks/uttarakhand/kedarkantha.webp", alt: "..." }.
const wide = (url) => url.replace("w=1600", "w=2400"); // larger source for the full width hero

const photos = {
  hikers: { src: wide(images.hikers), alt: "Trekkers walking a mountain trail towards snow capped peaks" },
  snowPeaks: { src: images.snowRidge, alt: "Snow covered mountain peaks under a cold winter sky" },
  // The destination library names this photo "meadow", but it shows pine forest below rock cliffs.
  pineForest: { src: images.meadow, alt: "Pine forest below rocky mountain cliffs" },
  // The destination library names this photo "forestLake", but it shows a grassy meadow with pines.
  meadow: { src: images.forestLake, alt: "A grassy mountain meadow with pine trees beside a granite cliff" },
  hills: { src: images.valleyLight, alt: "Hazy mountain hills in soft golden light" },
};

// ---------------------------------------------------------------------------
// Treks
// ---------------------------------------------------------------------------
// Display order. `id` must be an existing package id in data/destinations/uttarakhand.js.
// `categories` are ids from the explorer section below; the first one is the label on the card.
// `photo` replaces the destination photo only where that photo is a poor match for the trek.
const treks = buildTreks(uttarakhand, [
  {
    id: "kedarkantha-trek",
    categories: ["winter-treks", "forest-trails"],
    description: "A summit trail through quiet forests, often chosen for its snowy scenery in the colder months.",
  },
  {
    id: "chopta-chandrashila-trek",
    categories: ["meadow-trails", "forest-trails"],
    description: "A shorter mountain trail through forest and open meadow landscapes.",
  },
  {
    id: "kuari-pass-trek",
    categories: ["winter-treks", "valley-experiences"],
    description: "A longer ridge and valley journey with wide views of the high Himalaya.",
  },
  {
    id: "brahmatal-trek",
    categories: ["winter-treks", "forest-trails"],
    description: "A trail through oak forests and past mountain lakes, popular as a winter trek.",
  },
  {
    id: "dayara-bugyal-trek",
    categories: ["meadow-trails"],
    description: "Wide alpine meadows, known locally as bugyals, with views across the Garhwal Himalaya.",
    photo: photos.meadow,
  },
  {
    id: "nag-tibba-trek",
    categories: ["weekend-treks", "forest-trails"],
    description: "A short getaway through forested mountain slopes that fits into a long weekend.",
  },
  {
    id: "har-ki-dun-trek",
    categories: ["valley-experiences", "forest-trails"],
    description: "A longer journey into a remote Himalayan valley and its traditional mountain villages.",
    photo: photos.pineForest,
  },
  {
    id: "phulara-ridge-trek",
    categories: ["meadow-trails", "forest-trails"],
    description: "Ridge walks and forest paths with changing mountain views along the way.",
  },
  {
    id: "panwali-kantha-trek",
    categories: ["meadow-trails", "valley-experiences"],
    description: "A quieter route across high meadows with views over the surrounding valleys.",
  },
  {
    id: "deoriatal-trek",
    categories: ["weekend-treks", "forest-trails"],
    description: "A short trail to a mountain lake, with a duration that suits a quick break from the city.",
  },
  {
    id: "dodital-trek",
    categories: ["forest-trails"],
    description: "A forest trail leading to a high altitude lake in the Garhwal Himalaya.",
    photo: photos.pineForest,
  },
  {
    id: "valley-of-flowers-trek",
    categories: ["meadow-trails", "valley-experiences"],
    description: "A high Himalayan valley known for its alpine wildflower meadows.",
    photo: photos.meadow,
  },
]);

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------
const uttarakhandTreks = {
  slug: "uttarakhand",
  name: "Uttarakhand",

  seo: {
    title: "Trekking in Uttarakhand | Himalayan Trails | Tripophile",
    description:
      "Explore trekking in Uttarakhand with Tripophile. Browse mountain trails, meadow walks, forest paths and winter treks across the Indian Himalayas.",
  },

  hero: {
    label: "Trekking in Uttarakhand",
    heading: "Find your trail.",
    accent: "Discover the Himalayas.",
    description:
      "Explore extraordinary landscapes, discover beautiful mountain trails and experience the natural beauty of Uttarakhand.",
    cta: "Explore Treks",
    target: "trek-explorer", // id of the section the button scrolls to
    image: photos.hikers.src,
    imageAlt: photos.hikers.alt,
  },

  treks,

  // Rendered top to bottom. Each `type` maps to a component in components/treks/sectionRegistry.jsx.
  sections: [
    {
      type: "quick-facts",
      id: "quick-facts",
      label: "Uttarakhand trekking quick facts",
      items: [
        { icon: "MapPin", label: "Region", value: "Uttarakhand, India" },
        { icon: "Mountain", label: "Landscape", value: "Indian Himalayas" },
        { icon: "CalendarDays", label: "Trekking Season", value: "Varies by trail" },
        { icon: "Compass", label: "Experiences", value: "Mountain Trails" },
      ],
    },
    {
      type: "trek-explorer",
      id: "trek-explorer",
      eyebrow: "Explore the trails",
      title: { lead: "Find your next ", highlight: "mountain adventure.", tail: "" },
      subtitle:
        "Discover a collection of mountain experiences across Uttarakhand and find a journey that matches your interests.",
      allLabel: "All Treks",
      categories: [
        { id: "winter-treks", label: "Winter Treks" },
        { id: "meadow-trails", label: "Meadow Trails" },
        { id: "weekend-treks", label: "Weekend Treks" },
        { id: "forest-trails", label: "Forest Trails" },
        { id: "valley-experiences", label: "Valley Experiences" },
      ],
      durations: [
        { id: "short", label: "Up to 3 days", max: 3 },
        { id: "medium", label: "4 to 5 days", min: 4, max: 5 },
        { id: "long", label: "6 days or more", min: 6 },
      ],
      priceSort: true, // offered only when every trek has a price; these are development prices
      emptyState: "No treks match your search. Try a different name or clear the filters to see every trek.",
      note: "Trek requirements, fitness levels and conditions vary. Please confirm the details of any trek with a qualified travel organizer before you decide.",
    },
    {
      type: "trail-categories",
      id: "trail-categories",
      target: "trek-explorer", // id of the explorer section these cards filter and scroll to
      title: { lead: "Choose your ", highlight: "kind of trail.", tail: "" },
      subtitle: "Different landscapes, different experiences and countless reasons to explore.",
      // `category` is a category id from the explorer section.
      items: [
        {
          id: "winter-wonderland",
          category: "winter-treks",
          title: "Winter Wonderland",
          text: "Discover snow covered forests and beautiful winter landscapes.",
          image: photos.snowPeaks.src,
          imageAlt: photos.snowPeaks.alt,
        },
        {
          id: "meadows-and-valleys",
          category: "meadow-trails",
          title: "Meadows and Valleys",
          text: "Explore wide alpine meadows and peaceful mountain valleys.",
          image: photos.meadow.src,
          imageAlt: photos.meadow.alt,
        },
        {
          id: "into-the-forests",
          category: "forest-trails",
          title: "Into the Forests",
          text: "Discover the natural beauty of quiet woodland landscapes.",
          image: photos.pineForest.src,
          imageAlt: photos.pineForest.alt,
        },
        {
          id: "weekend-in-the-mountains",
          category: "weekend-treks",
          title: "Weekend in the Mountains",
          text: "Discover shorter travel experiences surrounded by mountain scenery.",
          image: photos.hills.src,
          imageAlt: photos.hills.alt,
        },
      ],
    },
    {
      type: "features",
      id: "experience",
      eyebrow: "The Tripophile Experience",
      title: { lead: "More than ", highlight: "just a trek.", tail: "" },
      description:
        "Meaningful mountain experiences begin with thoughtful planning, respect for nature and genuine connections.",
      features: [
        {
          icon: "Compass",
          title: "Local Expertise",
          text: "Appreciate regional knowledge and local mountain culture.",
        },
        {
          icon: "Users",
          title: "Small Group Experiences",
          text: "Discover the value of personal connections and shared journeys.",
        },
        {
          icon: "ShieldCheck",
          title: "Thoughtful Preparation",
          text: "Consider weather, experience and individual requirements before choosing an adventure.",
        },
        {
          icon: "Leaf",
          title: "Responsible Travel",
          text: "Explore with respect for natural landscapes and local communities.",
        },
      ],
    },
    {
      type: "faq",
      id: "faq",
      title: { lead: "Before you ", highlight: "hit the trail.", tail: "" },
      subtitle: "A few things worth knowing as you start to plan.",
      items: [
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
    },
    {
      type: "cta",
      id: "closing-cta",
      heading: "Your next adventure",
      accent: "begins here.",
      description: "Have a destination in mind? Get in touch with Tripophile to discuss the experiences that interest you.",
      cta: "Get in Touch",
      href: "/contact",
    },
  ],
};

export default uttarakhandTreks;
