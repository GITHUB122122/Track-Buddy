// Content for the standalone About page (/about).
//
// COPY: initial brand positioning supplied by the project owner, kept here for review.
// No founders, dates, statistics, awards, certifications or partnerships are stated on purpose.
//
// IMAGES: reused from the existing project photo library in data/site.js. They are illustrative
// photographs, not verified TrackBuddy trips, customers or staff, and the alt text avoids naming
// specific locations. To use real TrackBuddy photos, add them to public/images/about/ and point
// the entries below at them, e.g. { src: "/images/about/story.webp", alt: "..." }.

import { images } from "@/data/site";

const photos = {
  hero: { src: images.sharpPeak, alt: "A snow capped mountain peak under a clear sky" },
  story: { src: images.hikers, alt: "Trekkers walking along a mountain trail" },
  valley: { src: images.valleyLight, alt: "Sunlight falling across a mountain valley" },
  meadow: { src: images.meadow, alt: "A green alpine meadow below the mountains" },
  panorama: { src: images.peakClouds, alt: "Snow peaks rising above a sea of clouds" },
  trail: { src: images.snowRidge, alt: "Trekkers following a snowy mountain trail" },
  campsite: { src: images.tent, alt: "A tent pitched at a quiet mountain campsite" },
  // PLACEHOLDER: the project has no traditional village photograph yet. This cabin scene stands in
  // until an approved Himalayan village image is added to public/images/about/.
  village: { src: images.lakeCabin, alt: "A wooden cabin beside a mountain lake" },
  sunrise: { src: images.hero, alt: "Early morning light over a mountain ridge" },
};

export const aboutHero = {
  label: "The TrackBuddy story",
  heading: "More than mountains.",
  accent: "More than a journey.",
  description:
    "Built around a love for the outdoors, meaningful connections and the joy of discovering somewhere new.",
  image: photos.hero,
};

export const ourStory = {
  eyebrow: "Our story",
  title: "Born from a love",
  accent: "for the mountains.",
  paragraphs: [
    "We believe travel is about more than reaching a destination. It is about the people you meet, the moments you experience and the memories you carry home.",
    "TrackBuddy is built around a simple idea: mountain adventures should feel personal, thoughtfully planned and connected to the places we explore.",
    "Our approach brings together small group experiences, local knowledge and a genuine appreciation for the outdoors. From quiet mountain trails to beautiful valleys and cultural journeys, every experience is an opportunity to discover something extraordinary.",
    "We want every journey to leave travelers with more than photographs. We want it to leave them with meaningful memories and a deeper appreciation for the world around them.",
  ],
  image: photos.story,
};

export const missionVision = {
  title: "Where we are",
  accent: "headed.",
  cards: [
    {
      icon: "Compass",
      title: "Our Mission",
      text: "To create meaningful mountain experiences through thoughtful planning, genuine connections and a responsible approach to exploring the outdoors.",
    },
    {
      icon: "Mountain",
      title: "Our Vision",
      text: "To build a community of travelers who explore with curiosity, travel with respect and discover the extraordinary in every journey.",
    },
  ],
};

export const coreValues = {
  eyebrow: "What guides us",
  title: "What we",
  accent: "believe in.",
  text: "The way we travel matters just as much as the places we visit.",
  items: [
    {
      icon: "ShieldCheck",
      title: "Safety Comes First",
      text: "Thoughtful preparation and attention to safety are essential parts of every mountain experience.",
    },
    {
      icon: "Users",
      title: "Small Group Experiences",
      text: "Smaller groups create space for personal connections, meaningful moments and a more considered travel experience.",
    },
    {
      icon: "Leaf",
      title: "Responsible Travel",
      text: "Explore with respect for natural landscapes, local traditions and the communities that call the mountains home.",
    },
    {
      icon: "Compass",
      title: "Local Expertise",
      text: "Discover destinations through regional knowledge and an appreciation for local culture.",
    },
    {
      icon: "HeartHandshake",
      title: "Real Connections",
      text: "Travel brings people together through shared experiences, conversations and unforgettable moments.",
    },
    {
      icon: "Mountain",
      title: "Authentic Adventures",
      text: "Focus on genuine experiences that celebrate the natural beauty and character of every destination.",
    },
  ],
};

export const travelPhilosophy = {
  eyebrow: "Travel with purpose",
  title: "Adventure with",
  accent: "a purpose.",
  paragraphs: [
    "The mountains are more than a place to visit. They are home to extraordinary landscapes, unique cultures and communities whose traditions deserve respect.",
    "We believe responsible travel begins with appreciating the places we explore and making thoughtful choices along the way.",
  ],
  features: [
    { icon: "Leaf", title: "Respect Nature", text: "Explore with care and appreciate the natural beauty of every destination." },
    {
      icon: "Landmark",
      title: "Celebrate Local Culture",
      text: "Discover regional traditions and respect the communities that welcome travelers.",
    },
    {
      icon: "Footprints",
      title: "Travel Thoughtfully",
      text: "Recognize the impact of travel and make considered choices throughout the journey.",
    },
  ],
  images: [photos.valley, photos.meadow],
};

export const aboutGallery = {
  eyebrow: "Beyond the trail",
  title: "Moments that",
  accent: "stay with us.",
  text: "A collection of landscapes, shared experiences and the little moments that make every journey memorable.",
  // The first image is the large feature tile.
  images: [photos.panorama, photos.trail, photos.campsite, photos.village, photos.sunrise],
};

export const aboutCta = {
  heading: "Your next chapter",
  accent: "begins outdoors.",
  description: "Discover new places, meet new people and create memories worth carrying home.",
  // Links are intentionally not set yet. Add an href (e.g. "/contact") to turn a button into a link.
  primary: { label: "Explore our adventures", href: null },
  secondary: { label: "Get in touch", href: null },
};
