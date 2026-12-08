// Uttarakhand destination configuration.
// Rendered by components/destinations/DestinationPage.jsx at /destinations/uttarakhand
// and at /explore-uttarakhand.
//
// DEVELOPMENT DATA ONLY: every package, price, duration and discount in this file is
// illustrative placeholder content supplied for design work. Nothing here is a confirmed
// departure or bookable product. Verify all of it before this page goes to production.

import { images } from "@/data/site";
import { createPackage, createSlide } from "@/data/destinations/helpers";

// ---------------------------------------------------------------------------
// Photography
// ---------------------------------------------------------------------------
// Existing project photos, reused until destination specific images are available.
const library = {
  hero: { src: images.hero, alt: "Sunrise over a Himalayan ridge" },
  peakClouds: { src: images.peakClouds, alt: "Snow peaks rising above the clouds" },
  valleyLight: { src: images.valleyLight, alt: "Sunlight falling across a mountain valley" },
  alpineLake: { src: images.alpineLake, alt: "Alpine lake below high mountains" },
  sharpPeak: { src: images.sharpPeak, alt: "A sharp snow capped Himalayan peak" },
  starryPeaks: { src: images.starryPeaks, alt: "Mountain peaks under a starry night sky" },
  hikers: { src: images.hikers, alt: "A group of trekkers walking a mountain trail" },
  mountainRoad: { src: images.mountainRoad, alt: "A road winding through the mountains" },
  snowRidge: { src: images.snowRidge, alt: "A snow covered mountain ridge" },
  lakeView: { src: images.lakeView, alt: "A calm mountain lake" },
  tent: { src: images.tent, alt: "A tent pitched on a mountain campsite" },
  tentNight: { src: images.tentNight, alt: "A lit tent at night below the mountains" },
  forestLake: { src: images.forestLake, alt: "A lake surrounded by forest" },
  lakeCabin: { src: images.lakeCabin, alt: "A cabin beside a mountain lake" },
  meadow: { src: images.meadow, alt: "A green alpine meadow" },
  summit: { src: images.summit, alt: "A trekker on a mountain summit" },
  climber: { src: images.climber, alt: "A climber on a mountain face" },
};

// One entry per package. To use a destination specific photo, save it in
// public/images/destinations/uttarakhand/ and point the entry at it, e.g.
//   kedarnath: { src: "/images/destinations/uttarakhand/kedarnath.webp", alt: "Kedarnath Temple below snow peaks" },
// Every entry below still uses a generic placeholder photo from the library above.
const photos = {
  // Hero and banner
  "hero-divine": library.hero,
  "hero-adventure": library.snowRidge,
  "hero-escape": library.valleyLight,
  "hero-remote": library.meadow,
  "group-travel": library.hikers,

  // Experience grid
  "exp-mountain": library.hikers,
  "exp-spiritual": library.peakClouds,
  "exp-weekend": library.lakeView,
  "exp-nature": library.meadow,

  // Seasons
  "season-spring": library.valleyLight,
  "season-summer": library.meadow,
  "season-autumn": library.forestLake,
  "season-winter": library.snowRidge,

  // Sacred trails
  "kedarnath-yatra": library.peakClouds,
  "badrinath-yatra": library.sharpPeak,
  "char-dham-yatra": library.valleyLight,
  "panch-kedar-yatra": library.summit,
  "tungnath-temple-journey": library.starryPeaks,
  "haridwar-rishikesh-spiritual-tour": library.lakeView,

  // Iconic trails
  "kedarkantha-trek": library.snowRidge,
  "chopta-chandrashila-trek": library.peakClouds,
  "kuari-pass-trek": library.valleyLight,
  "brahmatal-trek": library.tentNight,
  "dayara-bugyal-trek": library.meadow,
  "nag-tibba-trek": library.tent,

  // Offbeat trails
  "har-ki-dun-trek": library.meadow,
  "phulara-ridge-trek": library.hikers,
  "panwali-kantha-trek": library.valleyLight,
  "deoriatal-trek": library.alpineLake,
  "dodital-trek": library.forestLake,
  "benog-hill-experience": library.tent,

  // Weekend escapes
  "mussoorie-mountain-escape": library.mountainRoad,
  "nainital-lake-retreat": library.lakeView,
  "rishikesh-riverside-getaway": library.forestLake,
  "kanatal-forest-retreat": library.lakeCabin,
  "lansdowne-weekend-retreat": library.meadow,
  "dhanaulti-mountain-retreat": library.tentNight,

  // Summit expeditions
  "bali-pass-expedition": library.sharpPeak,
  "rupin-pass-trek": library.alpineLake,
  "audens-col-expedition": library.climber,
  "kalindi-khal-expedition": library.snowRidge,
  "borasu-pass-trek": library.peakClouds,
  "pangarchulla-peak-trek": library.summit,

  // Himalayan adventures
  "valley-of-flowers-trek": library.meadow,
  "hemkund-sahib-journey": library.alpineLake,
  "gaumukh-tapovan-trek": library.sharpPeak,
  "pindari-glacier-trek": library.snowRidge,
  "kafni-glacier-trek": library.starryPeaks,
  "satopanth-lake-trek": library.lakeView,
};

// [id, title, days, nights, price, originalPrice] -> package object for a category
const pkg = (category) => ([id, title, days, nights, price, originalPrice]) =>
  createPackage({ id, title, days, nights, price, originalPrice, photo: photos[id], category });

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------
const uttarakhand = {
  slug: "uttarakhand",
  name: "Uttarakhand",

  seo: {
    title: "Explore Uttarakhand | Himalayan Treks and Tours | TrackBuddy",
    description:
      "Discover Uttarakhand with TrackBuddy. Explore Himalayan treks, spiritual journeys, mountain retreats and unforgettable adventure experiences.",
  },

  hero: {
    heading: "Explore Uttarakhand", // screen reader page heading (h1)
    label: "Featured Uttarakhand journeys", // carousel accessible name
    slides: [
    createSlide({
      id: "hero-divine",
      heading: "Discover the Divine Side of Uttarakhand",
      accent: "Uttarakhand",
      description: "Journey through sacred temples, ancient traditions and breathtaking Himalayan landscapes.",
      price: 7499999,
      originalPrice: 9999,
      cta: "Request a Callback",
      photo: photos["hero-divine"],
    }),
    createSlide({
      id: "hero-adventure",
      heading: "Find Your Adventure in the Himalayas",
      accent: "the Himalayas",
      description: "Snow covered trails, towering peaks and unforgettable mountain experiences await.",
      price: 6499,
      originalPrice: 8999,
      cta: "Explore Treks",
      photo: photos["hero-adventure"],
    }),
    createSlide({
      id: "hero-escape",
      heading: "Escape to the Mountains",
      accent: "the Mountains",
      description: "Leave the everyday behind and discover peaceful valleys, lakes and mountain towns.",
      price: 4999,
      originalPrice: 6499,
      cta: "Plan Your Escape",
      photo: photos["hero-escape"],
    }),
    createSlide({
      id: "hero-remote",
      heading: "Go Where the Mountains Call",
      accent: "Mountains Call",
      description: "Explore remote trails, pristine landscapes and the quieter side of the Himalayas.",
      price: 12999,
      originalPrice: 16999,
      cta: "Discover Adventures",
      photo: photos["hero-remote"],
    }),
    ],
  },

  // Rendered top to bottom. Each `type` maps to a component in
  // components/destinations/sectionRegistry.jsx.
  sections: [
    {
      type: "quick-facts",
      id: "quick-facts",
      label: "Uttarakhand quick facts",
      items: [
        { icon: "CalendarDays", label: "Best Season", value: "Varies by experience" },
        { icon: "MapPin", label: "Region", value: "Uttarakhand, India" },
        { icon: "Mountain", label: "Landscape", value: "Indian Himalayas" },
        { icon: "Compass", label: "Experiences", value: "Treks and Tours" },
      ],
    },
    {
      type: "packages",
      id: "iconic-trails",
      title: { lead: "Iconic ", highlight: "Himalayan Trails", tail: "" },
      subtitle: "Explore the mountain trails that every adventure enthusiast dreams of.",
      packages: [
        ["kedarkantha-trek", "Kedarkantha Trek", 5, 4, 6499, 8999],
        ["chopta-chandrashila-trek", "Chopta Chandrashila Trek", 4, 3, 6599, 7999],
        ["kuari-pass-trek", "Kuari Pass Trek", 6, 5, 10999, 13999],
        ["brahmatal-trek", "Brahmatal Trek", 6, 5, 8999, 11999],
        ["dayara-bugyal-trek", "Dayara Bugyal Trek", 4, 3, 7499, 9499],
        ["nag-tibba-trek", "Nag Tibba Trek", 2, 1, 2999, 3999],
      ].map(pkg("iconic-trails")),
    },
    {
      type: "experience-grid",
      id: "experiences",
      title: { lead: "Find Your Kind of ", highlight: "Adventure", tail: "" },
      subtitle: "Every traveler has a different story. Find an experience that feels like yours.",
      items: [
        { id: "mountain-adventures", title: "Mountain Adventures", text: "Discover scenic trails and unforgettable Himalayan landscapes.", image: photos["exp-mountain"].src, imageAlt: photos["exp-mountain"].alt },
        { id: "spiritual-journeys", title: "Spiritual Journeys", text: "Explore sacred temples and timeless mountain traditions.", image: photos["exp-spiritual"].src, imageAlt: photos["exp-spiritual"].alt },
        { id: "weekend-retreats", title: "Weekend Retreats", text: "Find peaceful escapes away from your everyday routine.", image: photos["exp-weekend"].src, imageAlt: photos["exp-weekend"].alt },
        { id: "nature-escapes", title: "Nature Escapes", text: "Experience beautiful forests, valleys and alpine meadows.", image: photos["exp-nature"].src, imageAlt: photos["exp-nature"].alt },
      ],
    },
    {
      type: "group-banner",
      id: "group-travel",
      eyebrow: "Group and Corporate Adventures",
      heading: "Great Journeys Are Better Together",
      accent: "Better Together",
      description: "Custom experiences for corporate teams, college groups, friends and private travelers.",
      cta: "Plan a Group Trip",
      image: photos["group-travel"].src,
      imageAlt: photos["group-travel"].alt,
    },
    {
      type: "packages",
      id: "sacred-trails",
      title: { lead: "Sacred Trails of ", highlight: "Uttarakhand", tail: "" },
      subtitle: "Discover timeless traditions and spiritual journeys in the heart of the Himalayas.",
      packages: [
        ["kedarnath-yatra", "Kedarnath Yatra", 5, 4, 8499, 10999],
        ["badrinath-yatra", "Badrinath Yatra", 5, 4, 9499, 11999],
        ["char-dham-yatra", "Char Dham Yatra", 10, 9, 24999, 29999],
        ["panch-kedar-yatra", "Panch Kedar Yatra", 11, 10, 34999, 39999],
        ["tungnath-temple-journey", "Tungnath Temple Journey", 3, 2, 5499, 6999],
        ["haridwar-rishikesh-spiritual-tour", "Haridwar and Rishikesh Spiritual Tour", 3, 2, 4499, 5999],
      ].map(pkg("sacred-trails")),
    },
    {
      type: "featured-grid",
      id: "offbeat-trails",
      title: { lead: "Beyond the ", highlight: "Beaten Path", tail: "" },
      subtitle: "Discover the quieter side of Uttarakhand through extraordinary landscapes and lesser known destinations.",
      // First id is the large card, the next two stack beside it; the rest form the compact row.
      featured: ["har-ki-dun-trek", "deoriatal-trek", "dodital-trek"],
      packages: [
        ["har-ki-dun-trek", "Har Ki Dun Trek", 7, 6, 12999, 15999],
        ["phulara-ridge-trek", "Phulara Ridge Trek", 6, 5, 10999, 13999],
        ["panwali-kantha-trek", "Panwali Kantha Trek", 5, 4, 9499, 11999],
        ["deoriatal-trek", "Deoriatal Trek", 3, 2, 4999, 6499],
        ["dodital-trek", "Dodital Trek", 6, 5, 11499, 13999],
        ["benog-hill-experience", "Benog Hill Experience", 2, 1, 3499, 4499],
      ].map(pkg("offbeat-trails")),
    },
    {
      type: "seasons",
      id: "seasons",
      title: { lead: "Every Season, A New ", highlight: "Story", tail: "" },
      subtitle: "Discover how Uttarakhand transforms throughout the year.",
      // Broad seasonal descriptions, not guaranteed travel windows.
      note: "Months are broad seasonal descriptions, not guaranteed travel windows. Actual trip availability depends on weather, route conditions and local restrictions.",
      items: [
        { id: "spring", name: "Spring", months: "March to May", text: "Blooming forests, colorful landscapes and refreshing mountain air.", image: photos["season-spring"].src, imageAlt: photos["season-spring"].alt },
        { id: "summer", name: "Summer", months: "June to August", text: "Discover lush landscapes and seasonal mountain experiences.", note: "Monsoon conditions may affect travel availability and safety.", image: photos["season-summer"].src, imageAlt: photos["season-summer"].alt },
        { id: "autumn", name: "Autumn", months: "September to November", text: "Golden landscapes, crisp mountain air and beautiful Himalayan views.", image: photos["season-autumn"].src, imageAlt: photos["season-autumn"].alt },
        { id: "winter", name: "Winter", months: "December to February", text: "Snow covered forests and peaceful winter landscapes.", image: photos["season-winter"].src, imageAlt: photos["season-winter"].alt },
      ],
    },
    {
      type: "packages",
      id: "himalayan-adventures",
      title: { lead: "Into the ", highlight: "Himalayas", tail: "" },
      subtitle: "Experience the extraordinary diversity of Uttarakhand's mountain landscapes.",
      packages: [
        ["valley-of-flowers-trek", "Valley of Flowers Trek", 6, 5, 9999, 12999],
        ["hemkund-sahib-journey", "Hemkund Sahib Journey", 6, 5, 10499, 12999],
        ["gaumukh-tapovan-trek", "Gaumukh Tapovan Trek", 8, 7, 18999, 22999],
        ["pindari-glacier-trek", "Pindari Glacier Trek", 7, 6, 14999, 17999],
        ["kafni-glacier-trek", "Kafni Glacier Trek", 7, 6, 15999, 18999],
        ["satopanth-lake-trek", "Satopanth Lake Trek", 6, 5, 16999, 19999],
      ].map(pkg("himalayan-adventures")),
    },
    {
      type: "features",
      id: "difference",
      eyebrow: "The TrackBuddy Experience",
      title: { lead: "The TrackBuddy ", highlight: "Difference", tail: "" },
      description:
        "Every journey is an opportunity to discover something extraordinary. TrackBuddy brings together thoughtfully planned itineraries, local knowledge and meaningful mountain experiences.",
      cta: "Discover Our Story",
      features: [
        {
          icon: "Compass",
          title: "Local Expertise",
          text: "Discover the mountains through the knowledge of people who understand the region.",
        },
        {
          icon: "Users",
          title: "Small Group Adventures",
          text: "Enjoy more personal experiences and meaningful connections along the journey.",
        },
        {
          icon: "ShieldCheck",
          title: "Safety Comes First",
          text: "Thoughtful planning and attention to safety throughout the experience.",
        },
        {
          icon: "Mountain",
          title: "Authentic Experiences",
          text: "Discover local traditions, beautiful landscapes and the culture of the Himalayas.",
        },
        {
          icon: "Headphones",
          title: "Dedicated Travel Support",
          text: "Get guidance and assistance throughout your travel experience.",
        },
        {
          icon: "Leaf",
          title: "Responsible Travel",
          text: "Explore with respect for nature, mountain communities and local traditions.",
        },
      ],
    },
    {
      type: "faq",
      id: "faq",
      title: { lead: "Before You Begin Your ", highlight: "Journey", tail: "" },
      subtitle: "Useful information to help you prepare for your next adventure.",
      items: [
        {
          question: "When is the best time to visit Uttarakhand?",
          answer: "Uttarakhand offers different experiences throughout the year. The ideal travel season depends on your destination, itinerary, weather conditions and preferred activities.",
        },
        {
          question: "Are there trips suitable for beginners?",
          answer: "Uttarakhand offers a variety of experiences for different levels of travel and trekking experience. Review the requirements of each itinerary and consult the travel organizer before selecting a package.",
        },
        {
          question: "What should I pack for my trip?",
          answer: "Your packing requirements depend on the destination, season and itinerary. Confirm the recommended clothing, equipment and essentials with your travel organizer before departure.",
        },
        {
          question: "Are group trips available?",
          answer: "Contact the TrackBuddy team to discuss available group travel options and suitable itineraries.",
        },
        {
          question: "Can I customize my travel itinerary?",
          answer: "Contact the TrackBuddy team to confirm whether customization is available for your preferred destination and travel dates.",
        },
        {
          question: "What happens if weather conditions affect my trip?",
          answer: "Mountain travel can be affected by changing weather and local conditions. Confirm the applicable itinerary change, cancellation and refund policies before making a reservation.",
        },
      ],
    },
  ],

  // Not rendered. Kept for future use; move an entry back into `sections` to show it again.
  inactiveSections: [
    {
      type: "packages",
      id: "weekend-escapes",
      title: { lead: "The ", highlight: "Weekend Escape", tail: "" },
      subtitle: "A little time away can lead to unforgettable memories.",
      packages: [
        ["mussoorie-mountain-escape", "Mussoorie Mountain Escape", 3, 2, 5999, 7499],
        ["nainital-lake-retreat", "Nainital Lake Retreat", 3, 2, 5499, 6999],
        ["rishikesh-riverside-getaway", "Rishikesh Riverside Getaway", 2, 1, 3499, 4499],
        ["kanatal-forest-retreat", "Kanatal Forest Retreat", 3, 2, 4999, 6499],
        ["lansdowne-weekend-retreat", "Lansdowne Weekend Retreat", 3, 2, 4499, 5999],
        ["dhanaulti-mountain-retreat", "Dhanaulti Mountain Retreat", 2, 1, 3999, 4999],
      ].map(pkg("weekend-escapes")),
    },
    {
      type: "packages",
      id: "summit-expeditions",
      title: { lead: "Beyond the ", highlight: "Summit", tail: "" },
      subtitle: "Discover the remarkable landscapes of the higher Himalayas.",
      packages: [
        ["bali-pass-expedition", "Bali Pass Expedition", 8, 7, 24999, 29999],
        ["rupin-pass-trek", "Rupin Pass Trek", 8, 7, 19999, 24999],
        ["audens-col-expedition", "Auden's Col Expedition", 14, 13, 54999, 64999],
        ["kalindi-khal-expedition", "Kalindi Khal Expedition", 15, 14, 64999, 74999],
        ["borasu-pass-trek", "Borasu Pass Trek", 8, 7, 24999, 29999],
        ["pangarchulla-peak-trek", "Pangarchulla Peak Trek", 7, 6, 15999, 19999],
      ].map(pkg("summit-expeditions")),
    },
  ],

  // Optional destination specific settings
  settings: {
    heroIntervalMs: 5500,
  },
};

export default uttarakhand;
