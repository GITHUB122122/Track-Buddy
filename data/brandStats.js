// Brand statistics strip shown below the homepage hero (components/home/BrandStats.jsx).
// Static values only. Edit them here; no API or counter is involved.
//
// VERIFICATION:
//   Instagram followers: supplied by the project owner from the @tripophile Instagram profile.
//   Every other value is reused from existing project data in data/site.js, which that file marks
//   as sample placeholder content. They are flagged isPlaceholder: true and are NOT rendered: their
//   sample figure is kept in sampleValue for reference only, value stays null, and the strip shows the
//   neutral pendingText instead. To publish a verified figure, set value and isPlaceholder: false.

import { destinations, stats } from "@/data/site";

const statValue = (label) => stats.find((s) => s.label === label)?.value ?? null;
const pendingText = "Updating";

export const brandStats = [
  { id: "instagram", icon: "Instagram", value: "42.8K+", label: "Instagram Followers", isPlaceholder: false },
  { id: "rating", icon: "Star", value: null, sampleValue: statValue("Average trip rating"), pendingText, label: "Average Traveler Rating", isPlaceholder: true },
  { id: "destinations", icon: "MapPinned", value: null, sampleValue: String(destinations.length), pendingText, label: "Destinations Covered", isPlaceholder: true },
  { id: "travelers", icon: "Users", value: null, sampleValue: statValue("Trekkers guided"), pendingText, label: "Happy Travelers", isPlaceholder: true },
];
