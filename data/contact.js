// Content for the standalone Contact page (/contact).
//
// BUSINESS DETAILS: phone, email and address are reused from `contact` in data/site.js so the
// page matches the header and footer. They have not been verified as real business details.
// Working hours and WhatsApp are not available anywhere in the project and are placeholders.
// Confirm every value marked below before this page goes live.

import { contact, images } from "@/data/site";

const PLACEHOLDER = "To be confirmed";

export const contactDetails = {
  phone: contact.phone, // UNVERIFIED: from data/site.js
  email: contact.email, // UNVERIFIED: from data/site.js
  address: contact.address, // UNVERIFIED: from data/site.js
  hours: null, // PLACEHOLDER: no working hours exist in the project yet
  whatsapp: null, // PLACEHOLDER: no WhatsApp number exists in the project yet (digits only, e.g. "919800000000")
};

const telHref = (phone) => (phone ? `tel:${phone.replace(/\s/g, "")}` : null);

export const contactHero = {
  label: "Contact us",
  heading: "Every adventure",
  accent: "starts with a hello.",
  description:
    "Have a question, a destination in mind or an adventure you have always wanted to experience? We would love to hear from you.",
  image: images.peakClouds,
  imageAlt: "Snow peaks rising above the clouds",
};

/** Contact cards for the given details (the admin Settings values; see app/contact/page.jsx). */
export const buildContactMethods = (contactDetails) => [
  {
    icon: "Phone",
    title: "Give us a call",
    text: "Speak with our team about your next adventure.",
    detail: contactDetails.phone ?? PLACEHOLDER,
    href: telHref(contactDetails.phone),
  },
  {
    icon: "Mail",
    title: "Drop us an email",
    text: "Share your travel plans or send us your questions.",
    detail: contactDetails.email ?? PLACEHOLDER,
    href: contactDetails.email ? `mailto:${contactDetails.email}` : null,
  },
  {
    icon: "MessageCircle",
    title: "Let's chat",
    text: "Connect with our team for travel enquiries.",
    detail: "WhatsApp",
    href: contactDetails.whatsapp ? `https://wa.me/${String(contactDetails.whatsapp).replace(/\D/g, "")}` : null, // no link until a number exists
  },
];

export const buildContactInfo = (contactDetails) => ({
  eyebrow: "Get in touch",
  title: "Let's plan something",
  accent: "extraordinary.",
  text: "Whether you already know where you want to go or are simply exploring your options, our team is here to help you discover the right experience.",
  rows: [
    { icon: "Phone", label: "Phone", value: contactDetails.phone ?? PLACEHOLDER, href: telHref(contactDetails.phone) },
    {
      icon: "Mail",
      label: "Email",
      value: contactDetails.email ?? PLACEHOLDER,
      href: contactDetails.email ? `mailto:${contactDetails.email}` : null,
    },
    { icon: "MapPin", label: "Office location", value: contactDetails.address ?? PLACEHOLDER, href: null },
    { icon: "Clock", label: "Working hours", value: contactDetails.hours ?? PLACEHOLDER, href: null },
  ],
});

// Defaults from this file, used when no settings are stored.
export const contactMethods = buildContactMethods(contactDetails);
export const contactInfo = buildContactInfo(contactDetails);

export const enquiryForm = {
  heading: "Send us a message",
  text: "Tell us a little about your plans and how we can help.",
  submitLabel: "Send enquiry",
  interests: [
    "Trekking Adventures",
    "Destination Tours",
    "Spiritual Journeys",
    "Group and Corporate Trips",
    "Customized Travel",
    "General Enquiry",
    "Other",
  ],
  destinations: ["Uttarakhand", "Himachal Pradesh", "Kashmir", "Ladakh", "Sikkim", "Meghalaya", "Not decided yet", "Other"],
};

export const contactCta = {
  heading: "The mountains",
  accent: "are calling.",
  description: "Not sure where to begin? Connect with our team and explore your next adventure.",
  cta: "Talk to our team",
  href: "#enquiry", // scrolls to the enquiry form on this page
};
