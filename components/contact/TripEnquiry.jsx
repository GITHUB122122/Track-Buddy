import ContactForm from "@/components/contact/ContactForm";
import { enquiryForm as defaultEnquiryForm } from "@/data/contact";
import { formatINR } from "@/utils/formatters";

const filled = (text) => typeof text === "string" && text.trim() !== "";

const COPY = {
  package: {
    heading: "Enquire about this package",
    intro: "Share your travel dates and group size. We will confirm availability, hotels and the final price, and adjust the plan to suit you.",
  },
  trek: {
    heading: "Enquire about this trek",
    intro: "Share your preferred dates and group size. We will confirm availability and the final price, and help you prepare for the trail.",
  },
  destination: {
    heading: "Enquire about this trip",
    intro: "Share your travel dates and group size. We will suggest a plan, confirm availability and the final price, and adjust it to suit you.",
  },
};

/**
 * Direct enquiry section of the destination, trek and package detail pages: a summary card (name,
 * duration, price) beside the enquiry form, with the page's trip preselected. Enquiries go to
 * /api/enquiries like the Contact page (stored in MongoDB, listed in the admin inbox, emailed).
 * kind: "package" | "trek" | "destination"; id: the slug the API checks is still published.
 * enquiryForm: the Contact page form content (admin Pages & Policies), the built-in one by default.
 */
export default function TripEnquiry({ kind, id, name, duration = "", price = null, priceIndicative = false, note = "", enquiryForm = defaultEnquiryForm }) {
  const copy = COPY[kind] ?? COPY.destination;
  const amount = Number(price) > 0 ? Number(price) : null;
  const priceLabel = priceIndicative ? "Indicative price from" : "Starting from";
  const headingId = `${kind}-enquiry-heading`;
  const trip = id ? { kind, id, label: name, duration: filled(duration) ? duration.trim() : "", price: amount, priceIndicative: !!priceIndicative } : null;

  return (
    <section aria-labelledby={headingId} className="py-10 lg:py-12">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-10">
        <div className="self-start rounded-[24px] bg-[#0F2A24] p-7 text-white sm:p-9 lg:sticky lg:top-28">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#F2B441] uppercase">Plan this trip</p>
          <h2 id={headingId} className="font-display mt-3 text-3xl leading-[1.1] font-bold tracking-tight text-balance sm:text-4xl">
            {name}
          </h2>
          {filled(duration) && <p className="mt-3 text-[15px] text-white/75">{duration}</p>}
          <p className="mt-6 text-sm text-white/70">{amount ? priceLabel : "Pricing"}</p>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <span className="text-3xl font-bold text-[#F2B441]">{formatINR(amount)}</span>
            {amount && <span className="text-sm text-white/70">per person</span>}
          </p>
          <p className="mt-6 text-[15px] leading-relaxed text-white/75">{copy.intro}</p>
          {note && <p className="mt-5 w-fit rounded-full bg-[#F2B441]/15 px-4 py-1.5 text-xs font-semibold text-[#F2B441]">{note}</p>}
        </div>
        <ContactForm
          content={{ ...enquiryForm, heading: copy.heading, text: "Tell us your travel dates and group size and our team will get back to you." }}
          trip={trip}
        />
      </div>
    </section>
  );
}
