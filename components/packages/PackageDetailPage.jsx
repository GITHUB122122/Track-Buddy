import Link from "next/link";
import { ArrowLeft, ArrowRight, BedDouble, CarFront, UtensilsCrossed } from "lucide-react";
import Button from "@/components/ui/Button";
import PageHero from "@/components/content/PageHero";
import DestinationQuickFacts from "@/components/destinations/DestinationQuickFacts";
import DestinationFAQ from "@/components/destinations/DestinationFAQ";
import { GallerySection, OverviewSection } from "@/components/destinations/DestinationExtras";
import ItineraryAccordion from "@/components/content/ItineraryAccordion";
import { HighlightsSection, InclusionsSection, PROVISIONAL_NOTE } from "@/components/content/PackageSections";
import TripEnquiry from "@/components/contact/TripEnquiry";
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

      <TripEnquiry kind="package" id={data.slug} name={name} duration={data.duration} price={price} priceIndicative={!!data.priceIndicative} note={note} enquiryForm={enquiryForm} />

      <GallerySection content={{ id: "package-gallery", images: data.gallery ?? [], exclude: [data.cover?.url], name, title: { lead: "Trip in ", highlight: "pictures", tail: "" } }} />

      <HighlightsSection content={{ id: "package-highlights", title: { lead: "Package ", highlight: "highlights", tail: "" }, items: highlights }} />

      <ItineraryAccordion content={{ id: "package-itinerary", title: { lead: "Day by day ", highlight: "itinerary", tail: "" }, note, days: itinerary, duration: data.duration, gallery: data.gallery, cover: data.cover }} />

      <InclusionsSection content={{ id: "package-inclusions", title: { lead: "What's ", highlight: "included", tail: "" }, note, inclusions, exclusions }} />

      {faqs.length > 0 && (
        <DestinationFAQ
          content={{
            id: "package-faq",
            title: { lead: "Frequently asked ", highlight: "questions", tail: "" },
            items: faqs,
            defaultOpen: 0,
            variant: "split",
            ctaHref: "#enquiry",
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
