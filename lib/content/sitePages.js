// Pages & Policies (admin): editable copy, images and SEO for the standalone pages and the header and
// footer links. Client safe. Each page's current content (data/*.js) is the default; the admin
// editor is built from that content, so every page keeps its layout and only the words, links and
// images change. Saved values are stored flat (models/SitePage.js) and merged over the defaults.

import { aboutCta, aboutGallery, aboutHero, coreValues, missionVision, ourStory, travelPhilosophy } from "@/data/about";
import { contactCta, contactHero, enquiryForm } from "@/data/contact";
import { faqPage, giftCardPage, partnerPage } from "@/data/support";
import { policies } from "@/data/policies";
import { footerLinks, navLinks } from "@/data/site";

const clone = (v) => JSON.parse(JSON.stringify(v));
const SEP = "__";
const SKIP = new Set(["id", "slug", "dynamic"]);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/* ------------------------------------------------------------------ */
/* Pages and their editable content (defaults = the current website)   */
/* ------------------------------------------------------------------ */

const policyPage = (slug) => {
  const p = policies[slug];
  return {
    label: p.title,
    path: `/${slug}`,
    group: "Policies",
    seo: { title: `${p.title} | Tripophile`, description: p.intro },
    content: () => ({
      hero: { heading: p.heading, accent: p.accent, intro: p.intro },
      publication: { approved: p.status === "approved", lastUpdated: p.lastUpdated ?? "" },
      sections: p.sections.map((s) => ({ id: s.id, title: s.title, body: (s.paragraphs ?? []).map((t) => `<p>${t}</p>`).join(""), covers: s.covers ?? [] })),
    }),
    // Back to the shape components/policies/PolicyPage.jsx renders.
    toPage: (c) => ({
      slug,
      title: p.title,
      heading: c.hero.heading,
      accent: c.hero.accent,
      intro: c.hero.intro,
      status: c.publication.approved ? "approved" : "draft",
      lastUpdated: c.publication.lastUpdated || null,
      sections: c.sections.map((s) => ({ id: s.id, title: s.title, body: s.body, covers: s.covers })),
    }),
  };
};

export const SITE_PAGES = {
  about: {
    label: "About Us",
    path: "/about",
    group: "Pages",
    seo: {
      title: "About Us | The Tripophile Story",
      description: "Discover the story, values and travel philosophy behind Tripophile and our approach to meaningful Himalayan adventures.",
    },
    content: () => clone({ aboutHero, ourStory, missionVision, coreValues, travelPhilosophy, aboutGallery, aboutCta }),
  },
  contact: {
    label: "Contact",
    path: "/contact",
    group: "Pages",
    seo: {
      title: "Contact Us | Tripophile",
      description: "Get in touch with Tripophile to discuss Himalayan treks, destination tours, group travel and your next adventure.",
    },
    note: "Phone, email, address and WhatsApp are edited under Settings.",
    content: () =>
      clone({
        contactHero,
        contactInfo: {
          eyebrow: "Get in touch",
          title: "Let's plan something",
          accent: "extraordinary.",
          text: "Whether you already know where you want to go or are simply exploring your options, our team is here to help you discover the right experience.",
        },
        enquiryForm,
        contactCta,
      }),
  },
  faq: {
    label: "FAQs",
    path: "/faq",
    group: "Pages",
    seo: {
      title: "FAQs | Tripophile",
      description: "Answers to common questions about travelling with Tripophile: booking, trip preparation, destinations, group travel and cancellations.",
    },
    // Questions are edited as one list with their category name, then grouped again in list order.
    content: () => ({
      hero: clone(faqPage.hero),
      faqs: faqPage.categories.flatMap((c) =>
        c.items.map((q) => ({ category: c.title, question: q.question, answer: q.answer, linkLabel: q.link?.label ?? "", linkHref: q.link?.href ?? "" }))
      ),
      cta: clone(faqPage.cta),
    }),
    toPage: (c) => {
      const categories = [];
      for (const row of c.faqs) {
        const title = row.category || "General";
        let group = categories.find((g) => g.title === title);
        if (!group) {
          const id = faqPage.categories.find((g) => g.title === title)?.id ?? (slugify(title) || `group-${categories.length + 1}`);
          categories.push((group = { id, title, items: [] }));
        }
        group.items.push({ question: row.question, answer: row.answer, ...(row.linkLabel && row.linkHref ? { link: { label: row.linkLabel, href: row.linkHref } } : {}) });
      }
      return { hero: c.hero, categories, cta: c.cta };
    },
  },
  "gift-cards": {
    label: "Gift Cards",
    path: "/gift-cards",
    group: "Pages",
    seo: { title: "Gift Cards | Tripophile", description: "Gift an unforgettable mountain journey with Tripophile. Contact our team to learn about gift card options." },
    content: () => clone(giftCardPage),
  },
  "partner-with-us": {
    label: "Partner With Us",
    path: "/partner-with-us",
    group: "Pages",
    seo: {
      title: "Partner With Us | Tripophile",
      description: "Partnership opportunities with Tripophile for travel agencies, hospitality providers, local travel professionals and tourism organizations.",
    },
    content: () => clone(partnerPage),
  },
  "cancellation-policy": policyPage("cancellation-policy"),
  "refund-policy": policyPage("refund-policy"),
  "terms-and-conditions": policyPage("terms-and-conditions"),
  "privacy-policy": policyPage("privacy-policy"),
  "header-footer": {
    label: "Header & Footer",
    path: null,
    group: "Site",
    note: "Phone, email, address and social profile links are edited under Settings. The Treks and Destinations menus list published content automatically. Recognitions and affiliations appear above the footer. Until an entry is visible, verified and has an uploaded logo, the visible sample logos are shown instead, labelled as samples for review; verified entries replace them automatically.",
    content: () => ({
      header: {
        treksLabel: navLinks.find((l) => l.dynamic === "treks")?.label ?? "Treks",
        destinationsLabel: navLinks.find((l) => l.dynamic === "destinations")?.label ?? "Destinations",
        links: navLinks.filter((l) => !l.dynamic).map((l) => ({ label: l.label, href: l.href })),
      },
      footer: {
        text: "Small group Himalayan treks, snow expeditions and road trips, led by people who call the mountains home.",
        firstTitle: footerLinks[0]?.title ?? "",
        firstLinks: clone(footerLinks[0]?.links ?? []),
        secondTitle: footerLinks[1]?.title ?? "",
        secondLinks: clone(footerLinks[1]?.links ?? []),
        copyright: "Tripophile Adventures. All rights reserved.",
        credit: "Crafted for the trail · Dehradun, India",
      },
      affiliations: {
        heading: "Recognitions and",
        accent: "affiliations",
        logos: DEMO_AFFILIATIONS.map((row) => ({ ...row })),
      },
    }),
    toPage: (c) => ({
      navLinks: [
        { label: c.header.treksLabel || "Treks", dynamic: "treks" },
        { label: c.header.destinationsLabel || "Destinations", dynamic: "destinations" },
        ...c.header.links.filter((l) => l.label && l.href),
      ],
      footerLinks: [
        { title: c.footer.firstTitle, links: c.footer.firstLinks.filter((l) => l.label && l.href) },
        { title: c.footer.secondTitle, links: c.footer.secondLinks.filter((l) => l.label && l.href) },
      ].filter((g) => g.title || g.links.length),
      footerText: c.footer.text,
      copyright: c.footer.copyright,
      credit: c.footer.credit,
      affiliations: { heading: c.affiliations.heading, accent: c.affiliations.accent, logos: c.affiliations.logos },
    }),
  },
};

// Recognitions and affiliations above the footer. The six rows are neutral samples for client review;
// they are shown, labelled, only while no genuine verified entry exists (siteAffiliations).
const DEMO_LOGO = /^\/images\/affiliations\/demo-\d+\.svg$/;
const DEMO_AFFILIATIONS = ["A", "B", "C", "D", "E", "F"].map((letter, i) => ({
  organisation: `Sample Organisation ${letter}`,
  image: `/images/affiliations/demo-${i + 1}.svg`,
  imageAlt: "",
  verified: false,
  visible: true,
}));

/** Logos shown on the live website: visible, verified, named, with an uploaded logo (never a sample). */
export const liveAffiliations = (logos = []) =>
  logos.filter((l) => l.visible && l.verified && l.organisation?.trim() && l.image && !DEMO_LOGO.test(l.image));

/** A neutral sample logo (public/images/affiliations/demo-N.svg) rather than an uploaded one. */
export const isSampleLogo = (logo) => DEMO_LOGO.test(logo?.image ?? "");

/**
 * Logos shown on the website (app/layout.jsx): the genuine verified entries; while there are none, the
 * visible sample logos, flagged so they are labelled as samples. Hidden entries never appear, and other
 * unverified entries stay hidden.
 */
export const siteAffiliations = (logos = []) => {
  const live = liveAffiliations(logos);
  return live.length ? live : logos.filter((l) => l.visible && isSampleLogo(l)).map((l) => ({ ...l, placeholder: true }));
};

/** Logos shown in the admin preview: every visible entry with a logo, verified or not. */
export const previewAffiliations = (logos = []) => logos.filter((l) => l.visible && l.image);

export const sitePage = (key) => (Object.hasOwn(SITE_PAGES, key) ? SITE_PAGES[key] : null);

/* ------------------------------------------------------------------ */
/* Editor fields inferred from the default content                     */
/* ------------------------------------------------------------------ */

export function slugify(text) {
  return String(text ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

const LABELS = {
  label: "Small label above the heading",
  eyebrow: "Small label above the heading",
  heading: "Heading",
  title: "Heading",
  accent: "Highlighted words",
  description: "Description",
  intro: "Introduction",
  text: "Text",
  paragraphs: "Paragraphs (one per line)",
  cta: "Button label",
  href: "Button link",
  image: "Image",
  images: "Images",
  caption: "Caption",
  submitLabel: "Submit button label",
  icon: "Icon",
  question: "Question",
  answer: "Answer",
  category: "Category",
  linkLabel: "Link label",
  linkHref: "Link address",
  body: "Approved wording",
  covers: "Outline shown until the wording is approved (one per line)",
  approved: "Approved",
  lastUpdated: "Last updated",
  interests: "Interest options (one per line)",
  destinations: "Destination options (one per line)",
  partnershipTypes: "Partnership types (one per line)",
  organisation: "Organisation name",
  logos: "Logos",
  verified: "Verified affiliation",
  visible: "Show on the website",
};
const SECTION_TITLES = {
  aboutHero: "Page header",
  contactHero: "Page header",
  hero: "Page header",
  ourStory: "Our story",
  missionVision: "Mission and vision",
  coreValues: "Values",
  travelPhilosophy: "Travel philosophy",
  aboutGallery: "Gallery",
  aboutCta: "Closing call to action",
  contactInfo: "Contact details introduction",
  enquiryForm: "Enquiry form",
  contactCta: "Closing call to action",
  cta: "Closing call to action",
  faqs: "Questions",
  intro: "Introduction",
  points: "Feature cards",
  card: "Gift card preview",
  enquiry: "Enquiry",
  opportunitiesHeading: "Opportunities heading",
  opportunities: "Opportunity cards",
  form: "Partnership form",
  publication: "Publication",
  sections: "Policy sections",
  header: "Header menu",
  footer: "Footer",
  affiliations: "Recognitions and affiliations",
  general: "Image",
};
const humanize = (key) => LABELS[key] ?? key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()).trim();

const isImage = (v) => !!v && typeof v === "object" && !Array.isArray(v) && typeof v.src === "string" && Object.keys(v).every((k) => k === "src" || k === "alt");
const isLink = (key) => key === "href" || /Href$/.test(key);
const LONG = new Set(["description", "text", "intro", "answer", "caption"]);

/**
 * Spec entries: { name, path, kind, field } where kind tells how a value converts between the page
 * content and the editor (text, lines, image, imageString, gallery, repeater, number, switch, richtext).
 */
function specFor(obj, path, items = null) {
  const out = [];
  for (const [key, value] of Object.entries(obj)) {
    if (SKIP.has(key)) continue;
    const name = [...path, key].join(SEP);
    const base = { name, label: humanize(key) };
    if (key.endsWith("Alt") && typeof obj[key.slice(0, -3)] === "string" && key.slice(0, -3) === "image") continue; // edited with its image
    if (key === "image" && typeof value === "string") {
      out.push({ path: [...path, key], kind: "imageString", altKey: "imageAlt", field: { ...base, type: "image", size: "lg" } });
    } else if (isImage(value)) {
      out.push({ path: [...path, key], kind: "image", field: { ...base, type: "image", size: "lg" } });
    } else if (key === "body") {
      out.push({ path: [...path, key], kind: "text", field: { ...base, type: "richtext", toolbar: "basic", help: "Shown on the page once the policy is marked approved." } });
    } else if (key === "icon") {
      const options = [...new Set((items ?? [obj]).map((i) => i.icon).filter(Boolean))];
      out.push({ path: [...path, key], kind: "text", field: { ...base, type: "select", options, half: true } });
    } else if (typeof value === "boolean") {
      out.push({ path: [...path, key], kind: "switch", field: { ...base, type: "switch", switchLabel: key === "approved" ? "The wording is approved and the page may appear in search results" : humanize(key) } });
    } else if (typeof value === "number") {
      out.push({ path: [...path, key], kind: "number", field: { ...base, type: "number", half: true } });
    } else if (typeof value === "string" || value === null) {
      const long = LONG.has(key) || (typeof value === "string" && value.length > 90);
      const field = { ...base, type: long ? "textarea" : "text", ...(long ? { rows: 3 } : { half: true }) };
      if (isLink(key)) Object.assign(field, { link: true, help: "A page (/contact), a section (#plans), an https:// address, or empty for no link." });
      if (!items && ["heading", "title"].includes(key) && path.length <= 1) field.required = true;
      out.push({ path: [...path, key], kind: "text", nullable: value === null, field });
    } else if (Array.isArray(value)) {
      if (value.every((v) => typeof v === "string")) {
        out.push({ path: [...path, key], kind: "lines", field: { ...base, type: "textarea", rows: Math.min(8, Math.max(3, value.length + 1)) } });
      } else if (value.length && value.every(isImage)) {
        out.push({ path: [...path, key], kind: "gallery", count: value.length, field: { ...base, type: "gallery", help: `The layout shows ${value.length} images; missing ones keep the current photos.` } });
      } else if (value.every((v) => v && typeof v === "object")) {
        const sample = Object.assign({}, ...value);
        const sub = specFor(sample, [], value);
        out.push({
          path: [...path, key],
          kind: "repeater",
          sub,
          hasId: value.some((v) => "id" in v),
          field: { ...base, type: "repeater", label: humanize(key), itemLabel: "Item", addLabel: "Add item", fields: sub.map((s) => ({ ...s.field, name: s.path.join(SEP) })) },
        });
      }
    } else if (value && typeof value === "object") {
      // A small group such as a button { label, href }: its fields are listed with a prefix.
      for (const s of specFor(value, [...path, key])) out.push({ ...s, field: { ...s.field, label: `${humanize(key)}: ${s.field.label}` } });
    }
  }
  return out;
}

const getAt = (obj, path) => path.reduce((o, k) => (o == null ? undefined : o[k]), obj);
function setAt(obj, path, value) {
  let o = obj;
  for (const k of path.slice(0, -1)) o = o[k] ??= {};
  o[path.at(-1)] = value;
}

const SEO_SECTION = {
  id: "seo",
  title: "Search and sharing",
  description: "How the page appears in search results and when shared. Empty fields use the page heading and introduction.",
  fields: [
    { type: "text", name: "seoTitle", label: "Meta title", help: "About 50 to 60 characters." },
    { type: "textarea", name: "seoDescription", label: "Meta description", rows: 2, help: "About 150 characters." },
    { type: "image", name: "seoImage", label: "Social sharing image", help: "Shown when the page is shared. Landscape, about 1200 × 630." },
  ],
};

/** Spec per editor section (top level keys of the content). */
function sectionsOf(key) {
  const content = SITE_PAGES[key].content();
  const loose = Object.fromEntries(Object.entries(content).filter(([, v]) => v === null || typeof v !== "object" || Array.isArray(v) && v.every((x) => typeof x === "string")));
  const sections = Object.entries(content)
    .filter(([k]) => !(k in loose))
    .map(([k, v]) => ({ id: k, spec: Array.isArray(v) ? specFor({ [k]: v }, []) : specFor(v, [k]) }));
  if (Object.keys(loose).length) sections.push({ id: "general", spec: specFor(loose, []) });
  return { content, sections };
}

/** The admin editor schema for a page. */
export function sitePageEditor(key) {
  const page = SITE_PAGES[key];
  const { sections } = sectionsOf(key);
  return {
    description: [page.path ? `Content of ${page.path}.` : "", page.note ?? ""].filter(Boolean).join(" "),
    titleField: null,
    sections: [
      ...sections.map((s) => ({ id: s.id, title: SECTION_TITLES[s.id] ?? humanize(s.id), fields: s.spec.map((x) => x.field) })),
      ...(page.path ? [SEO_SECTION] : []),
    ],
  };
}

const toImage = (src, alt, name) => (src ? { id: `default-${name}`, url: src, name: "", alt: alt ?? "" } : null);

function toEditorValue(s, content, parentForAlt) {
  const v = getAt(content, s.path);
  const name = s.path.join(SEP);
  switch (s.kind) {
    case "lines":
      return (v ?? []).join("\n");
    case "image":
      return toImage(v?.src, v?.alt, name);
    case "imageString":
      return toImage(v, getAt(parentForAlt ?? content, [...s.path.slice(0, -1), s.altKey]), name);
    case "gallery":
      return (v ?? []).map((img, i) => toImage(img.src, img.alt, `${name}-${i}`));
    case "repeater":
      return (v ?? []).map((item, i) => ({ _id: item.id ?? `row-${i + 1}`, ...Object.fromEntries(s.sub.map((x) => [x.path.join(SEP), toEditorValue(x, item, item)])) }));
    case "switch":
      return v === true;
    case "number":
      return typeof v === "number" ? v : null;
    default:
      return v ?? "";
  }
}

/** Flat editor values for page content (the defaults when nothing is saved). */
function toValues(key, content) {
  const values = {};
  for (const s of sectionsOf(key).sections.flatMap((x) => x.spec)) values[s.path.join(SEP)] = toEditorValue(s, content);
  return values;
}

function fromEditorValue(s, value, fallback) {
  switch (s.kind) {
    case "lines":
      return typeof value === "string" ? value.split("\n").map((l) => l.trim()).filter(Boolean) : fallback;
    case "image":
      return value?.url ? { src: value.url, alt: value.alt ?? "" } : fallback;
    case "gallery": {
      const list = Array.isArray(value) ? value.filter((i) => i?.url).map((i) => ({ src: i.url, alt: i.alt ?? "" })) : [];
      return [...list, ...(fallback ?? []).slice(list.length)].slice(0, Math.max(s.count, list.length));
    }
    case "repeater": {
      const rows = Array.isArray(value) ? value : [];
      const used = new Set();
      return rows.map((row, i) => {
        const item = {};
        for (const x of s.sub) {
          if (x.kind === "imageString") {
            item.image = row[x.path.join(SEP)]?.url ?? getAt(fallback, [i, "image"]) ?? "";
            item[x.altKey] = row[x.path.join(SEP)]?.alt ?? "";
          } else setAt(item, x.path, fromEditorValue(x, row[x.path.join(SEP)], getAt(fallback, [i, ...x.path])));
        }
        if (s.hasId) {
          // Existing rows keep their id (page anchors such as #refund-requests); new rows get one from the title.
          const kept = typeof row._id === "string" && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(row._id) && !/^row-\d+$/.test(row._id) && !UUID.test(row._id);
          let id = (kept ? row._id : slugify(item.title ?? item.label ?? "")) || `item-${i + 1}`;
          while (used.has(id)) id = `${id}-${i + 1}`;
          used.add(id);
          item.id = id;
        }
        return item;
      });
    }
    case "switch":
      return value === true;
    case "number":
      return typeof value === "number" ? value : fallback;
    default:
      if (typeof value !== "string") return fallback;
      return value === "" && s.nullable ? null : value;
  }
}

/** Saved values over the defaults (fields missing from older saves keep the current content). */
export function mergeSitePage(key, stored) {
  const page = SITE_PAGES[key];
  const content = page.content();
  const values = { ...toValues(key, content), seoTitle: "", seoDescription: "", seoImage: null };
  if (stored && typeof stored === "object") for (const k of Object.keys(values)) if (k in stored && stored[k] !== undefined) values[k] = stored[k];
  return values;
}

/** The page content in the shape its components render, plus its SEO values. */
export function sitePageContent(key, stored) {
  const page = SITE_PAGES[key];
  const defaults = page.content();
  const values = mergeSitePage(key, stored);
  const content = clone(defaults);
  for (const s of sectionsOf(key).sections.flatMap((x) => x.spec)) {
    const value = values[s.path.join(SEP)];
    if (s.kind === "imageString") {
      setAt(content, s.path, value?.url ?? getAt(defaults, s.path));
      setAt(content, [...s.path.slice(0, -1), s.altKey], value?.url ? value.alt ?? "" : getAt(defaults, [...s.path.slice(0, -1), s.altKey]));
    } else setAt(content, s.path, fromEditorValue(s, value, getAt(defaults, s.path)));
  }
  return {
    content: page.toPage ? page.toPage(content) : content,
    seo: { title: values.seoTitle || page.seo?.title || "", description: values.seoDescription || page.seo?.description || "", image: values.seoImage?.url || null },
  };
}

const LINK = /^(\/(?!\/)[^\s"'<>]*|#[A-Za-z][\w-]*|https:\/\/[^\s"'<>]+|mailto:[^\s"'<>]+|tel:\+?[\d\s()-]+)$/;
export const isSafeLink = (v) => LINK.test(v);

/** Server rules on top of the generic cleaning: every link field must be a safe address. */
export function checkSitePage(key, values, fieldErrors = {}) {
  const message = "Use a page address (/contact), a section (#plans), an https:// link, mailto: or tel:.";
  for (const s of sectionsOf(key).sections.flatMap((x) => x.spec)) {
    const name = s.path.join(SEP);
    if (s.field.link && values[name] && !LINK.test(values[name])) fieldErrors[name] = message;
    if (s.kind === "repeater") {
      const links = s.sub.filter((x) => x.field.link).map((x) => x.path.join(SEP));
      if ((values[name] ?? []).some((row) => links.some((l) => row[l] && !LINK.test(row[l])))) fieldErrors[name] = `One of the links is not valid. ${message}`;
    }
  }
  return { values, fieldErrors };
}
