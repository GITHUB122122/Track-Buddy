// Content for the Tripophile blog (/blog and /blog/[slug]).
//
// This file is the single source for the blog listing, every article page and the Latest Blogs
// sidebar. To publish a new article, add one object to `articles` below: its page at
// /blog/<slug> is generated automatically. See the shape of the existing entries.
//
// EDITORIAL STATUS: these six articles are initial editorial drafts, not verified customer
// experiences or documented Tripophile journeys. Factual statements are kept general; please
// review them (and seasonal or access details in particular) before going live.
//
// DATES: no publication dates have been supplied, so `publicationDate` is null and the articles
// keep the editorial order of this array. Set an ISO date (e.g. "2026-12-01") to show it on the
// card, hero and sidebar; once every article has a date the lists sort newest first.
//
// IMAGES: reused from the existing project photo library in data/site.js. They are illustrative
// and are not claimed to show the exact destination. To use your own, add files to
// public/images/blog/ and set e.g. coverImage: "/images/blog/kedarkantha.webp".

import { images } from "@/data/site";

export const blogCategories = ["All Blogs", "Travel Guides", "Destinations", "Travel Tips", "Stories"];

export const blogListing = {
  hero: {
    label: "The Tripophile journal",
    heading: "Stories from the trails.",
    accent: "Inspiration for the journey.",
    description: "Discover travel stories, destination guides and insights from the world beyond your doorstep.",
    image: images.hero,
    imageAlt: "Early morning light over a mountain ridge",
  },
  intro: {
    eyebrow: "Explore our stories",
    title: "From our",
    accent: "travel journal.",
    text: "A collection of travel inspiration, destination discoveries and stories for curious travelers.",
  },
  emptyState: "There are no articles in this category yet. Please check back soon or explore all blogs.",
};

const rawArticles = [
  {
    id: 1,
    slug: "kedarkantha-winter-wonderland",
    title: "Kedarkantha: A Winter Wonderland",
    headingLead: "Kedarkantha:",
    headingAccent: "A Winter Wonderland",
    category: "Destinations",
    excerpt:
      "Discover the snowy forests, beautiful mountain landscapes and peaceful winter scenery of Kedarkantha.",
    coverImage: images.snowRidge,
    imageAlt: "Trekkers following a snowy trail along a mountain ridge",
    publicationDate: null,
    intro: [
      "Some places feel different the moment snow arrives. Trails grow quiet, forests turn silver and the mountains seem to slow everything down. Kedarkantha, in the Uttarkashi district of Uttarakhand, is one of those places, and it has become a favourite winter destination for people who want to experience the Himalayas under a blanket of white.",
      "This guide looks at what makes the region so appealing in the colder months and what to think about before you decide whether a winter journey here is right for you.",
    ],
    articleSections: [
      {
        heading: "Discovering Kedarkantha",
        paragraphs: [
          "Kedarkantha is a mountain summit in the Garhwal Himalaya, and the trail that leads towards it has become one of the best known winter treks in India. Journeys usually begin from Sankri, a small village that serves as a base for several routes in the area.",
          "From there, the path climbs gradually through forests of pine and oak, past clearings that open onto wide mountain views. Much of the appeal lies in this variety: a single journey can move from village life to quiet woodland to open snowfields with the high peaks of the range on the horizon.",
        ],
      },
      {
        heading: "The beauty of winter in the Himalayas",
        paragraphs: [
          "Winter changes the character of a mountain landscape completely. Snow softens the outlines of rocks and trees, sound carries differently and the light in the early morning can turn the surrounding peaks gold and pink before the sun climbs higher.",
          "Clear winter skies also make for remarkable nights. Away from city lights, campsites in the mountains can offer a view of the stars that many travelers remember long after the journey has ended.",
        ],
        image: images.starryPeaks,
        imageAlt: "Mountain peaks under a starry night sky",
      },
      {
        heading: "What makes the region special",
        paragraphs: [
          "Part of the charm of Kedarkantha is that it combines natural beauty with a strong sense of place. The villages around the trailhead have their own traditions, architecture and rhythm of daily life, and spending time there adds depth to the journey.",
          "The forests themselves are another highlight. Walking beneath tall conifers dusted with snow, with only the sound of footsteps and the occasional bird, is a very different experience from the busy hill stations many visitors know.",
        ],
      },
      {
        heading: "Seasonal considerations",
        paragraphs: [
          "Snow conditions in the Himalayas vary from year to year and even from week to week. A route that is easy to follow one month may be covered in deep snow the next, and temperatures at higher camps can fall well below freezing, particularly at night.",
          "Weather can also change quickly in the mountains. Experienced organizers monitor conditions closely and may adjust plans, shorten a route or turn back when it is not safe to continue. Flexibility is an important part of any winter journey.",
        ],
      },
      {
        heading: "Before you plan your journey",
        paragraphs: [
          "A winter trek involves sustained walking at altitude in cold conditions, so it is not suitable for everyone. It is worth honestly assessing your fitness, preparing with regular exercise in the weeks beforehand and speaking to a doctor if you have any medical concerns about altitude or cold.",
          "Proper layered clothing, waterproof footwear and guidance from a qualified, experienced team make a real difference to both safety and enjoyment. Ask questions about the itinerary, group size, safety practices and what is included before you commit, so you can travel with confidence.",
        ],
      },
    ],
  },
  {
    id: 2,
    slug: "discovering-manali",
    title: "Discovering the Beauty of Manali",
    headingLead: "Discovering the Beauty",
    headingAccent: "of Manali",
    category: "Travel Guides",
    excerpt: "Explore beautiful valleys, peaceful mountain towns and the natural charm of Himachal Pradesh.",
    coverImage: images.valleyLight,
    imageAlt: "Sunlight falling across a green mountain valley",
    publicationDate: null,
    intro: [
      "Set in the Kullu valley of Himachal Pradesh, with the Beas river running close by, Manali has long been one of the most loved mountain towns in northern India. It is a place where orchards, forests and snow peaks sit side by side.",
      "Whether you are looking for a relaxed escape or a starting point for adventures further into the mountains, this guide offers a simple introduction to what Manali and its surroundings have to offer.",
    ],
    articleSections: [
      {
        heading: "An introduction to Manali",
        paragraphs: [
          "Manali sits at the northern end of the Kullu valley, surrounded by mountains on every side. The town has grown considerably over the years, yet just a short walk away from the busier streets you can still find quiet lanes, old wooden houses and fields framed by forest.",
          "For many travelers, Manali is both a destination and a gateway. Some come simply to enjoy the cool air and mountain views, while others use it as a base for exploring the high valleys and passes beyond.",
        ],
      },
      {
        heading: "Mountain landscapes and local culture",
        paragraphs: [
          "The landscapes around Manali change with altitude. Lower slopes are covered in deodar forest and apple orchards, while higher up the trees thin out and give way to alpine meadows and rocky ridgelines.",
          "Local culture is just as much a part of the experience. Traditional Himachali architecture, with its stone and timber walls, can be seen in older villages, and the Hadimba Devi Temple, set within a cedar forest, is one of the most visited landmarks in the area.",
        ],
      },
      {
        heading: "Places worth discovering",
        paragraphs: [
          "Old Manali, with its cafes and guesthouses, has a slower pace than the main town and is a pleasant place to spend an afternoon. Nearby villages such as Vashisht are known for their temples and hot springs.",
          "A little further away, Solang valley is a popular spot for views of snowy slopes and seasonal outdoor activities. Exploring at an unhurried pace, with time to sit and take in the scenery, is often the best way to appreciate the region.",
        ],
        image: images.forestLake,
        imageAlt: "A calm lake surrounded by forest and mountains",
      },
      {
        heading: "Different seasonal experiences",
        paragraphs: [
          "Manali feels quite different from one season to the next. Spring and early summer bring blossoms and green hillsides, while autumn offers crisp air and clear views. Winter can bring snow to the town and the surrounding slopes.",
          "The monsoon months can bring heavy rain, landslides and road closures in parts of Himachal Pradesh. Access to high mountain passes also depends on the season and on local regulations, so it is wise to check current conditions close to your travel dates.",
        ],
      },
      {
        heading: "Planning your mountain escape",
        paragraphs: [
          "Mountain roads can take longer to travel than distances on a map suggest, so build some extra time into your plans. Allowing a day to settle in is also helpful before attempting any higher altitude excursions.",
          "Choose experiences that match your interests and comfort level, from gentle village walks to more demanding treks. If you are unsure, an experienced travel organizer can help you find an itinerary that suits you.",
        ],
      },
    ],
  },
  {
    id: 3,
    slug: "valley-of-flowers",
    title: "When the Himalayas Come Alive",
    headingLead: "When the Himalayas",
    headingAccent: "Come Alive",
    category: "Destinations",
    excerpt:
      "Discover the colorful alpine landscapes and extraordinary natural beauty of the Valley of Flowers.",
    coverImage: images.meadow,
    imageAlt: "A green alpine meadow beneath mountain slopes",
    publicationDate: null,
    intro: [
      "For a few months each year, a high valley in the Chamoli district of Uttarakhand transforms into one of the most colorful landscapes in the Himalayas. The Valley of Flowers National Park is celebrated for its alpine meadows, which come alive with wildflowers during the summer season.",
      "This article introduces the valley, what makes it so special and how to plan a visit that respects this protected landscape.",
    ],
    articleSections: [
      {
        heading: "Introducing the Valley of Flowers",
        paragraphs: [
          "The Valley of Flowers is a national park in the western Himalaya. Together with the nearby Nanda Devi National Park, it is recognized by UNESCO as a World Heritage Site for its outstanding natural beauty and biodiversity.",
          "Visitors usually reach the valley on foot, as there are no roads inside the park. The journey itself, through forest and alongside mountain streams, is part of the experience and builds a sense of anticipation for the meadows ahead.",
        ],
      },
      {
        heading: "A landscape filled with color",
        paragraphs: [
          "When the snow melts and the summer rains arrive, the valley floor is covered with flowers in shades of blue, pink, yellow, purple and white. The display changes over the weeks as different species come into bloom.",
          "Framed by steep mountain slopes, waterfalls and drifting clouds, the meadows create a scene that feels almost unreal. Many visitors find themselves walking more slowly here, stopping often to look closely at the details around them.",
        ],
      },
      {
        heading: "Natural diversity",
        paragraphs: [
          "Beyond its famous flowers, the valley supports a wide range of plants, birds, butterflies and mammals adapted to life at high altitude. Some of the plant species found here are rare or have traditional medicinal uses.",
          "This rich diversity is one of the main reasons the area is protected. It is a reminder that alpine landscapes can be both beautiful and fragile, shaped by a short growing season and a delicate balance of conditions.",
        ],
        image: images.peakClouds,
        imageAlt: "Snow peaks rising above a sea of clouds",
      },
      {
        heading: "Respecting protected landscapes",
        paragraphs: [
          "As a national park, the Valley of Flowers has rules designed to protect its environment. Visitors are expected to stay on marked paths, avoid picking flowers or plants and carry all waste back out with them.",
          "Overnight stays inside the park are not permitted, and entry is managed by the forest department. Following these guidelines helps ensure that the meadows remain as beautiful for future visitors as they are today.",
        ],
      },
      {
        heading: "Planning a responsible visit",
        paragraphs: [
          "The park is generally open only during the summer months, and the flowering season coincides with the monsoon. Rain, slippery trails and occasional landslides on the approach roads are possible, so flexible plans and good rain gear are essential.",
          "Reaching the valley involves several hours of walking with steady climbs at altitude, so a reasonable level of fitness is needed. Check current opening dates and permit requirements before you travel, and consider going with an experienced organizer who understands the region.",
        ],
      },
    ],
  },
  {
    id: 4,
    slug: "kashmir-beyond-the-postcards",
    title: "Kashmir Beyond the Postcards",
    headingLead: "Kashmir",
    headingAccent: "Beyond the Postcards",
    category: "Travel Guides",
    excerpt: "Discover breathtaking landscapes, local traditions and the timeless beauty of Kashmir.",
    coverImage: images.alpineLake,
    imageAlt: "A still alpine lake below high mountains",
    publicationDate: null,
    intro: [
      "Few places are as closely associated with natural beauty as Kashmir. Images of still lakes, wooden boats and snow capped peaks have been shared for generations, yet the region offers far more than a single postcard view.",
      "This guide looks beyond the familiar scenes to the landscapes, traditions and everyday moments that make a journey to Kashmir so memorable.",
    ],
    articleSections: [
      {
        heading: "Discovering Kashmir",
        paragraphs: [
          "The Kashmir valley is surrounded by high mountain ranges, with Srinagar at its heart. The city sits beside Dal Lake and is often the first stop for visitors, offering a gentle introduction to the region before heading into the mountains.",
          "Beyond Srinagar, meadows and valleys such as Gulmarg, Pahalgam and Sonamarg each have their own character, from open grasslands to pine forests and river valleys fed by mountain snow.",
        ],
      },
      {
        heading: "Lakes and mountain landscapes",
        paragraphs: [
          "Dal Lake is perhaps the most recognizable sight in Kashmir. Early mornings on the water, when mist hangs over the surface and shikaras glide quietly past, have a calm that is hard to find elsewhere.",
          "Further from the city, the scenery becomes wilder. Alpine lakes, rolling meadows and forested slopes change with every season, and on clear days the surrounding peaks feel close enough to touch.",
        ],
        image: images.lakeView,
        imageAlt: "A calm mountain lake reflecting the surrounding landscape",
      },
      {
        heading: "Local culture and traditions",
        paragraphs: [
          "Kashmir has a rich cultural heritage that is visible in its crafts, architecture and food. Fine Pashmina shawls, carpets, papier mache and intricate woodwork are all part of a long tradition of skilled craftsmanship.",
          "Hospitality is central to life here, and a cup of kahwa, a fragrant green tea often prepared with saffron and spices, is a common welcome. Taking time to visit local markets and speak with artisans adds a meaningful dimension to any trip.",
        ],
      },
      {
        heading: "Experiences worth exploring",
        paragraphs: [
          "A stay on a traditional houseboat, a quiet shikara ride and a walk through the historic Mughal gardens of Srinagar are among the experiences many visitors enjoy.",
          "Those who love the outdoors can explore meadow walks, gentle hikes and, in suitable seasons, higher mountain routes. As with any mountain region, the right choice depends on your interests, experience and fitness.",
        ],
      },
      {
        heading: "Planning your visit",
        paragraphs: [
          "Kashmir is beautiful throughout the year, but each season brings different conditions. Spring brings blossoms, summer offers green meadows, autumn turns the chinar trees golden and winter can bring heavy snow to many areas.",
          "Road access, weather and local travel guidance can change, so check current advisories close to your travel dates. Travelling with a knowledgeable organizer and respecting local customs will help you experience the region thoughtfully.",
        ],
      },
    ],
  },
  {
    id: 5,
    slug: "making-memories-in-the-mountains",
    title: "Making Memories in the Mountains",
    headingLead: "Making Memories",
    headingAccent: "in the Mountains",
    category: "Stories",
    excerpt:
      "Explore how shared journeys, quiet moments and beautiful landscapes make mountain travel memorable.",
    coverImage: images.hikers,
    imageAlt: "A group of trekkers walking along a mountain trail",
    publicationDate: null,
    intro: [
      "Ask people about their favourite journeys and they rarely describe an itinerary. Instead, they talk about a particular sunrise, a conversation by a campfire or the feeling of reaching a ridge and seeing the mountains open up in front of them.",
      "This piece reflects on why mountain travel so often leaves such a lasting impression, and how small moments can become the memories we carry for years.",
    ],
    articleSections: [
      {
        heading: "The beauty of slowing down",
        paragraphs: [
          "Everyday life moves quickly, and it is easy to rush from one thing to the next. In the mountains, the pace naturally changes. Walking uphill, waiting for the clouds to clear or sitting quietly by a stream encourages a slower rhythm.",
          "That slower pace leaves room to notice things: the sound of wind in the trees, the changing colour of the light, the taste of a simple meal after a long day outdoors. These details are often what makes a journey feel complete.",
        ],
      },
      {
        heading: "Connecting with nature",
        paragraphs: [
          "Spending time in wide open landscapes can shift your sense of perspective. Standing beneath high peaks or looking out over a valley tends to make everyday worries feel a little smaller.",
          "Nights in the mountains can be especially memorable. Clear skies, cool air and the glow of a tent under the stars create a sense of calm that many people find difficult to describe, yet easy to remember.",
        ],
        image: images.tentNight,
        imageAlt: "A glowing tent at night below the mountains",
      },
      {
        heading: "Shared travel experiences",
        paragraphs: [
          "Traveling with others adds another layer to the experience. Strangers at the start of a journey can become friends over shared meals, steep climbs and evenings spent swapping stories.",
          "There is something special about achieving a goal together, encouraging one another on a difficult stretch and celebrating at the end of the day. These shared moments often become the stories people tell long after they return home.",
        ],
      },
      {
        heading: "Discovering unfamiliar places",
        paragraphs: [
          "Mountain journeys often pass through villages and landscapes that feel very different from home. Meeting local people, learning about their way of life and trying regional food can be among the most rewarding parts of travel.",
          "Approaching these places with curiosity and respect opens the door to genuine connections. A simple greeting, a question asked with interest or a few minutes spent listening can turn an ordinary stop into a lasting memory.",
        ],
      },
      {
        heading: "Carrying memories home",
        paragraphs: [
          "Photographs help us remember where we have been, but the most meaningful memories are often the feelings attached to a place. The calm of an early morning, the satisfaction of a long walk and the warmth of good company tend to stay with us.",
          "Many travelers return home with a renewed appreciation for nature and for simple things. Perhaps that is the real gift of the mountains: they remind us to slow down, look around and value the moments we share.",
        ],
      },
    ],
  },
  {
    id: 6,
    slug: "thoughtful-mountain-travel",
    title: "A Thoughtful Guide to Mountain Travel",
    headingLead: "A Thoughtful Guide",
    headingAccent: "to Mountain Travel",
    category: "Travel Tips",
    excerpt: "Discover simple ways to approach mountain travel with preparation, curiosity and respect.",
    coverImage: images.mountainRoad,
    imageAlt: "A quiet road winding through a mountain landscape",
    publicationDate: null,
    intro: [
      "Mountain travel can be deeply rewarding, but it also asks something of us. Conditions can be unpredictable, distances can feel longer than expected and the places we visit are home to communities and ecosystems that deserve care.",
      "This guide shares a few simple principles that can help you plan a mountain journey with preparation, curiosity and respect.",
    ],
    articleSections: [
      {
        heading: "Choosing a suitable travel experience",
        paragraphs: [
          "Mountain journeys range from relaxed stays in hill towns to demanding high altitude treks. Not every experience suits every traveler, and the best choice is one that matches your fitness, experience and interests.",
          "Read itineraries carefully and look at daily walking times, altitude and terrain. If something feels beyond your current ability, it is perfectly sensible to choose a gentler option and build up gradually over time.",
        ],
      },
      {
        heading: "Understanding seasonal conditions",
        paragraphs: [
          "Seasons shape every aspect of mountain travel. Winter can bring snow and freezing temperatures, the monsoon can bring heavy rain and landslides, and spring and autumn often offer more settled weather, although conditions are never guaranteed.",
          "Altitude also deserves respect. Ascending gradually, staying hydrated and paying attention to how your body feels are important habits. If you have health concerns, speak to a medical professional before you travel.",
        ],
      },
      {
        heading: "Respecting local communities",
        paragraphs: [
          "Mountain villages are homes, not attractions. Dressing modestly where appropriate, asking before taking photographs of people and following local customs at religious sites are simple ways to show respect.",
          "Choosing locally run accommodation, eating regional food and buying from local artisans can also help ensure that travel benefits the communities that welcome visitors.",
        ],
      },
      {
        heading: "Caring for natural landscapes",
        paragraphs: [
          "High mountain environments recover slowly from damage. Staying on established trails, carrying all waste back with you and avoiding single use plastics wherever possible all help protect these places.",
          "Leave plants, stones and wildlife undisturbed, and keep noise to a minimum so that others can enjoy the quiet too. Small choices made by many travelers add up to a meaningful difference.",
        ],
        image: images.tent,
        imageAlt: "A tent pitched at a quiet mountain campsite",
      },
      {
        heading: "Planning with a qualified travel organizer",
        paragraphs: [
          "For treks and remote journeys in particular, traveling with a qualified and experienced organizer can make a significant difference to safety and enjoyment. Good organizers plan realistic itineraries, monitor weather and are prepared to change plans when needed.",
          "Before booking, ask about group sizes, the experience of the leaders, safety and emergency procedures and what is included. Clear answers to these questions will help you choose a journey with confidence.",
        ],
      },
    ],
  },
];

// Estimated reading time from the article text at roughly 200 words per minute.
const WORDS_PER_MINUTE = 200;
function readingTimeFor(article) {
  const text = [...article.intro, ...article.articleSections.flatMap((s) => [s.heading, ...s.paragraphs])].join(" ");
  const words = text.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`;
}

export const articles = rawArticles.map((article) => ({
  ...article,
  readingTime: article.readingTime ?? readingTimeFor(article),
  seo: article.seo ?? { title: `${article.title} | Tripophile Journal`, description: article.excerpt },
}));

// Newest first when every article has a publication date; otherwise keep editorial order.
const allDated = articles.every((a) => a.publicationDate);
export const orderedArticles = allDated
  ? [...articles].sort((a, b) => b.publicationDate.localeCompare(a.publicationDate))
  : articles;

export function getArticle(slug) {
  return articles.find((a) => a.slug === slug) ?? null;
}

export function getArticleSlugs() {
  return articles.map((a) => a.slug);
}

export function getLatestArticles(excludeSlug, limit = 5) {
  return orderedArticles.filter((a) => a.slug !== excludeSlug).slice(0, limit);
}

export function formatPublicationDate(date) {
  if (!date) return null;
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
