// Content for the Discover More pages linked from the footer:
// /trek-leaders, /faq, /partner-with-us and /gift-cards.
//
// CLIENT INFORMATION STILL NEEDED (nothing below is invented on purpose):
//   Trek leaders: no verified team profiles exist in the project, so `trekLeaders.team` is empty
//     and the page shows an empty state. Add real profiles (with permission and real photos) here.
//   FAQs: answers are general guidance only. They state no policy, price, deadline or guarantee
//     and point to the policy pages and the Contact page for specifics.
//   Gift cards: no denominations, validity, redemption terms or payment flow exist yet.
//   Partner form: nothing is sent or stored; it reuses submitEnquiry() from the Contact page.

import { images } from "@/data/site";

/* ------------------------------------------------------------------ */
/* Our Trek Leaders                                                     */
/* ------------------------------------------------------------------ */

// Stock portraits for the demonstration profiles below (free Unsplash License). They are NOT photos of
// Tripophile staff and must be replaced with real photographs of the actual team before launch.
const demoPhoto = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

export const trekLeaders = {
  hero: {
    label: "Our trek leaders",
    heading: "Meet the people",
    accent: "behind the trails.",
    description:
      "Every mountain journey is shaped by the people who lead it: their knowledge of the terrain, their care in preparation and their respect for the places we visit.",
  },
  intro: {
    eyebrow: "Why it matters",
    title: "Good journeys are",
    accent: "led with care.",
    points: [
      {
        icon: "Compass",
        title: "Knowledge of the mountains",
        text: "Understanding of routes, weather and local conditions helps every group move through the mountains with confidence.",
      },
      {
        icon: "ClipboardCheck",
        title: "Thoughtful preparation",
        text: "Careful planning before and during a trip lets travelers focus on the experience rather than the logistics.",
      },
      {
        icon: "HeartHandshake",
        title: "Meaningful experiences",
        text: "A good leader connects travelers with the landscape, the culture and the communities along the way.",
      },
    ],
  },
  teamHeading: {
    eyebrow: "The team",
    title: "Our",
    accent: "trek leaders.",
  },
  // DEMONSTRATION PROFILES: fictional people for layout and review only, NOT Tripophile employees.
  // isDemo: true shows a "Demo profile" tag in development. Before launch, replace each entry with a
  // verified profile (shared with the person's permission) and a real photograph of that person.
  // Fields: { id, name, image, designation, biography, experience }. image: URL string, or null to
  // show the neutral "Photo coming soon" panel. To add a member, add another object to this array.
  team: [
    {
      id: "arjun-rawat",
      name: "Arjun Rawat",
      image: demoPhoto("1552098933-da61487f6645"), // Stock photo by Prateek Katyal, Unsplash License: https://unsplash.com/photos/Zfw37lF0Bck
      designation: "Senior Trek Leader",
      biography: "A passionate mountain enthusiast with a love for Himalayan landscapes, local culture and meaningful outdoor experiences.",
      experience: "8 years",
      isDemo: true,
    },
    {
      id: "neha-sharma",
      name: "Neha Sharma",
      image: demoPhoto("1548655820-79455645a1bd"), // Stock photo by Joel Mott, Unsplash License: https://unsplash.com/photos/DgHoxtFuJZ8
      designation: "Trek Leader",
      biography: "An enthusiastic traveler who enjoys connecting with people, discovering new trails and creating memorable group experiences.",
      experience: "5 years",
      isDemo: true,
    },
    {
      id: "rohan-negi",
      name: "Rohan Negi",
      image: demoPhoto("1655459936211-3acceea7129d"), // Stock photo by Hemraj Rijal, Unsplash License: https://unsplash.com/photos/y3swVepRPC8
      designation: "Mountain Guide",
      biography: "A mountain enthusiast with a deep appreciation for Uttarakhand's valleys, forests and regional traditions.",
      experience: "6 years",
      isDemo: true,
    },
    {
      id: "priya-thakur",
      name: "Priya Thakur",
      image: demoPhoto("1580931618400-1dc119263ef7"), // Stock photo by Unsplash contributor, Unsplash License: https://unsplash.com/photos/xRNsuFYCeq0
      designation: "Adventure Coordinator",
      biography: "Passionate about thoughtful travel planning, outdoor exploration and bringing people together through shared adventures.",
      experience: "4 years",
      isDemo: true,
    },
    {
      id: "vikram-bisht",
      name: "Vikram Bisht",
      image: demoPhoto("1663197881581-20bca0061b49"), // Stock photo by Ali Kazal, Unsplash License: https://unsplash.com/photos/dpaCQ-v-Vxg
      designation: "Expedition Coordinator",
      biography: "An outdoor enthusiast who enjoys exploring mountain landscapes and coordinating memorable travel experiences.",
      experience: "7 years",
      isDemo: true,
    },
  ],
  emptyState: {
    title: "Team profiles are on their way.",
    text: "We are preparing introductions to the people who lead our journeys. Until then, our team is happy to answer any questions about who will guide your trip.",
    cta: "Ask our team",
    href: "/contact",
  },
};

/* ------------------------------------------------------------------ */
/* FAQs                                                                 */
/* ------------------------------------------------------------------ */

export const faqPage = {
  hero: {
    label: "FAQs",
    heading: "Your questions,",
    accent: "answered.",
    description:
      "General answers to common questions about travelling with Tripophile. For anything specific to your trip, our team is always happy to help.",
  },
  // answer: plain text. link (optional): { label, href } shown after the answer.
  categories: [
    {
      id: "general",
      title: "General travel",
      items: [
        {
          question: "What kind of journeys does Tripophile offer?",
          answer:
            "We focus on Himalayan treks, destination tours and outdoor adventures. You can browse current journeys on our treks and destination pages.",
          link: { label: "Explore Uttarakhand treks", href: "/treks/uttarakhand" },
        },
        {
          question: "I am new to trekking. Can I still join?",
          answer:
            "Many travelers start with easier routes. Each trek lists a difficulty level, and our team can help you choose a journey that suits your experience and fitness.",
          link: { label: "Talk to our team", href: "/contact" },
        },
      ],
    },
    {
      id: "booking",
      title: "Booking",
      items: [
        {
          question: "How do I book a trip?",
          answer:
            "Send us an enquiry with your preferred journey and dates. Our team will get in touch to confirm availability and share the details you need before booking.",
          link: { label: "Send an enquiry", href: "/contact" },
        },
        {
          question: "Where can I find the terms that apply to my booking?",
          answer:
            "The terms that apply to bookings, payments and traveler responsibilities are set out in our Terms & Conditions. Please read them before confirming a trip.",
          link: { label: "Read the Terms & Conditions", href: "/terms-and-conditions" },
        },
      ],
    },
    {
      id: "preparation",
      title: "Trip preparation",
      items: [
        {
          question: "How should I prepare for a trek?",
          answer:
            "Regular walking, stair climbing and cardio in the weeks before your trip make a real difference. Our blog has practical guides on fitness, packing and mountain travel.",
          link: { label: "Read travel guides", href: "/blog" },
        },
        {
          question: "What should I pack?",
          answer:
            "Packing depends on the route, the season and the altitude. We recommend confirming a packing list for your specific journey with our team before you travel.",
          link: { label: "Ask about your trip", href: "/contact" },
        },
      ],
    },
    {
      id: "destinations",
      title: "Destinations",
      items: [
        {
          question: "Which destinations do you cover?",
          answer:
            "Our destination pages show where we currently travel, along with highlights, seasons and suggested experiences for each region.",
          link: { label: "Explore Uttarakhand", href: "/destinations/uttarakhand" },
        },
        {
          question: "When is the best time to visit the mountains?",
          answer:
            "It depends on the destination and the experience you are looking for. Each destination page includes seasonal guidance, and our team can advise on specific dates.",
        },
      ],
    },
    {
      id: "groups",
      title: "Group travel",
      items: [
        {
          question: "Can you organize trips for groups, families or companies?",
          answer:
            "Yes, we are happy to discuss group journeys. Share your group size, preferred dates and interests, and our team will get back to you with options.",
          link: { label: "Plan a group trip", href: "/contact" },
        },
      ],
    },
    {
      id: "cancellations",
      title: "Cancellations and refunds",
      items: [
        {
          question: "What happens if I need to cancel my trip?",
          answer:
            "Cancellation terms are set out in our Cancellation Policy. Please contact our team as early as possible if your plans change.",
          link: { label: "Read the Cancellation Policy", href: "/cancellation-policy" },
        },
        {
          question: "How do refunds work?",
          answer: "Refund eligibility and processing are described in our Refund Policy. Our team can help with any questions about a specific booking.",
          link: { label: "Read the Refund Policy", href: "/refund-policy" },
        },
        {
          question: "What if weather or local conditions affect my trip?",
          answer:
            "Mountain conditions can change quickly and may affect routes or schedules. How itinerary changes are handled is described in our Terms & Conditions.",
          link: { label: "Read the Terms & Conditions", href: "/terms-and-conditions" },
        },
      ],
    },
  ],
  cta: {
    heading: "Still have",
    accent: "a question?",
    description: "Our team is happy to help with anything not covered here.",
    cta: "Contact us",
    href: "/contact",
  },
};

/* ------------------------------------------------------------------ */
/* Partner With Us                                                      */
/* ------------------------------------------------------------------ */

export const partnerPage = {
  hero: {
    label: "Partner with us",
    heading: "Great journeys",
    accent: "begin together.",
    description:
      "We are always glad to connect with people and organizations who share our care for meaningful, well planned travel.",
  },
  opportunitiesHeading: {
    eyebrow: "Partnership opportunities",
    title: "Who we",
    accent: "work with.",
    text: "If your work helps travelers experience the mountains well, we would like to hear from you.",
  },
  opportunities: [
    {
      icon: "Briefcase",
      title: "Travel agencies",
      text: "Offer your clients thoughtfully planned mountain journeys and destination experiences.",
    },
    {
      icon: "BedDouble",
      title: "Hospitality providers",
      text: "Homestays, guesthouses, lodges and camps that welcome travelers along the way.",
    },
    {
      icon: "MapPinned",
      title: "Local travel professionals",
      text: "Guides, transport operators and specialists with deep knowledge of their region.",
    },
    {
      icon: "Landmark",
      title: "Tourism organizations",
      text: "Bodies and associations working to promote responsible travel and local communities.",
    },
  ],
  image: images.hikers,
  imageAlt: "A group of hikers walking together along a mountain trail",
  form: {
    heading: "Start a conversation.",
    text: "Tell us a little about your organization and the partnership you have in mind.",
    submitLabel: "Send partnership enquiry",
    partnershipTypes: ["Travel agency", "Hospitality provider", "Local travel professional", "Tourism organization", "Other"],
  },
};

/* ------------------------------------------------------------------ */
/* Gift Cards                                                           */
/* ------------------------------------------------------------------ */

export const giftCardPage = {
  hero: {
    label: "Gift cards",
    heading: "Gift an",
    accent: "unforgettable journey.",
    description:
      "Share the mountains with someone you care about. A Tripophile gift is an invitation to explore, breathe deeper and make new memories.",
  },
  intro: {
    eyebrow: "A gift of experiences",
    title: "More than a present,",
    accent: "a memory.",
    text: "Whether it is a birthday, an anniversary or a thank you, a journey is a gift that stays with someone long after the trip ends.",
  },
  // General gifting notes only. No denominations, validity, redemption terms or payment exist yet.
  points: [
    { icon: "Gift", title: "For every occasion", text: "Celebrate birthdays, anniversaries, milestones or simply say thank you." },
    { icon: "Mountain", title: "Gift an experience", text: "Give someone the chance to discover the mountains on a journey of their choosing." },
    { icon: "MessageCircle", title: "Personal guidance", text: "Our team will talk you through current gifting options and help you choose." },
  ],
  card: {
    eyebrow: "Gift card",
    title: "An adventure",
    accent: "awaits.",
    caption: "Preview only",
  },
  enquiry: {
    text: "Gift card details are shared on request. Get in touch and our team will help you plan the perfect gift.",
    cta: "Gift Card Enquiry",
    href: "/contact",
  },
};
