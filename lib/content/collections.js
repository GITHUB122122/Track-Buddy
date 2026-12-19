import "server-only";
import { blogEditor, departureEditor, destinationEditor, packageEditor, trekEditor, trekRegionEditor } from "@/app/admin/_data/editorSchemas";
import TourPackage from "@/models/TourPackage";
import { packagePath } from "@/lib/content/packageView";
import { checkDeparture } from "@/lib/content/departures";
import Departure from "@/models/Departure";
import { enquiryStatuses, reviewFields, teamFields } from "@/app/admin/_data/formSchemas";
import { cleanFields, fieldsOf, requiredErrors } from "@/lib/content/fields";
import { regionSlug } from "@/lib/content/paths";
import Blog from "@/models/Blog";
import Trek from "@/models/Trek";
import TrekRegion from "@/models/TrekRegion";
import Destination from "@/models/Destination";
import Review from "@/models/Review";
import TeamMember from "@/models/TeamMember";
import Enquiry from "@/models/Enquiry";

// One entry per admin collection: its model, the fields the admin may write, publishing rules,
// the cache tags to invalidate after a change, and its public page (used by the admin View button).

const today = () => new Date().toISOString().slice(0, 10);
const publishable = (schema) => ({
  fields: fieldsOf(schema).filter((f) => f.name !== "status"),
  statusOptions: ["Draft", "Published"],
  // Publishing needs every required editor field; drafts only need a title.
  checkPublish: (values) => requiredErrors(fieldsOf(schema), values),
});

export const collections = {
  blogs: {
    model: Blog,
    ...publishable(blogEditor),
    titleField: "title",
    tags: ["blogs"],
    publicPath: (item) => (item.slug ? `/blog/${item.slug}` : null),
    beforeSave: (values, existing) => {
      // The publication date is set on first publish when left empty.
      if (values.status === "Published" && !values.publicationDate && !existing?.publicationDate) values.publicationDate = today();
      return values;
    },
  },
  treks: {
    model: Trek,
    ...publishable(trekEditor),
    titleField: "name",
    tags: ["treks"],
    // The header Treks menu (regions and featured trek) is on every page.
    revalidateLayout: true,
    // Regions are free text (an existing one or a new one); the name must give a usable page address.
    checkPublish: (values) => {
      const errors = requiredErrors(fieldsOf(trekEditor), values);
      if (!errors.region && !regionSlug(values.region)) errors.region = "Use letters or numbers in the region name.";
      return errors;
    },
    beforeSave: (values) => {
      if (typeof values.region === "string") values.region = values.region.replace(/\s+/g, " ").trim();
      return values;
    },
    publicPath: (item) => (item.region ? `/treks/${regionSlug(item.region)}` : null),
  },
  trekRegions: {
    model: TrekRegion,
    ...publishable(trekRegionEditor),
    titleField: "name",
    // Region pages and the Treks menu (region names) read the "treks" cache tag.
    tags: ["treks"],
    revalidateLayout: true,
    validateAlways: true, // drafts need a usable name too, since it sets the page address
    checkPublish: (values) => {
      const errors = requiredErrors(fieldsOf(trekRegionEditor), values);
      if (!errors.name && !regionSlug(values.name)) errors.name = "Use letters or numbers in the region name.";
      return errors;
    },
    // The page address follows the region name, the same way trek regions do (/treks/<slug>).
    beforeSave: (values) => {
      if (typeof values.name === "string") {
        values.name = values.name.replace(/\s+/g, " ").trim();
        values.slug = regionSlug(values.name);
      }
      return values;
    },
    publicPath: (item) => (item.slug ? `/treks/${item.slug}` : null),
  },
  departures: {
    model: Departure,
    // The trek dropdown is filled in the browser; here any slug is accepted and checkAsync confirms it.
    fields: fieldsOf(departureEditor).map((f) => (f.name === "trek" ? { ...f, type: "slug" } : f)),
    statusOptions: ["Draft", "Published"],
    titleField: "trek",
    // Departures are shown with the treks (homepage, listings, trek pages, search), all on the "treks" tag.
    tags: ["treks"],
    validateAlways: true, // dates, prices and seats are checked on every save, drafts included
    checkPublish: (values) => requiredErrors(fieldsOf(departureEditor), values),
    checkAsync: async (values, existing) => {
      const merged = { ...(existing ?? {}), ...values };
      const errors = checkDeparture(merged, { existing });
      if ("trek" in values || !existing) {
        const trek = merged.trek ? await Trek.findOne({ slug: merged.trek }).select("name").lean() : null;
        if (!trek) errors.trek = "Choose a trek.";
        else values.trekName = trek.name;
      }
      return errors;
    },
    toDb: (values) => {
      if ("discount" in values && values.discount == null) values.discount = 0;
      if ("booked" in values && values.booked == null) values.booked = 0;
      return values;
    },
    publicPath: () => null,
  },
  destinations: {
    model: Destination,
    ...publishable(destinationEditor),
    titleField: "name",
    tags: ["destinations"],
    // The header Destinations menu is on every page, so destination changes refresh every page.
    revalidateLayout: true,
    publicPath: (item) => (item.slug ? `/destinations/${item.slug}` : null),
  },
  packages: {
    model: TourPackage,
    // The Destination dropdown is filled in the browser; here any slug is accepted and checkAsync confirms it.
    fields: fieldsOf(packageEditor)
      .filter((f) => f.name !== "status")
      .map((f) => (f.name === "destination" ? { ...f, type: "slug" } : f)),
    statusOptions: ["Draft", "Published"],
    titleField: "name",
    // Package pages, package lists and destination pages (their package section) read the "packages" tag.
    tags: ["packages"],
    checkPublish: (values) => requiredErrors(fieldsOf(packageEditor), values),
    checkAsync: async (values, existing) => {
      const destination = { ...(existing ?? {}), ...values }.destination;
      if (!destination || (existing && !("destination" in values))) return {};
      return (await Destination.exists({ slug: destination })) ? {} : { destination: "Choose a destination." };
    },
    publicPath: (item) => (item.slug && item.destination ? packagePath(item) : null),
  },
  reviews: {
    model: Review,
    fields: reviewFields.filter((f) => f.name !== "status"),
    statusOptions: reviewFields.find((f) => f.name === "status").options,
    defaultStatus: "Pending",
    titleField: "author",
    tags: ["reviews"],
    checkPublish: (values) => requiredErrors(reviewFields.filter((f) => f.name !== "status"), values),
    validateAlways: true,
    toDb: (values) => ("rating" in values ? { ...values, rating: values.rating ? Number(values.rating) : null } : values),
    toClient: (item) => ({ ...item, rating: item.rating ? String(item.rating) : "" }),
    publicPath: () => "/reviews",
  },
  team: {
    model: TeamMember,
    fields: teamFields.filter((f) => f.name !== "status"),
    statusOptions: teamFields.find((f) => f.name === "status").options,
    defaultStatus: "Active",
    titleField: "name",
    tags: ["team"],
    ordered: true,
    checkPublish: (values) => requiredErrors(teamFields.filter((f) => f.name !== "status"), values),
    validateAlways: true,
    publicPath: () => "/trek-leaders",
  },
  enquiries: {
    model: Enquiry,
    fields: [],
    statusOptions: enquiryStatuses,
    titleField: "name",
    tags: [],
    noCreate: true,
    // Admins can change the status and add internal notes; the submission itself is never edited.
    cleanExtra: (body, admin) => {
      if (!Array.isArray(body?.notes)) return {};
      const notes = body.notes
        .slice(0, 200)
        .filter((n) => n && typeof n.text === "string" && n.text.trim())
        .map((n) => ({
          id: String(n.id ?? Date.now()).slice(0, 40),
          text: n.text.trim().slice(0, 2000),
          at: typeof n.at === "string" && !Number.isNaN(Date.parse(n.at)) ? n.at : new Date().toISOString(),
          author: typeof n.author === "string" && n.author ? n.author.slice(0, 120) : admin.name,
        }));
      return { notes };
    },
    publicPath: () => null,
  },
};

/**
 * Cleans an admin request for a collection. Returns { values, fieldErrors }.
 * mode: "create" | "update" (update with partial=true only touches the fields sent).
 */
export function cleanRequest(config, body, { existing = null, admin, partial = false } = {}) {
  const values = cleanFields(config.fields, body, { partial });
  if (config.cleanExtra) Object.assign(values, config.cleanExtra(body, admin));

  if ("status" in (body ?? {}) || !partial) {
    const status = typeof body?.status === "string" ? body.status : null;
    if (status && config.statusOptions.includes(status)) values.status = status;
    else if (!partial) values.status = existing?.status ?? config.defaultStatus ?? "Draft";
    else if (status) return { values, fieldErrors: { status: "Choose a valid status." } };
  }

  const merged = { ...(existing ?? {}), ...values };
  let fieldErrors = {};
  const title = merged[config.titleField];
  if (config.titleField && config.fields.some((f) => f.name === config.titleField) && !String(title ?? "").trim()) {
    fieldErrors[config.titleField] = "This field is required.";
  }
  if (merged.status === "Published" || config.validateAlways) fieldErrors = { ...config.checkPublish?.(merged), ...fieldErrors };
  const final = config.beforeSave ? config.beforeSave(values, existing) : values;
  return { values: config.toDb ? config.toDb(final) : final, fieldErrors };
}
