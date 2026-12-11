// All site content lives here so copy, prices and images can be edited in one place.
// NOTE: Trips, prices, stats, reviews and stories below are sample placeholder content
// for the Tripophile brand — replace them with real data before going live.

const img = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  hero: img("photo-1464822759023-fed622ff2c3b", 2400),
  // Homepage hero: snow covered Himalayan range in evening light (Unsplash, free licence).
  himalayaRange: img("photo-1621617249658-f7541ef42a93", 2400),
  peakClouds: img("photo-1506905925346-21bda4d32df4"),
  valleyLight: img("photo-1469474968028-56623f02e42e"),
  alpineLake: img("photo-1501785888041-af3ef285b470"),
  sharpPeak: img("photo-1454496522488-7a8e488e8606"),
  starryPeaks: img("photo-1519681393784-d120267933ba"),
  hikers: img("photo-1551632811-561732d1e306"),
  mountainRoad: img("photo-1500530855697-b586d89ba3ee"),
  snowRidge: img("photo-1483728642387-6c3bdd6c93e5"),
  lakeView: img("photo-1476514525535-07fb3b4ae5f1"),
  tent: img("photo-1504280390367-361c6d9f38f4"),
  tentNight: img("photo-1478131143081-80f7f84ca84d"),
  forestLake: img("photo-1426604966848-d7adac402bff"),
  lakeCabin: img("photo-1470770841072-f978cf4d019e"),
  meadow: img("photo-1472396961693-142e6e269027"),
  summit: img("photo-1464278533981-50106e6176b1"),
  climber: img("photo-1522163182402-834f871fd851"),
};

export const contact = {
  phone: "+91 98765 43210",
  email: "hello@trackbuddy.in",
  address: "Rajpur Road, Dehradun, Uttarakhand 248001",
};

export const navLinks = [
  {
    label: "Treks",
    columns: [
      {
        title: "By region",
        links: [
          { label: "Uttarakhand", href: "/treks/uttarakhand" },
          { label: "Himachal Pradesh", href: "#trips" },
          { label: "Kashmir", href: "#trips" },
          { label: "Ladakh & Spiti", href: "#trips" },
          { label: "Sikkim & Darjeeling", href: "#trips" },
        ],
      },
    ],
    feature: {
      title: "Kedarkantha Winter Trek",
      text: "Our most loved snow summit, Dec to Apr",
      href: "#trips",
      image: images.snowRidge,
    },
  },
  {
    label: "Destinations",
    columns: [
      {
        title: "India",
        links: [
          { label: "Uttarakhand", href: "/destinations/uttarakhand" },
          { label: "Himachal", href: "#destinations" },
          { label: "Ladakh", href: "#destinations" },
          { label: "Sikkim", href: "#destinations" },
          { label: "Meghalaya", href: "#destinations" },
        ],
      },
      {
        title: "Beyond borders",
        links: [
          { label: "Nepal", href: "#destinations" },
          { label: "Bhutan", href: "#destinations" },
          { label: "Georgia", href: "#destinations" },
          { label: "Vietnam", href: "#destinations" },
        ],
      },
    ],
    feature: {
      title: "Annapurna Base Camp",
      text: "Our first trail across the border",
      href: "#destinations",
      image: images.sharpPeak,
    },
  },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
];

export const tripCategories = ["All", "Treks", "Expeditions", "Weekend", "International"];

export const trips = [
  {
    id: "kedarkantha",
    title: "Kedarkantha Winter Trek",
    region: "Uttarakhand",
    category: "Treks",
    days: "6D / 5N",
    altitude: "12,500 ft",
    difficulty: "Easy to Moderate",
    rating: 4.9,
    reviews: 412,
    price: 11499,
    oldPrice: 13999,
    tag: "Bestseller",
    image: images.snowRidge,
  },
  {
    id: "hampta",
    title: "Hampta Pass Crossover",
    region: "Himachal Pradesh",
    category: "Treks",
    days: "5D / 4N",
    altitude: "14,100 ft",
    difficulty: "Moderate",
    rating: 4.8,
    reviews: 288,
    price: 9499,
    oldPrice: 11499,
    tag: "Summer pick",
    image: images.valleyLight,
  },
  {
    id: "kgl",
    title: "Kashmir Great Lakes",
    region: "Kashmir",
    category: "Expeditions",
    days: "8D / 7N",
    altitude: "13,750 ft",
    difficulty: "Moderate to Hard",
    rating: 4.9,
    reviews: 196,
    price: 18999,
    oldPrice: 21999,
    tag: "7 alpine lakes",
    image: images.alpineLake,
  },
  {
    id: "spiti",
    title: "Spiti Valley Road Expedition",
    region: "Himachal Pradesh",
    category: "Expeditions",
    days: "9D / 8N",
    altitude: "15,060 ft",
    difficulty: "Moderate",
    rating: 4.7,
    reviews: 154,
    price: 21499,
    oldPrice: 23999,
    tag: "Road trip",
    image: images.mountainRoad,
  },
  {
    id: "nag-tibba",
    title: "Nag Tibba Weekend Summit",
    region: "Uttarakhand",
    category: "Weekend",
    days: "2D / 1N",
    altitude: "9,915 ft",
    difficulty: "Easy",
    rating: 4.6,
    reviews: 341,
    price: 3999,
    oldPrice: 4999,
    tag: "Weekend",
    image: images.tent,
  },
  {
    id: "triund",
    title: "Triund Ridge Camp",
    region: "Himachal Pradesh",
    category: "Weekend",
    days: "2D / 1N",
    altitude: "9,350 ft",
    difficulty: "Easy",
    rating: 4.6,
    reviews: 227,
    price: 3499,
    oldPrice: 4299,
    tag: "Stargazing",
    image: images.tentNight,
  },
  {
    id: "abc",
    title: "Annapurna Base Camp",
    region: "Nepal",
    category: "International",
    days: "11D / 10N",
    altitude: "13,550 ft",
    difficulty: "Moderate to Hard",
    rating: 4.9,
    reviews: 118,
    price: 54999,
    oldPrice: 59999,
    tag: "Cross border",
    image: images.sharpPeak,
  },
  {
    id: "druk-path",
    title: "Bhutan Druk Path",
    region: "Bhutan",
    category: "International",
    days: "7D / 6N",
    altitude: "13,940 ft",
    difficulty: "Moderate",
    rating: 4.8,
    reviews: 74,
    price: 62999,
    oldPrice: 67999,
    tag: "Monasteries",
    image: images.peakClouds,
  },
];

export const trailNames = [
  "Kedarkantha",
  "Hampta Pass",
  "Kashmir Great Lakes",
  "Valley of Flowers",
  "Brahmatal",
  "Sandakphu",
  "Annapurna Base Camp",
  "Rupin Pass",
  "Chandrashila",
  "Druk Path",
];

export const stats = [
  { value: "18,000+", label: "Trekkers guided" },
  { value: "60+", label: "Handpicked trails" },
  { value: "4.9/5", label: "Average trip rating" },
  { value: "1:6", label: "Leader to trekker ratio" },
];

export const features = [
  {
    icon: "ShieldCheck",
    title: "Certified trek leaders",
    text: "Every leader holds basic mountaineering and wilderness first aid certification.",
  },
  {
    icon: "Users",
    title: "Groups capped at 14",
    text: "Small batches mean quieter trails, better campsites and real attention.",
  },
  {
    icon: "HeartPulse",
    title: "Daily health checks",
    text: "Oxygen saturation and pulse logged twice a day above 9,000 ft.",
  },
  {
    icon: "Leaf",
    title: "Leave no trace camps",
    text: "We pack out every wrapper, and a little extra from the trail.",
  },
  {
    icon: "Soup",
    title: "Hot food at altitude",
    text: "Fresh, high calorie meals cooked at camp by our own kitchen team.",
  },
  {
    icon: "Headset",
    title: "24×7 base support",
    text: "A live operations desk tracks every group, every day, from Dehradun.",
  },
];

export const destinations = [
  { name: "Uttarakhand", trips: 22, from: 3999, image: images.snowRidge, span: "md:col-span-2 md:row-span-2" },
  { name: "Himachal", trips: 15, from: 3499, image: images.valleyLight, span: "" },
  { name: "Kashmir", trips: 6, from: 18999, image: images.alpineLake, span: "" },
  { name: "Ladakh", trips: 8, from: 19999, image: images.mountainRoad, span: "md:col-span-2" },
  { name: "Nepal", trips: 5, from: 54999, image: images.sharpPeak, span: "md:col-span-2" },
  { name: "Bhutan", trips: 3, from: 62999, image: images.peakClouds, span: "md:col-span-2" },
];

export const experiences = [
  {
    title: "Alpine Trekking",
    text: "Multiday trails through oak forests, meadows and high passes, the heart of what we do.",
    meta: "4 to 11 days",
    tags: ["Meadows", "Passes", "Summits"],
    image: images.hikers,
  },
  {
    title: "Snow Expeditions",
    text: "Winter summits with crampons, gaiters and the quietest campsites of the year.",
    meta: "5 to 8 days",
    tags: ["Microspikes", "Winter camps"],
    image: images.snowRidge,
  },
  {
    title: "Himalayan Road Trips",
    text: "Spiti, Ladakh and the high deserts, by SUV or on two wheels with a backup vehicle.",
    meta: "7 to 12 days",
    tags: ["Bike", "SUV", "High desert"],
    image: images.mountainRoad,
  },
  {
    title: "Lakeside Camping",
    text: "Slow weekends by glacial lakes. Bonfires, stargazing and zero network.",
    meta: "2 to 3 days",
    tags: ["Bonfire", "Stargazing"],
    image: images.forestLake,
  },
  {
    title: "Summit Climbs",
    text: "Technical peaks for experienced trekkers, with rope work and certified guides.",
    meta: "9 to 14 days",
    tags: ["Rope work", "6,000 m peaks"],
    image: images.climber,
  },
];

export const departures = [
  { date: "12", month: "Dec", trip: "Kedarkantha Winter Trek", region: "Uttarakhand", days: "6D / 5N", seats: 4, total: 14, price: 11499 },
  { date: "19", month: "Dec", trip: "Brahmatal Snow Trek", region: "Uttarakhand", days: "6D / 5N", seats: 9, total: 14, price: 10999 },
  { date: "24", month: "Dec", trip: "Christmas at Triund", region: "Himachal Pradesh", days: "2D / 1N", seats: 2, total: 14, price: 3499 },
  { date: "02", month: "Jan", trip: "Sandakphu Ridge Trek", region: "West Bengal", days: "6D / 5N", seats: 11, total: 14, price: 12999 },
  { date: "16", month: "Jan", trip: "Spiti Winter Expedition", region: "Himachal Pradesh", days: "9D / 8N", seats: 6, total: 12, price: 21499 },
];

export const testimonials = [
  {
    quote:
      "I had never slept in a tent before. By day three I was the one convincing everyone to wake up for sunrise. The leaders made a nervous first timer feel completely safe.",
    name: "Ananya R.",
    trip: "Kedarkantha Winter Trek",
    rating: 5,
  },
  {
    quote:
      "The pace was honest, the food was unreal for 12,000 ft and the group was small enough that we all became friends. Already booked Hampta Pass for June.",
    name: "Karthik M.",
    trip: "Kashmir Great Lakes",
    rating: 5,
  },
  {
    quote:
      "What stood out was the planning. Oxygen checks, backup routes, a clear briefing every evening. You can tell these people actually live in the mountains.",
    name: "Priya & Dev S.",
    trip: "Spiti Valley Road Expedition",
    rating: 5,
  },
];

export const stories = [
  {
    title: "How to train for your first Himalayan trek in 8 weeks",
    category: "Preparation",
    read: "7 min read",
    image: images.summit,
  },
  {
    title: "Packing for snow: the 12 things you actually need",
    category: "Gear",
    read: "5 min read",
    image: images.starryPeaks,
  },
  {
    title: "Why we cap every batch at fourteen trekkers",
    category: "Behind the trail",
    read: "4 min read",
    image: images.meadow,
  },
];

export const footerLinks = [
  {
    title: "Explore",
    links: ["Winter treks", "Summer treks", "Weekend escapes", "Road expeditions", "International"],
  },
  {
    title: "Discover More",
    links: [
      { label: "Our Trek Leaders", href: "/trek-leaders" },
      { label: "FAQs", href: "/faq" },
      { label: "Partner With Us", href: "/partner-with-us" },
      { label: "Gift Cards", href: "/gift-cards" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Cancellation Policy", href: "/cancellation-policy" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
];

export const formatINR = (n) => `₹${n.toLocaleString("en-IN")}`;
