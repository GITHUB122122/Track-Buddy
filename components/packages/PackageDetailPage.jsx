import Link from "next/link";
import { ArrowLeft, ArrowRight, BedDouble, CarFront, UtensilsCrossed } from "lucide-react";
import Button from "@/components/ui/Button";
import PageHero from "@/components/content/PageHero";
import DestinationQuickFacts from "@/components/destinations/DestinationQuickFacts";
import DestinationFAQ from "@/components/destinations/DestinationFAQ";
import { GallerySection, OverviewSection } from "@/components/destinations/DestinationExtras";
import ItineraryAccordion from "@/components/content/ItineraryAccordion";
import { HighlightsSection, InclusionsSection, PROVISIONAL_NOTE } from "@/components/content/PackageSections";
import ContactForm from "@/components/contact/ContactForm";
import { enquiryForm as defaultEnquiryForm } from "@/data/contact";
import PackageListing from "@/components/packages/PackageListing";
import { formatINR } from "@/utils/formatters";
import { packageListPath } from "@/lib/content/packageView";

const filled = (text) => typeof text === "string" && text.trim() !== "";
const filledItems = (items = [], key) => (items ?? []).filter((item) => filled(item?.[key]));

const ESSENTIALS = [
  { key: "accommodation", label: "Accommodation", Icon: BedDouble },
  { key: "meals", label: "Meals", Icon: UtensilsCrossed },
  { key: "transport", label: "Transport", Icon: CarFront },
];

/**
 * Tour package page (/destinations/<destination>/packages/<slug>), built from the admin Packages
 * editor fields with the shared destination and trek sections. Used by the website and the admin
 * preview (unsaved values), so both render identically.
 * destination: { name, slug } of the package's destination; others: cards of its other packages;
 * enquiryForm: the Contact page form content (admin Pages & Policies), the built-in one by default.
 */
export default function PackageDetailPage({ data, destination = null, others = [], emptyNote = null, enquiryForm = defaultEnquiryForm }) {
  const name = filled(data.name) ? data.name.trim() : "Untitled package";
  const price = Number(data.price) > 0 ? Number(data.price) : null;
  const destinationName = destination?.name ?? "";
  const words = name.split(/\s+/);
  const highlights = filledItems(data.highlights, "text");
  const itinerary = (data.itinerary ?? []).filter((d) => filled(d.title) || filled(d.details));
  const inclusions = filledItems(data.inclusions, "text");
  const exclusions = filledItems(data.exclusions, "text");
  const faqs = filledItems(data.faqs, "question");
  const essentials = ESSENTIALS.filter((e) => filled(data[e.key]));
  const facts = [
    { icon: "CalendarDays", label: "Duration", value: data.duration },
    { icon: "MapPin", label: "Stays", value: data.route },
    { icon: "MapPinned", label: "Destination", value: destinationName },
  ].filter((f) => filled(f.value));
  const note = data.provisional ? PROVISIONAL_NOTE : "";
  const priceLabel = data.priceIndicative ? "Indicative price from" : "Starting from";
  const hasContent = facts.length || highlights.length || itinerary.length || essentials.length || filled(data.summary);

  return (
    <>
      <PageHero image={data.cover} eyebrow={destinationName ? `${destinationName} tour package` : "Tour package"} title={name} accent={words.length > 1 ? words.at(-1) : ""} description={data.summary}>
        {price ? (
          <p className="mt-6 flex flex-wrap items-baseline gap-x-3 text-white">
            <span className="text-sm font-medium text-white/80">{priceLabel}</span>
            <span className="text-[28px] leading-none font-bold text-[#F2B441] sm:text-[34px]">{formatINR(price)}</span>
            <span className="text-sm text-white/70">per person</span>
          </p>
        ) : (
          <p className="mt-6 text-xl font-bold text-[#F2B441] sm:text-2xl">{formatINR(null)}</p>
        )}
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href="#enquiry" size="md">
            Enquire Now
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
          {destination?.slug && (
            <Link href={packageListPath(destination.slug)} className="inline-flex items-center gap-2 text-sm font-semibold text-white/85 underline-offset-4 hover:text-white hover:underline">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              All {destinationName} packages
            </Link>
          )}
        </div>
      </PageHero>

      <DestinationQuickFacts content={{ id: "package-facts", label: `${name} at a glance`, items: facts }} />

      {essentials.length > 0 && (
        <section aria-label="Stay, meals and transport" className="pt-8 lg:pt-10">
          <ul className={`mx-auto grid max-w-7xl gap-4 px-5 sm:px-8 ${essentials.length === 3 ? "md:grid-cols-3" : essentials.length === 2 ? "md:grid-cols-2" : ""}`}>
            {essentials.map(({ key, label, Icon }) => (
              <li key={key} className="flex gap-4 rounded-2xl border border-[#0F2A24]/10 bg-white p-5 shadow-[0_12px_30px_-26px_rgba(15,42,36,0.45)]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#F2B441]/15 text-[#2F7A55]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-[#0F2A24]">{label}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed whitespace-pre-line text-[#0F2A24]/70">{data[key]}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <OverviewSection content={{ id: "package-overview", title: { lead: "About this ", highlight: "package", tail: "" }, summary: "", introduction: data.introduction }} />

      <GallerySection content={{ id: "package-gallery", images: data.gallery ?? [], exclude: [data.cover?.url], name, title: { lead: "Trip in ", highlight: "pictures", tail: "" } }} />

      <HighlightsSection content={{ id: "package-highlights", title: { lead: "Package ", highlight: "highlights", tail: "" }, items: highlights }} />

      <ItineraryAccordion content={{ id: "package-itinerary", title: { lead: "Day by day ", highlight: "itinerary", tail: "" }, note, days: itinerary, duration: data.duration, gallery: data.gallery, cover: data.cover }} />

      <InclusionsSection content={{ id: "package-inclusions", title: { lead: "What's ", highlight: "included", tail: "" }, note, inclusions, exclusions }} />

      <section aria-labelledby="package-enquiry-heading" className="py-10 lg:py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-10">
          <div className="self-start rounded-[24px] bg-[#0F2A24] p-7 text-white sm:p-9 lg:sticky lg:top-28">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#F2B441] uppercase">Plan this trip</p>
            <h2 id="package-enquiry-heading" className="font-display mt-3 text-3xl leading-[1.1] font-bold tracking-tight text-balance sm:text-4xl">
              {name}
            </h2>
            {filled(data.duration) && <p className="mt-3 text-[15px] text-white/75">{data.duration}</p>}
            <p className="mt-6 text-sm text-white/70">{price ? priceLabel : "Pricing"}</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
              <span className="text-3xl font-bold text-[#F2B441]">{formatINR(price)}</span>
              {price && <span className="text-sm text-white/70">per person</span>}
            </p>
            <p className="mt-6 text-[15px] leading-relaxed text-white/75">
              Share your travel dates and group size. We will confirm availability, hotels and the final price, and adjust the plan to suit you.
            </p>
            {note && <p className="mt-5 w-fit rounded-full bg-[#F2B441]/15 px-4 py-1.5 text-xs font-semibold text-[#F2B441]">{note}</p>}
          </div>
          <ContactForm
            content={{ ...enquiryForm, heading: "Enquire about this package", text: "Tell us your travel dates and group size and our team will get back to you." }}
            tourPackage={data.slug ? { id: data.slug, label: name, price, priceIndicative: !!data.priceIndicative } : null}
          />
        </div>
      </section>

      {faqs.length > 0 && (
        <DestinationFAQ
          content={{
            id: "package-faq",
            title: { lead: "Frequently asked ", highlight: "questions", tail: "" },
            items: faqs,
            defaultOpen: 0,
            variant: "split",
            image: data.cover?.url ? data.cover : (data.gallery ?? []).find((g) => g?.url),
          }}
        />
      )}

      {!hasContent && emptyNote}

      <PackageListing
        content={{
          id: "more-packages",
          title: { lead: `More ${destinationName} `, highlight: "packages", tail: "" },
          packages: others,
          moreHref: destination?.slug ? packageListPath(destination.slug) : null,
        }}
      />
    </>
  );
}
