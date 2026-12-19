// Field schemas for the full-page content editors (_components/editor/ContentEditor.jsx).
// Plain data only. Each content type in _data/contentTypes.js points at one of these schemas, and
// the same schema drives the Add and Edit pages. To add an editor, add a schema and a content type.
//
// Field types:
//   text | number | date | textarea | select (options) | slug (source) | richtext (toolbar: "basic" | "full")
//   image (single, drag and drop; size: "lg" for a large drop area) | gallery (multiple, reorderable)
//   repeater (fields: [...subfields], itemLabel, numbered?) — subfields may use text | textarea | select | date | image
//   switch (checkbox) | checklist (options: [{ value, label }], stores the checked values)
// Common keys: name, label, help, placeholder, required (needed to publish), half (two per row)

import { destinationIcons } from "@/components/destinations/icons";
import { blogCategories } from "@/data/blog";
import { DEFAULT_TREK_CATEGORIES } from "@/lib/content/trekCategories";
import { DESTINATION_CATEGORIES } from "@/lib/content/navigation";
import { PACKAGE_CATEGORIES } from "@/lib/content/packageView";

// Suggested regions for the trek editor; regions already used by saved treks are added in the admin.
export const trekRegionSuggestions = ["Uttarakhand", "Himachal Pradesh", "Kashmir", "Ladakh", "Sikkim"];
const regions = trekRegionSuggestions;

const faqRepeater = {
  type: "repeater",
  name: "faqs",
  label: "Frequently asked questions",
  itemLabel: "Question",
  addLabel: "Add question",
  fields: [
    { name: "question", label: "Question", type: "text" },
    { name: "answer", label: "Answer", type: "textarea" },
  ],
};

// Package sections shared by the trek and destination editors.
const highlightsRepeater = (label) => ({ type: "repeater", name: "highlights", label, itemLabel: "Highlight", addLabel: "Add highlight", fields: [{ name: "text", label: "Highlight", type: "text" }] });

const itinerarySection = {
  id: "itinerary",
  title: "Day by day itinerary",
  description: "Shown as an expandable day by day list. Use the arrows to reorder days.",
  fields: [
    {
      type: "switch",
      name: "provisional",
      label: "Sample content",
      switchLabel: "Mark the itinerary and inclusions as provisional until confirmed",
      help: "Shows a provisional note on the page. Turn off once the plan is confirmed.",
    },
    {
      type: "repeater",
      name: "itinerary",
      label: "Itinerary",
      itemLabel: "Day",
      numbered: true,
      addLabel: "Add day",
      fields: [
        { name: "title", label: "Title", type: "text", placeholder: "e.g. Dehradun to Sankri" },
        { name: "details", label: "Details", type: "richtext", toolbar: "basic" },
        { name: "distance", label: "Distance or drive time", type: "text", half: true },
        { name: "altitude", label: "Altitude", type: "text", half: true },
        { name: "image", label: "Photo (optional)", type: "image" },
      ],
    },
  ],
};

const inclusionsSection = {
  id: "inclusions",
  title: "Inclusions and exclusions",
  fields: [
    { type: "repeater", name: "inclusions", label: "Included", itemLabel: "Inclusion", addLabel: "Add inclusion", fields: [{ name: "text", label: "Included item", type: "text" }] },
    { type: "repeater", name: "exclusions", label: "Not included", itemLabel: "Exclusion", addLabel: "Add exclusion", fields: [{ name: "text", label: "Excluded item", type: "text" }] },
  ],
};

/** Search and sharing fields of a page. Empty fields fall back to the page name, summary and cover. */
const seoSection = (example) => ({
  id: "seo",
  title: "Search and sharing",
  description: "How the page appears in search results and when shared. Leave empty to use the name, summary and cover photo.",
  fields: [
    { type: "text", name: "seoTitle", label: "Meta title", placeholder: `e.g. ${example}`, help: "About 50 to 60 characters." },
    { type: "textarea", name: "seoDescription", label: "Meta description", rows: 2, help: "About 150 characters." },
    { type: "image", name: "seoImage", label: "Social sharing image", help: "Shown when the page is shared. Landscape, about 1200 × 630." },
  ],
});

export const trekEditor = {
  description: "Build a complete trek listing. Use Preview to see it as travelers would.",
  titleField: "name",
  sections: [
    {
      id: "media",
      title: "Photographs",
      description: "A strong cover photo and a few gallery images bring the listing to life.",
      fields: [
        { type: "image", name: "cover", label: "Cover image", required: true, size: "lg", help: "Shown as the large hero image. Landscape photos work best." },
        { type: "gallery", name: "gallery", label: "Gallery images", help: "Drag to reorder. The order here is the order on the page." },
      ],
    },
    {
      id: "details",
      title: "Trek details",
      description: "Core information shown in the hero and the quick facts strip.",
      fields: [
        { type: "text", name: "name", label: "Trek name", required: true, placeholder: "e.g. Kedarkantha Winter Trek" },
        { type: "slug", name: "slug", label: "URL slug", source: "name", prefix: "/treks/", required: true },
        {
          type: "text",
          name: "region",
          label: "Region",
          suggestions: regions,
          placeholder: "Choose or type a region",
          help: "Pick an existing region or type a new one. A region appears in the Treks menu once it has a published trek.",
          required: true,
          half: true,
        },
        { type: "text", name: "location", label: "Location", placeholder: "e.g. Sankri, Uttarkashi", half: true },
        { type: "number", name: "price", label: "Price per person (₹)", half: true, help: "Leave empty to show Price on request on the website." },
        { type: "switch", name: "priceIndicative", label: "Indicative price", switchLabel: "Show as an indicative price until the client confirms it", help: "Turn off once the price is confirmed.", half: true },
        { type: "text", name: "duration", label: "Duration", placeholder: "e.g. 6 days, 5 nights", required: true, half: true },
        { type: "select", name: "difficulty", label: "Difficulty", options: ["Easy", "Easy to moderate", "Moderate", "Moderate to difficult", "Difficult"], emptyLabel: "Not specified", half: true, help: "Optional. Leave as Not specified to hide the difficulty on the website." },
        { type: "text", name: "altitude", label: "Maximum altitude", placeholder: "e.g. 12,500 ft", half: true },
        { type: "text", name: "season", label: "Best season", placeholder: "e.g. December to April", half: true },
      ],
    },
    {
      id: "navigation",
      title: "Navigation menu",
      description: "The featured card in the website's Treks menu.",
      fields: [
        {
          type: "switch",
          name: "navFeatured",
          label: "Featured card",
          switchLabel: "Show as the featured card in the Treks menu",
          help: "If several treks are featured, the most recently updated published one is shown.",
          half: true,
        },
        { type: "text", name: "navTagline", label: "Featured card text", placeholder: "e.g. Our most loved snow summit", help: "Optional. The summary is used when left empty.", half: true },
      ],
    },
    {
      id: "categories",
      title: "Trail categories",
      description: "The filters and trail cards on the region page.",
      fields: [
        {
          type: "checklist",
          name: "categories",
          label: "Trail categories",
          options: DEFAULT_TREK_CATEGORIES.map((c) => ({ value: c.id, label: c.label })),
          help: "Optional. Categories added to a region under Trek Regions are listed here too.",
        },
      ],
    },
    {
      id: "departures",
      title: "Departure dates",
      description: "Simple date list without seats or prices. Add batches with seats, prices and discounts under Departures in the menu; once a trek has published departures there, they are shown instead of these dates.",
      fields: [
        {
          type: "repeater",
          name: "departures",
          label: "Departures",
          itemLabel: "Departure",
          addLabel: "Add departure",
          fields: [
            { name: "date", label: "Start date", type: "date", half: true },
            { name: "note", label: "Note", type: "text", placeholder: "e.g. Few seats left", half: true },
          ],
        },
      ],
    },
    {
      id: "overview",
      title: "Overview",
      description: "How the trek is introduced on the page.",
      fields: [
        { type: "textarea", name: "summary", label: "Short description", required: true, help: "One or two sentences shown under the trek name." },
        { type: "richtext", name: "introduction", label: "Detailed introduction", toolbar: "basic" },
        highlightsRepeater("Trek highlights"),
      ],
    },
    itinerarySection,
    inclusionsSection,
    { id: "faqs", title: "FAQs", fields: [faqRepeater] },
    seoSection("Kedarkantha Winter Trek | Tripophile"),
  ],
};

// Mirrors the public destination template (components/destinations/DestinationPage.jsx):
//   hero -> DestinationHero, quickFacts -> "quick-facts", seasons -> "seasons",
//   attractions and experiences -> "experience-grid", faqs -> "faq".
// Overview, gallery and custom sections have no public section type yet; the preview shows them
// with matching preview-only blocks.
export const destinationEditor = {
  description: "Build a destination page from the same sections the website uses.",
  titleField: "name",
  sections: [
    {
      id: "media",
      title: "Photographs",
      description: "The hero photo opens the page; gallery images appear further down.",
      fields: [
        { type: "image", name: "heroImage", label: "Hero image", required: true, size: "lg", help: "Full width hero background. Landscape photos work best." },
        { type: "gallery", name: "gallery", label: "Gallery images", help: "Drag to reorder." },
      ],
    },
    {
      id: "details",
      title: "Destination details",
      fields: [
        { type: "text", name: "name", label: "Destination name", required: true, placeholder: "e.g. Himachal Pradesh" },
        { type: "slug", name: "slug", label: "URL slug", source: "name", prefix: "/destinations/", required: true },
        { type: "text", name: "region", label: "Region", placeholder: "e.g. Western Himalaya", required: true, half: true },
        { type: "text", name: "location", label: "Location", placeholder: "e.g. India", half: true },
        { type: "text", name: "duration", label: "Duration", placeholder: "e.g. 6 days, 5 nights", half: true },
        {
          type: "text",
          name: "trekRegion",
          label: "Trek region",
          suggestions: regions,
          placeholder: "Same as the destination name",
          help: "Published treks of this region are shown in the trek carousel. Leave empty to use treks whose region matches the destination name.",
        },
      ],
    },
    {
      id: "navigation",
      title: "Navigation menu",
      description: "Where this destination appears in the website's Destinations menu once published.",
      fields: [
        { type: "select", name: "navCategory", label: "Menu category", options: DESTINATION_CATEGORIES, defaultValue: DESTINATION_CATEGORIES[0], required: true, half: true, help: "The Destinations menu column: Domestic, International or Pilgrimage." },
        {
          type: "switch",
          name: "navFeatured",
          label: "Featured card",
          switchLabel: "Show as the featured card in the menu",
          help: "If several destinations are featured, the most recently updated one is shown.",
          half: true,
        },
        { type: "text", name: "navTagline", label: "Featured card text", placeholder: "e.g. Our first trail across the border", help: "Optional. The short description is used when left empty." },
      ],
    },
    {
      id: "hero",
      title: "Hero",
      description: "Matches the destination hero on the website: heading, subtitle, starting price and button.",
      fields: [
        { type: "text", name: "heroHeading", label: "Hero heading", required: true, placeholder: "e.g. Find Your Adventure in the Himalayas" },
        { type: "text", name: "heroAccent", label: "Highlighted phrase", help: "Part of the heading shown in golden italics, e.g. the Himalayas.", half: true },
        { type: "text", name: "heroCta", label: "Button label", placeholder: "e.g. Explore Treks", half: true },
        { type: "textarea", name: "heroSubtitle", label: "Hero subtitle" },
        { type: "number", name: "heroPrice", label: "Starting price (₹)", half: true, help: "Leave empty to show Price on request on the website." },
        { type: "number", name: "heroOriginalPrice", label: "Original price (₹)", half: true },
        { type: "switch", name: "priceIndicative", label: "Indicative price", switchLabel: "Show as an indicative price until the client confirms it", help: "Turn off once the price is confirmed.", half: true },
      ],
    },
    {
      id: "overview",
      title: "Overview",
      fields: [
        { type: "textarea", name: "summary", label: "Short description", required: true },
        { type: "richtext", name: "introduction", label: "Detailed introduction", toolbar: "basic" },
        highlightsRepeater("Highlights"),
      ],
    },
    {
      id: "quick-facts",
      title: "Quick facts",
      description: "The compact strip below the hero.",
      fields: [
        {
          type: "repeater",
          name: "quickFacts",
          label: "Quick facts",
          itemLabel: "Fact",
          addLabel: "Add fact",
          fields: [
            { name: "icon", label: "Icon", type: "select", options: Object.keys(destinationIcons), half: true },
            { name: "label", label: "Label", type: "text", placeholder: "e.g. Best Season", half: true },
            { name: "value", label: "Value", type: "text", placeholder: "e.g. March to June" },
          ],
        },
      ],
    },
    {
      id: "seasons",
      title: "Best time to visit",
      description: "Shown in the seasonal explorer.",
      fields: [
        {
          type: "repeater",
          name: "seasons",
          label: "Seasons",
          itemLabel: "Season",
          addLabel: "Add season",
          fields: [
            { name: "name", label: "Season", type: "text", placeholder: "e.g. Spring", half: true },
            { name: "months", label: "Months", type: "text", placeholder: "e.g. March to May", half: true },
            { name: "text", label: "Description", type: "textarea" },
            { name: "image", label: "Season photo", type: "image" },
          ],
        },
      ],
    },
    {
      id: "attractions",
      title: "Popular attractions",
      fields: [
        {
          type: "repeater",
          name: "attractions",
          label: "Attractions",
          itemLabel: "Attraction",
          addLabel: "Add attraction",
          fields: [
            { name: "title", label: "Name", type: "text" },
            { name: "text", label: "Short description", type: "textarea" },
            { name: "image", label: "Photo", type: "image" },
          ],
        },
      ],
    },
    {
      id: "experiences",
      title: "Featured experiences",
      fields: [
        {
          type: "repeater",
          name: "experiences",
          label: "Experiences",
          itemLabel: "Experience",
          addLabel: "Add experience",
          fields: [
            { name: "title", label: "Title", type: "text" },
            { name: "text", label: "Short description", type: "textarea" },
            { name: "image", label: "Photo", type: "image" },
          ],
        },
      ],
    },
    itinerarySection,
    inclusionsSection,
    { id: "faqs", title: "FAQs", fields: [faqRepeater] },
    {
      id: "custom",
      title: "Additional content sections",
      description: "Optional text sections shown after the main content.",
      fields: [
        {
          type: "repeater",
          name: "customSections",
          label: "Content sections",
          itemLabel: "Section",
          addLabel: "Add section",
          fields: [
            { name: "heading", label: "Heading", type: "text" },
            { name: "body", label: "Content", type: "textarea" },
          ],
        },
      ],
    },
    seoSection("Explore Uttarakhand | Tripophile"),
  ],
};

// Mirrors the public article template (components/blog/BlogDetailPage.jsx): the hero uses the
// featured image, category, title (with optional highlighted part), date and reading time; the body
// is the rich text content.
// Tour packages of a destination (admin Packages). The Destination dropdown lists saved destinations
// (filled in contentTypes.jsx); the page address is /destinations/<destination>/packages/<slug>.
export const packageEditor = {
  description: "A tour package listed on its destination page, with its own page and enquiry form.",
  titleField: "name",
  sections: [
    {
      id: "media",
      title: "Photographs",
      description: "The cover is used on the package card and as the page hero.",
      fields: [
        { type: "image", name: "cover", label: "Cover image", required: true, size: "lg", help: "Landscape photos work best." },
        { type: "gallery", name: "gallery", label: "Gallery images", help: "Drag to reorder. The order here is the order on the page." },
      ],
    },
    {
      id: "details",
      title: "Package details",
      fields: [
        { type: "text", name: "name", label: "Package name", required: true, placeholder: "e.g. Bali Highlights Escape" },
        { type: "slug", name: "slug", label: "URL slug", source: "name", prefix: "/packages/", required: true },
        { type: "select", name: "destination", label: "Destination", required: true, options: [], half: true, help: "The destination page that lists this package." },
        { type: "text", name: "duration", label: "Duration", placeholder: "e.g. 5 days, 4 nights", required: true, half: true },
        { type: "text", name: "route", label: "Stays", placeholder: "e.g. 2 nights Ubud, 2 nights Seminyak", help: "Optional. Where each night is spent." },
        { type: "number", name: "price", label: "Price per person (₹)", half: true, help: "Leave empty to show Price on request on the website." },
        { type: "number", name: "originalPrice", label: "Original price (₹)", half: true, help: "Optional. Only for a confirmed offer; shows the saving." },
        { type: "switch", name: "priceIndicative", label: "Indicative price", switchLabel: "Show as an indicative price until the client confirms it", help: "Turn off once the price is confirmed.", half: true },
        { type: "number", name: "order", label: "Listing order", half: true, help: "Optional. Lower numbers are listed first; others follow by price." },
        {
          type: "checklist",
          name: "categories",
          label: "Travel categories",
          options: PACKAGE_CATEGORIES.map((c) => ({ value: c.id, label: c.label })),
          help: "Tick every category that suits this package. Each one is a tab on the Explore Packages page.",
        },
      ],
    },
    {
      id: "overview",
      title: "Overview",
      fields: [
        { type: "textarea", name: "summary", label: "Short description", required: true, help: "One or two sentences shown on the card and under the package name." },
        { type: "richtext", name: "introduction", label: "Detailed introduction", toolbar: "basic" },
        highlightsRepeater("Package highlights"),
      ],
    },
    {
      id: "essentials",
      title: "Stay, meals and transport",
      description: "Shown as three cards near the top of the package page. Leave a field empty to hide its card.",
      fields: [
        { type: "textarea", name: "accommodation", label: "Accommodation", rows: 2, placeholder: "e.g. 4 nights in 4 star hotels on twin sharing" },
        { type: "textarea", name: "meals", label: "Meals", rows: 2, placeholder: "e.g. Daily breakfast" },
        { type: "textarea", name: "transport", label: "Transport", rows: 2, placeholder: "e.g. Private air conditioned car for transfers and sightseeing" },
      ],
    },
    itinerarySection,
    inclusionsSection,
    { id: "faqs", title: "FAQs", fields: [faqRepeater] },
    seoSection("Bali Highlights Escape, 5 Days | Tripophile"),
  ],
};

export const blogEditor = {
  description: "Write and format an article. Use Preview to see it in the website's blog template.",
  titleField: "title",
  sections: [
    {
      id: "featured",
      title: "Featured image",
      fields: [
        { type: "image", name: "cover", label: "Featured image", required: true, size: "lg", help: "Shown in the article hero and on blog cards. Landscape photos work best." },
      ],
    },
    {
      id: "details",
      title: "Article details",
      fields: [
        { type: "text", name: "title", label: "Blog title", required: true, placeholder: "e.g. Kedarkantha: A Winter Wonderland" },
        { type: "text", name: "headingAccent", label: "Highlighted part of the title", help: "Optional. The end of the title shown in golden italics in the hero, e.g. A Winter Wonderland." },
        { type: "slug", name: "slug", label: "URL slug", source: "title", prefix: "/blog/", required: true },
        { type: "textarea", name: "excerpt", label: "Short description", required: true, help: "Shown on blog cards and used as the search description." },
        { type: "select", name: "category", label: "Category", options: blogCategories.filter((c) => c !== "All Blogs"), required: true, half: true },
        { type: "text", name: "author", label: "Author", placeholder: "e.g. Tripophile Team", half: true },
        { type: "date", name: "publicationDate", label: "Publication date", half: true, help: "Set automatically when you publish, if left empty." },
        { type: "select", name: "status", label: "Status", options: ["Draft", "Published"], half: true, help: "Save Draft and Publish also set this." },
      ],
    },
    {
      id: "content",
      title: "Content",
      description: "Headings, lists, links, quotes and inline images are all supported.",
      fields: [{ type: "richtext", name: "content", label: "Article content", toolbar: "full", required: true }],
    },
    seoSection("Packing for your first Himalayan trek | Tripophile Journal"),
  ],
};

// Mirrors the regional trekking page template (data/treks/template.js), shared by every region.
// Everything is optional: empty fields fall back to facts from the region's own published treks.
/** Departures: one fixed group batch of a trek. Trek options are filled in from the saved treks. */
export const departureEditor = {
  description: "A fixed group batch of a trek. Seats left and availability are calculated from the group size and booked seats.",
  titleField: "trek",
  sections: [
    {
      id: "trip",
      title: "Trek and dates",
      description: "Only published departures of published treks are shown on the website.",
      fields: [
        { type: "select", name: "trek", label: "Trek", required: true, options: [], help: "The trek this batch belongs to." },
        { type: "date", name: "startDate", label: "Start date", required: true, half: true },
        { type: "date", name: "endDate", label: "End date", half: true, help: "Optional." },
        { type: "text", name: "note", label: "Note", placeholder: "e.g. Women only batch", help: "Optional. Shown with the date on the trek page." },
      ],
    },
    {
      id: "pricing",
      title: "Price",
      description: "The discount is taken off the price per person for this batch only.",
      fields: [
        { type: "number", name: "price", label: "Price per person (₹)", required: true, half: true },
        { type: "number", name: "discount", label: "Discount (%)", half: true, help: "Optional, from 0 to 90." },
      ],
    },
    {
      id: "seats",
      title: "Seats",
      description: "Filling Fast shows when a quarter of the seats or fewer are left. Sold Out shows when no seats are left.",
      fields: [
        { type: "number", name: "capacity", label: "Group size (seats)", required: true, half: true },
        { type: "number", name: "booked", label: "Booked seats", half: true, help: "Update this as bookings are confirmed." },
        {
          type: "switch",
          name: "cancelled",
          label: "Cancelled",
          switchLabel: "This departure is cancelled",
          help: "Cancelled departures stay visible as Cancelled and cannot be enquired about.",
        },
      ],
    },
  ],
};

export const trekRegionEditor = {
  description: "Content of a regional trekking page. Leave a field empty to use details from the region's published treks.",
  titleField: "name",
  sections: [
    {
      id: "details",
      title: "Region",
      fields: [
        {
          type: "text",
          name: "name",
          label: "Region name",
          required: true,
          suggestions: regions,
          placeholder: "e.g. Himachal Pradesh",
          help: "Use the same name as the Region field on its treks. The page is shown once the region has a published trek.",
        },
      ],
    },
    {
      id: "hero",
      title: "Hero",
      description: "The large photo banner at the top of the page.",
      fields: [
        { type: "image", name: "heroImage", label: "Hero image", size: "lg", help: "Optional. A photo of one of the region's treks is used when empty." },
        { type: "text", name: "heroHeading", label: "Heading", placeholder: "Find your trail.", half: true },
        { type: "text", name: "heroAccent", label: "Highlighted line", placeholder: "e.g. Discover the Himalayas.", help: "Shown in golden italics. Defaults to Discover and the region name.", half: true },
        { type: "textarea", name: "heroDescription", label: "Description" },
      ],
    },
    {
      id: "quick-facts",
      title: "Quick facts",
      description: "The strip below the hero. When empty, the region, number of treks and duration range are shown.",
      fields: [
        {
          type: "repeater",
          name: "quickFacts",
          label: "Quick facts",
          itemLabel: "Fact",
          addLabel: "Add fact",
          fields: [
            { name: "icon", label: "Icon", type: "select", options: Object.keys(destinationIcons), half: true },
            { name: "label", label: "Label", type: "text", placeholder: "e.g. Trekking Season", half: true },
            { name: "value", label: "Value", type: "text", placeholder: "e.g. Varies by trail" },
          ],
        },
      ],
    },
    {
      id: "categories",
      title: "Trail categories",
      description: "Filters above the trek list. Only categories used by the region's published treks are shown.",
      fields: [
        { type: "textarea", name: "explorerSubtitle", label: "Trek list introduction", rows: 2 },
        {
          type: "repeater",
          name: "categories",
          label: "Categories",
          itemLabel: "Category",
          addLabel: "Add category",
          fields: [{ name: "label", label: "Category name", type: "text", placeholder: "e.g. Winter Treks" }],
        },
      ],
    },
    {
      id: "trail-cards",
      title: "Choose your kind of trail",
      description: "Photo cards that filter the trek list. When empty, one card per category is built from the region's treks.",
      fields: [
        { type: "switch", name: "hideTrailCards", label: "Visibility", switchLabel: "Hide this section on the page" },
        { type: "textarea", name: "trailSubtitle", label: "Section introduction", rows: 2 },
        {
          type: "repeater",
          name: "trailCards",
          label: "Cards",
          itemLabel: "Card",
          addLabel: "Add card",
          fields: [
            { name: "category", label: "Category", type: "text", placeholder: "e.g. Winter Treks", half: true },
            { name: "title", label: "Title", type: "text", placeholder: "e.g. Winter Wonderland", half: true },
            { name: "text", label: "Short text", type: "textarea" },
            { name: "image", label: "Photo", type: "image" },
          ],
        },
      ],
    },
    {
      id: "faqs",
      title: "FAQs",
      description: "When empty, general trekking questions are shown.",
      fields: [{ type: "switch", name: "hideFaq", label: "Visibility", switchLabel: "Hide this section on the page" }, faqRepeater],
    },
    {
      id: "seo",
      title: "Search engines",
      fields: [
        { type: "text", name: "seoTitle", label: "Page title", placeholder: "e.g. Trekking in Himachal Pradesh | Tripophile" },
        { type: "textarea", name: "seoDescription", label: "Search description", rows: 2 },
      ],
    },
  ],
};
