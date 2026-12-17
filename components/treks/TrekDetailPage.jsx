import { ArrowRight, CalendarDays, Check, X } from "lucide-react";
import Button from "@/components/ui/Button";
import DestinationHeading from "@/components/destinations/DestinationHeading";
import DestinationQuickFacts from "@/components/destinations/DestinationQuickFacts";
import DestinationFAQ from "@/components/destinations/DestinationFAQ";
import ContactCTA from "@/components/contact/ContactCTA";
import { formatINR } from "@/utils/formatters";
import PageHero from "@/components/content/PageHero";
import { GallerySection, OverviewSection } from "@/components/destinations/DestinationExtras";
import { upcomingDepartures } from "@/lib/content/departures";

const filled = (text) => typeof text === "string" && text.trim() !== "";
const filledItems = (items = [], key) => (items ?? []).filter((item) => filled(item?.[key]));

const AVAILABILITY_STYLES = {
  Available: "bg-[#2F7A55]/10 text-[#2F7A55]",
  "Filling Fast": "bg-[#F2B441] text-[#0F2A24]",
  "Sold Out": "bg-[#0F2A24] text-white",
  Cancelled: "bg-[#B42318]/10 text-[#B42318]",
};

const formatDeparture = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/**
 * Trek detail page (/treks/<region>/<slug>), built from the trek editor fields. Used by the website
 * and by the admin preview (with unsaved values), so both render identically.
 */
export default function TrekDetailPage({ data, emptyNote = null }) {
  const name = filled(data.name) ? data.name.trim() : "Untitled trek";
  const price = Number(data.price);
  const facts = [
    { icon: "CalendarDays", label: "Duration", value: data.duration },
    { icon: "Mountain", label: "Difficulty", value: data.difficulty },
    { icon: "MapPin", label: "Maximum altitude", value: data.altitude },
    { icon: "Leaf", label: "Best season", value: data.season },
  ].filter((f) => filled(f.value));
  const highlights = filledItems(data.highlights, "text");
  const itinerary = (data.itinerary ?? []).filter((d) => filled(d.title) || filled(d.details));
  const inclusions = filledItems(data.inclusions, "text");
  const exclusions = filledItems(data.exclusions, "text");
  // Managed departures (admin Departures) replace the simple date list when the trek has any.
  const schedule = upcomingDepartures(data.schedule ?? []);
  const departures = schedule.length ? [] : (data.departures ?? []).filter((d) => filled(d.date));
  const faqs = filledItems(data.faqs, "question");
  const words = name.split(/\s+/);
  const hasContent = facts.length || highlights.length || itinerary.length || (data.gallery ?? []).length || filled(data.summary);

  return (
    <>
      <PageHero
        image={data.cover}
        eyebrow={[data.location, data.region].filter(filled).join(", ")}
        title={name}
        accent={words.length > 1 ? words.at(-1) : ""}
        description={data.summary}
      >
        {price > 0 ? (
          <p className="mt-6 flex flex-wrap items-baseline gap-x-3 text-white">
            <span className="text-sm font-medium text-white/80">Starting from</span>
            <span className="text-[28px] leading-none font-bold text-[#F2B441] sm:text-[34px]">{formatINR(price)}</span>
            <span className="text-sm text-white/70">per person</span>
          </p>
        ) : (
          <p className="mt-6 text-xl font-bold text-[#F2B441] sm:text-2xl">{formatINR(null)}</p>
        )}
        <Button href={departures.length || schedule.length ? "#departures" : "/contact"} size="md" className="mt-7">
          Enquire Now
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Button>
      </PageHero>

      <DestinationQuickFacts content={{ id: "trek-facts", label: `${name} at a glance`, items: facts }} />

      <OverviewSection content={{ id: "trek-overview", title: { lead: "About the ", highlight: "trek", tail: "" }, summary: "", introduction: data.introduction }} />

      {highlights.length > 0 && (
        <section aria-labelledby="highlights-heading" className="py-12 lg:py-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <DestinationHeading id="highlights-heading" title={{ lead: "Trek ", highlight: "highlights", tail: "" }} />
            <ul className="mx-auto mt-8 grid max-w-5xl gap-3 sm:grid-cols-2">
              {highlights.map((h) => (
                <li key={h._id} className="flex gap-3 rounded-2xl border border-[#0F2A24]/8 bg-white p-4 shadow-[0_12px_30px_-24px_rgba(15,42,36,0.45)]">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#F2B441]/25 text-[#0F2A24]">
                    <Check aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="text-[15px] leading-relaxed text-[#0F2A24]/80">{h.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <GallerySection content={{ id: "trek-gallery", images: data.gallery ?? [], name, title: { lead: "Moments from the ", highlight: "trail", tail: "" } }} />

      {itinerary.length > 0 && (
        <section aria-labelledby="itinerary-heading" className="bg-[#0F2A24] py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <DestinationHeading id="itinerary-heading" title={{ lead: "Day by day ", highlight: "itinerary", tail: "" }} dark />
            <ol className="mx-auto mt-10 max-w-3xl space-y-0">
              {itinerary.map((day, i) => (
                <li key={day._id} className="relative flex gap-5 pb-8 last:pb-0">
                  {i < itinerary.length - 1 && <span aria-hidden="true" className="absolute top-12 bottom-0 left-6 w-px bg-white/15" />}
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#F2B441]/60 text-sm font-bold text-[#F2B441]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 pt-1">
                    <p className="text-xs font-semibold tracking-wide text-[#F2B441] uppercase">Day {i + 1}</p>
                    <h3 className="mt-1 text-xl font-bold text-white">{day.title || `Day ${i + 1}`}</h3>
                    {(filled(day.distance) || filled(day.altitude)) && (
                      <p className="mt-1 text-sm text-white/55">{[day.distance, day.altitude].filter(filled).join(" · ")}</p>
                    )}
                    {filled(day.details) && <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-line text-white/75">{day.details}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {(inclusions.length > 0 || exclusions.length > 0) && (
        <section aria-labelledby="inclusions-heading" className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <DestinationHeading id="inclusions-heading" title={{ lead: "What's ", highlight: "included", tail: "" }} />
            <div className="mx-auto mt-8 grid max-w-5xl gap-4 md:grid-cols-2">
              {[
                { title: "Included", items: inclusions, Icon: Check, tone: "bg-[#2F7A55]/12 text-[#2F7A55]" },
                { title: "Not included", items: exclusions, Icon: X, tone: "bg-[#B42318]/10 text-[#B42318]" },
              ]
                .filter((group) => group.items.length > 0)
                .map(({ title, items, Icon, tone }) => (
                  <div key={title} className="rounded-2xl border border-[#0F2A24]/8 bg-white p-6 shadow-[0_12px_30px_-24px_rgba(15,42,36,0.45)]">
                    <h3 className="text-lg font-bold text-[#0F2A24]">{title}</h3>
                    <ul className="mt-4 space-y-3">
                      {items.map((item) => (
                        <li key={item._id} className="flex gap-3 text-[15px] leading-relaxed text-[#0F2A24]/75">
                          <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${tone}`}>
                            <Icon aria-hidden="true" className="h-3 w-3" />
                          </span>
                          {item.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </div>
        </section>
      )}

      {schedule.length > 0 && (
        <section id="departures" aria-labelledby="departures-heading" className="pt-4 pb-12 lg:pb-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <DestinationHeading id="departures-heading" title={{ lead: "Upcoming ", highlight: "departures", tail: "" }} />
            <ul className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {schedule.map((d) => (
                <li key={d.id} className="flex flex-col rounded-2xl border border-[#0F2A24]/10 bg-white p-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex items-center gap-3">
                      <CalendarDays aria-hidden="true" className="h-5 w-5 shrink-0 text-[#2F7A55]" />
                      <span>
                        <span className="block text-sm font-semibold text-[#0F2A24]">{formatDeparture(d.startDate)}</span>
                        {d.endDate && <span className="block text-xs text-[#0F2A24]/55">Until {formatDeparture(d.endDate)}</span>}
                      </span>
                    </span>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${AVAILABILITY_STYLES[d.availability]}`}>{d.availability}</span>
                  </div>
                  {filled(d.note) && <p className="mt-3 text-xs text-[#0F2A24]/60">{d.note}</p>}
                  <p className="mt-3 text-sm text-[#0F2A24]/70">
                    {d.availability === "Cancelled" ? "This departure is cancelled." : d.seatsLeft > 0 ? `${d.seatsLeft} of ${d.capacity} seats left` : "No seats left"}
                  </p>
                  <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                    <p>
                      {d.discount > 0 && <s className="block text-xs text-[#0F2A24]/45">{formatINR(d.price)}</s>}
                      <span className="text-lg font-bold text-[#0F2A24]">{formatINR(d.finalPrice)}</span>
                      <span className="ml-1 text-xs text-[#0F2A24]/55">per person</span>
                    </p>
                    {d.bookable && (
                      <Button href={`/contact?departure=${d.id}#enquiry`} size="sm">
                        Enquire
                      </Button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {departures.length > 0 && (
        <section id="departures" aria-labelledby="departures-heading" className="pt-4 pb-12 lg:pb-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <DestinationHeading id="departures-heading" title={{ lead: "Upcoming ", highlight: "departures", tail: "" }} />
            <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3">
              {departures.map((d) => (
                <li key={d._id} className="flex items-center gap-3 rounded-2xl border border-[#0F2A24]/10 bg-white px-4 py-3">
                  <CalendarDays aria-hidden="true" className="h-5 w-5 text-[#2F7A55]" />
                  <span>
                    <span className="block text-sm font-semibold text-[#0F2A24]">{formatDeparture(d.date)}</span>
                    {filled(d.note) && <span className="block text-xs text-[#0F2A24]/55">{d.note}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <DestinationFAQ
          content={{ id: "trek-faq", title: { lead: "Frequently asked ", highlight: "questions", tail: "" }, items: faqs, defaultOpen: 0 }}
        />
      )}

      {!hasContent && emptyNote}

      <ContactCTA
        content={{
          heading: "Ready to plan your",
          accent: "trek?",
          description: "Send us your dates and group size and we will help you plan the trek.",
          cta: "Contact Us",
          href: "/contact",
        }}
      />
    </>
  );
}
