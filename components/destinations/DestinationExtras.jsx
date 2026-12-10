import DestinationHeading from "@/components/destinations/DestinationHeading";
import SafeImage from "@/components/destinations/SafeImage";
import RichTextRenderer from "@/components/content/RichTextRenderer";
import { sanitizeRichText } from "@/lib/content/richText";

// Destination and trek sections written in the admin editor: overview (short description plus rich
// text), photo gallery and free text sections. Registered in sectionRegistry.jsx and shared by the
// public pages and the admin preview.

const filled = (text) => typeof text === "string" && text.trim() !== "";

/** Overview: centred heading, short description and the rich text introduction. */
export function OverviewSection({ content }) {
  const { id = "overview", title, summary, introduction } = content;
  if (!filled(summary) && !sanitizeRichText(introduction)) return null;
  return (
    <section aria-labelledby={`${id}-heading`} className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id={`${id}-heading`} title={title} subtitle={summary} />
        <RichTextRenderer html={introduction} className="mx-auto mt-8 max-w-3xl" />
      </div>
    </section>
  );
}

/** Photo gallery: a large lead image with smaller tiles. */
export function GallerySection({ content }) {
  const { id = "gallery", images = [], name, title } = content;
  if (images.length === 0) return null;
  return (
    <section aria-labelledby={`${id}-heading`} className="py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id={`${id}-heading`} title={title} />
        <ul className="mt-8 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 lg:grid-cols-4">
          {images.map((image, i) => (
            <li key={image.id ?? image.url} className={`relative overflow-hidden rounded-2xl bg-[#0F2A24]/10 ${i === 0 && images.length > 2 ? "col-span-2 row-span-2" : ""}`}>
              <SafeImage
                src={image.url}
                alt={image.alt || `${name} photo ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 ease-out hover:scale-105"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Additional text sections (heading and plain text body). */
export function CustomSections({ content }) {
  const items = (content.items ?? []).filter((s) => filled(s.heading) || filled(s.body));
  return items.map((s, j) => (
    <section key={s._id ?? j} aria-labelledby={`custom-${j}-heading`} className="py-10 lg:py-12">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        {filled(s.heading) && <DestinationHeading id={`custom-${j}-heading`} title={{ lead: s.heading, highlight: "", tail: "" }} />}
        {filled(s.body) && <p className="mt-5 text-base leading-relaxed whitespace-pre-line text-[#0F2A24]/75 sm:text-[17px]">{s.body}</p>}
      </div>
    </section>
  ));
}
