// Field schemas for the full-page content editors (_components/editor/ContentEditor.jsx).
// Plain data only. Each content type in _data/contentTypes.js points at one of these schemas, and
// the same schema drives the Add and Edit pages. To add an editor, add a schema and a content type.
//
// Field types:
//   text | number | date | textarea | select (options) | slug (source) | richtext (toolbar: "basic" | "full")
//   image (single, drag and drop; size: "lg" for a large drop area) | gallery (multiple, reorderable)
//   repeater (fields: [...subfields], itemLabel, numbered?) — subfields may use text | textarea | select | date | image
// Common keys: name, label, help, placeholder, required (needed to publish), half (two per row)

import { destinationIcons } from "@/components/destinations/icons";
import { blogCategories } from "@/data/blog";

const regions = ["Uttarakhand", "Himachal Pradesh", "Kashmir", "Ladakh", "Sikkim"]; // same as the Treks list filter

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
        { type: "select", name: "region", label: "Region", options: regions, required: true, half: true },
        { type: "text", name: "location", label: "Location", placeholder: "e.g. Sankri, Uttarkashi", half: true },
        { type: "number", name: "price", label: "Price per person (₹)", required: true, half: true },
        { type: "text", name: "duration", label: "Duration", placeholder: "e.g. 6 days, 5 nights", required: true, half: true },
        { type: "select", name: "difficulty", label: "Difficulty", options: ["Easy", "Easy to moderate", "Moderate", "Moderate to difficult", "Difficult"], emptyLabel: "Not specified", half: true, help: "Optional. Leave as Not specified to hide the difficulty on the website." },
        { type: "text", name: "altitude", label: "Maximum altitude", placeholder: "e.g. 12,500 ft", half: true },
        { type: "text", name: "season", label: "Best season", placeholder: "e.g. December to April", half: true },
      ],
    },
    {
      id: "departures",
      title: "Departure dates",
      description: "Upcoming batches. Leave empty if dates are shared on request.",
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
        {
          type: "repeater",
          name: "highlights",
          label: "Trek highlights",
          itemLabel: "Highlight",
          addLabel: "Add highlight",
          fields: [{ name: "text", label: "Highlight", type: "text" }],
        },
      ],
    },
    {
      id: "itinerary",
      title: "Day by day itinerary",
      fields: [
        {
          type: "repeater",
          name: "itinerary",
          label: "Itinerary",
          itemLabel: "Day",
          numbered: true,
          addLabel: "Add day",
          fields: [
            { name: "title", label: "Title", type: "text", placeholder: "e.g. Dehradun to Sankri" },
            { name: "details", label: "Details", type: "textarea" },
            { name: "distance", label: "Distance or drive time", type: "text", half: true },
            { name: "altitude", label: "Altitude", type: "text", half: true },
          ],
        },
      ],
    },
    {
      id: "inclusions",
      title: "Inclusions and exclusions",
      fields: [
        { type: "repeater", name: "inclusions", label: "Included", itemLabel: "Inclusion", addLabel: "Add inclusion", fields: [{ name: "text", label: "Included item", type: "text" }] },
        { type: "repeater", name: "exclusions", label: "Not included", itemLabel: "Exclusion", addLabel: "Add exclusion", fields: [{ name: "text", label: "Excluded item", type: "text" }] },
      ],
    },
    { id: "faqs", title: "FAQs", fields: [faqRepeater] },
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
        { type: "number", name: "heroPrice", label: "Starting price (₹)", half: true },
        { type: "number", name: "heroOriginalPrice", label: "Original price (₹)", half: true },
      ],
    },
    {
      id: "overview",
      title: "Overview",
      fields: [
        { type: "textarea", name: "summary", label: "Short description", required: true },
        { type: "richtext", name: "introduction", label: "Detailed introduction", toolbar: "basic" },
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
  ],
};

// Mirrors the public article template (components/blog/BlogDetailPage.jsx): the hero uses the
// featured image, category, title (with optional highlighted part), date and reading time; the body
// is the rich text content.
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
  ],
};
