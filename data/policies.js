// Content for the four policy pages rendered by components/policies/PolicyPage.jsx.
//
// STATUS: DRAFT STRUCTURES FOR CLIENT REVIEW. No approved policy documents exist in the project.
// Each section lists only what it is expected to cover. No charges, percentages, deadlines,
// jurisdiction, data handling practices or binding terms are stated, on purpose.
//
// To publish an approved policy:
//   1. Replace each section's `covers` list with the approved wording in `paragraphs`.
//   2. Set `status: "approved"` and `lastUpdated` (e.g. "12 January 2027").
//   Approved pages are indexed by search engines; draft pages are marked noindex.

const draftNote =
  "The approved wording for this section has not been supplied yet. This section will cover:";

export const policies = {
  "cancellation-policy": {
    slug: "cancellation-policy",
    title: "Cancellation Policy",
    heading: "Cancellation",
    accent: "policy.",
    intro: "How trip cancellations are requested and handled, whether they are made by a traveler or by Tripophile.",
    status: "draft",
    lastUpdated: null,
    sections: [
      {
        id: "cancellation-requests",
        title: "Cancellation requests",
        covers: ["How to submit a cancellation request", "Information needed with a request", "How requests are acknowledged"],
      },
      {
        id: "customer-cancellations",
        title: "Cancellations by travelers",
        covers: ["Applicable cancellation charges, if any", "How timing affects a cancellation", "Transfers or changes to another departure, if offered"],
      },
      {
        id: "organizer-cancellations",
        title: "Cancellations by Tripophile",
        covers: ["Circumstances in which a trip may be cancelled", "How travelers are informed", "Options offered to affected travelers"],
      },
      {
        id: "itinerary-changes",
        title: "Itinerary changes",
        covers: ["Changes caused by weather, safety or local conditions", "How changes are communicated", "How changes affect a booking"],
      },
      {
        id: "assistance",
        title: "Assistance",
        covers: ["Who to contact about a cancellation", "Contact details and response expectations"],
      },
    ],
  },

  "refund-policy": {
    slug: "refund-policy",
    title: "Refund Policy",
    heading: "Refund",
    accent: "policy.",
    intro: "How refund eligibility is assessed and how approved refunds are processed.",
    status: "draft",
    lastUpdated: null,
    sections: [
      {
        id: "refund-eligibility",
        title: "Refund eligibility",
        covers: ["Situations in which a refund may apply", "Amounts or services that may not be refundable"],
      },
      {
        id: "refund-requests",
        title: "Refund requests",
        covers: ["How to request a refund", "Information and documents needed"],
      },
      {
        id: "processing",
        title: "Processing",
        covers: ["How requests are reviewed", "Expected processing timelines"],
      },
      {
        id: "payment-methods",
        title: "Payment methods",
        covers: ["How refunds are returned", "Handling of different payment methods"],
      },
      {
        id: "assistance",
        title: "Assistance",
        covers: ["Who to contact about a refund", "Contact details and response expectations"],
      },
    ],
  },

  "terms-and-conditions": {
    slug: "terms-and-conditions",
    title: "Terms & Conditions",
    heading: "Terms &",
    accent: "conditions.",
    intro: "The terms that will apply to bookings and journeys arranged with Tripophile.",
    status: "draft",
    lastUpdated: null,
    sections: [
      {
        id: "booking",
        title: "Booking",
        covers: ["How a booking is made and confirmed", "Information travelers must provide"],
      },
      {
        id: "payments",
        title: "Payments",
        covers: ["Payment schedule and accepted methods", "What the trip price includes and excludes"],
      },
      {
        id: "traveler-responsibilities",
        title: "Traveler responsibilities",
        covers: ["Health, fitness and documentation", "Conduct during the journey", "Following leader and safety instructions"],
      },
      {
        id: "itinerary-changes",
        title: "Itinerary changes",
        covers: ["Changes due to weather, safety or local conditions", "How changes are communicated"],
      },
      {
        id: "applicable-conditions",
        title: "Applicable conditions",
        covers: ["Related policies, including cancellation and refunds", "Limitations of responsibility", "Governing terms"],
      },
      {
        id: "contact",
        title: "Contact information",
        covers: ["How to reach Tripophile with questions about these terms"],
      },
    ],
  },

  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    heading: "Privacy",
    accent: "policy.",
    intro: "How information shared with Tripophile through this website and our services is handled.",
    status: "draft",
    lastUpdated: null,
    sections: [
      {
        id: "information-collected",
        title: "Information collected",
        covers: ["Information travelers provide directly", "Information collected automatically when using the website"],
      },
      {
        id: "information-usage",
        title: "How information is used",
        covers: ["Purposes for which information is used"],
      },
      {
        id: "data-sharing",
        title: "Data sharing",
        covers: ["Whether and with whom information is shared", "Service providers involved in a journey"],
      },
      {
        id: "retention",
        title: "Retention",
        covers: ["How long information is kept"],
      },
      {
        id: "cookies",
        title: "Cookies",
        covers: ["Use of cookies and similar technologies", "How to manage cookie preferences"],
      },
      {
        id: "user-choices",
        title: "Your choices",
        covers: ["Accessing, correcting or deleting information", "Opting out of communications"],
      },
      {
        id: "contact",
        title: "Contact information",
        covers: ["How to reach Tripophile with privacy questions"],
      },
    ],
  },
};

export const policyDraftNote = draftNote;

export const policyAssistance = {
  heading: "Need help with",
  accent: "a policy?",
  description: "If you have a question about any of our policies or a specific booking, our team is here to help.",
  cta: "Contact us",
  href: "/contact",
};

export const getPolicy = (slug) => policies[slug] ?? null;
